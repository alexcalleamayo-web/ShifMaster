const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const tFoot = `          const tableFoot = [emptyRow, ...ROLE_ORDER.map(role => {
              const counts = activeDays.map(d => {
                  let activeCount = 0;
                  sortedEmployees.filter(e => e.role === role).forEach(emp => {
                      const shiftId = assignments[\`\${emp.id}_\${d.dateStr}\`];
                      if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                          activeCount++;
                      }
                  });
                  return activeCount > 0 ? activeCount.toString() : "-";
              });
              return [
                  role,
                  ...counts,
                  "", "", "", "", "", "", "", ""
              ];
          })];`;
const rFoot = `          const totalCounts = activeDays.map(d => {
              let totalActive = 0;
              sortedEmployees.forEach(emp => {
                  const shiftId = assignments[\`\${emp.id}_\${d.dateStr}\`];
                  if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                      totalActive++;
                  }
              });
              return totalActive > 0 ? totalActive.toString() : "-";
          });
          const totalRow = ["Total Empleados", ...totalCounts, "", "", "", "", "", "", "", ""];
          
          const tableFoot = [emptyRow, ...ROLE_ORDER.map(role => {
              const counts = activeDays.map(d => {
                  let activeCount = 0;
                  sortedEmployees.filter(e => e.role === role).forEach(emp => {
                      const shiftId = assignments[\`\${emp.id}_\${d.dateStr}\`];
                      if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                          activeCount++;
                      }
                  });
                  return activeCount > 0 ? activeCount.toString() : "-";
              });
              return [
                  role,
                  ...counts,
                  "", "", "", "", "", "", "", ""
              ];
          }), totalRow];`;
content = content.replace(tFoot, rFoot);

const tParse = `              // Hide empty intersection of footer and summary columns
              if (data.section === 'foot' && data.column.index > activeDays.length) {
                  data.cell.styles.fillColor = [255, 255, 255];
                  data.cell.styles.textColor = [255, 255, 255];
                  data.cell.styles.lineWidth = 0;
                  data.cell.styles.cellPadding = 0;
              }`;
const rParse = `              // Hide empty intersection of footer and summary columns
              if (data.section === 'foot' && data.column.index > activeDays.length) {
                  data.cell.styles.fillColor = [255, 255, 255];
                  data.cell.styles.textColor = [255, 255, 255];
                  data.cell.styles.lineWidth = 0;
                  data.cell.styles.cellPadding = 0;
              }
              // Style the "Total Empleados" row
              if (data.section === 'foot' && data.row.index === tableFoot.length - 1 && data.column.index <= activeDays.length) {
                  data.cell.styles.fillColor = [15, 23, 42]; // Black/Dark slate
                  data.cell.styles.textColor = [255, 255, 255]; // White
                  data.cell.styles.fontStyle = 'bold';
              }`;
content = content.replace(tParse, rParse);

fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Patched PDF total");
