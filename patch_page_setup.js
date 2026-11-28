const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const targetStr = `        const wb = new window.ExcelJS.Workbook();
        const ws = wb.addWorksheet('Horario Mensual');`;

const newStr = `        const wb = new window.ExcelJS.Workbook();
        const ws = wb.addWorksheet('Horario Mensual', {
            pageSetup: { paperSize: 9, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 }
        });`;

content = content.replace(targetStr, newStr);
fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Patched Excel pageSetup");
