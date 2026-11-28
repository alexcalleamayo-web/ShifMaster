const ExcelJS = require('exceljs');
async function test() {
    try {
        const wb = new ExcelJS.Workbook();
        const ws = wb.addWorksheet('Horario Mensual');
        ws.addRow(['Reporte de Turnos: Enero 2026']);
        ws.getCell('A1').font = { size: 16, bold: true, color: { argb: 'FF0F172A' } };
        ws.mergeCells(1, 1, 1, 40);
        console.log("Success");
    } catch (err) {
        console.error(err);
    }
}
test();
