const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const target = `          if (typeof doc.autoTable === "function") {
            doc.autoTable(autoTableOpts);
          } else if (typeof window.jspdfAutoTable === "function") {
            window.jspdfAutoTable(doc, autoTableOpts);
          }`;
const replacement = `          if (typeof doc.autoTable === "function") {
            doc.autoTable(autoTableOpts);
          } else if (typeof window.jspdfAutoTable === "function") {
            window.jspdfAutoTable(doc, autoTableOpts);
          } else {
            doc.text("ERROR: AUTOTABLE FUNCTION NOT FOUND", 14, 60);
          }`;

content = content.replace(target, replacement);
fs.writeFileSync('./app/src/main/assets/index.html', content);
