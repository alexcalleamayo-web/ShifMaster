const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const badChunkStart = `          // Render AutoTable
          const autoTableOpts = {
            startY: 47,
            head: [tableHeaders],
            body: tableBody,`;

const startIndex = content.indexOf(`          // Render AutoTable`);
if (startIndex !== -1) {
    const endIndex = content.indexOf(`          let finalY = (doc.lastAutoTable && doc.lastAutoTable.finalY) || 160;`);
    if (endIndex !== -1) {
        const replaceCode = `          // Render AutoTable
          const autoTableOpts = {
              startY: 47,
              head: [tableHeaders],
              body: tableBody,
              theme: "grid",
              tableWidth: 'auto',
              headStyles: {
                fillColor: [15, 23, 42],
                textColor: [255, 255, 255],
                fontSize: 6,
                cellPadding: 0.5,
                halign: "center",
              },
              styles: {
                fontSize: 5,
                cellPadding: 0.5,
                lineColor: [203, 213, 225],
                lineWidth: 0.1,
                textColor: [30, 41, 59],
                halign: "center",
                valign: "middle",
                minCellHeight: 6,
              },
              columnStyles: {
                0: { cellWidth: 35, halign: "left" },
              },
              alternateRowStyles: {
                fillColor: [248, 250, 252],
              },
              margin: {
                left: 8,
                right: 8,
              },
              didParseCell: function(data) {
                if (data.section === "head" && data.column.index > 0 && data.column.index <= activeDays.length) {
                   const dayIndex = data.column.index - 1;
                   if (activeDays[dayIndex] && activeDays[dayIndex].isWeekend) {
                       data.cell.styles.fillColor = [219, 234, 254];
                       data.cell.styles.textColor = [15, 23, 42];
                   }
                }
              }
            };

          if (typeof doc.autoTable === "function") {
            try {
              doc.autoTable(autoTableOpts);
            } catch(e) {
              doc.text("ERROR DRAWING TABLE: " + e.message, 14, 60);
            }
          } else if (typeof window.jspdfAutoTable === "function") {
            try {
              window.jspdfAutoTable(doc, autoTableOpts);
            } catch(e) {
              doc.text("ERROR DRAWING TABLE: " + e.message, 14, 60);
            }
          } else {
            doc.text("ERROR: AUTOTABLE FUNCTION NOT FOUND. CHECK SCRIPT TAG.", 14, 60);
          }
`;
        content = content.substring(0, startIndex) + replaceCode + content.substring(endIndex);
        fs.writeFileSync('./app/src/main/assets/index.html', content);
        console.log("Fixed code successfully.");
    }
}
