const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const generateExcelCode = `
      // ==========================================
      // EXCEL GENERATION
      // ==========================================
      async function generateCoverageExcel({
        activeDays,
        employees,
        shifts,
        assignments,
        coverageAnalysis,
        selectedMonth,
        selectedYear,
        showToast
      }) {
        if (!window.ExcelJS) {
          if (showToast) showToast("Error: Librería ExcelJS no cargada.");
          return;
        }
        if (showToast) showToast("Generando archivo Excel...");

        const wb = new window.ExcelJS.Workbook();
        const ws = wb.addWorksheet('Horario Mensual');
        
        // --- 1. Title Row ---
        const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
        const monthName = monthNames[selectedMonth];
        ws.addRow([\`Reporte de Turnos: \${monthName} \${selectedYear}\`]);
        ws.getCell('A1').font = { size: 16, bold: true, color: { argb: 'FF0F172A' } };
        ws.mergeCells(1, 1, 1, activeDays.length + 9);
        ws.addRow([]); // empty row

        // --- 2. Headers ---
        const tableHeaders = [
            "Colaborador",
            ...activeDays.map((d) => \`\${d.dayName.charAt(0)}\\n\${d.dayNumber}\`),
            "",
            "A", "C", "L", "K", "V", "DM",
            "Horas",
        ];
        
        const headerRow = ws.addRow(tableHeaders);
        headerRow.height = 30;
        
        // Style Headers
        headerRow.eachCell((cell, colNumber) => {
           cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } };
           cell.font = { color: { argb: 'FFFFFFFF' }, bold: true, size: 9 };
           cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
           if (colNumber === 1) cell.alignment.horizontal = 'left';
           // Borders for header
           if (colNumber <= activeDays.length + 1 || colNumber >= activeDays.length + 3) {
               cell.border = {
                   top: { style: 'thin' },
                   left: { style: 'thin' },
                   bottom: { style: 'thin' },
                   right: { style: 'thin' }
               };
           }
        });
        
        // Hide separator column header
        const sepColIndex = activeDays.length + 2;
        ws.getCell(3, sepColIndex).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
        ws.getCell(3, sepColIndex).border = {};

        // Define column widths
        ws.getColumn(1).width = 30; // Colaborador
        activeDays.forEach((_, i) => {
            ws.getColumn(i + 2).width = 4.5;
        });
        ws.getColumn(activeDays.length + 2).width = 2; // Separator
        for(let i=1; i<=6; i++) {
            ws.getColumn(activeDays.length + 2 + i).width = 4.5;
        }
        ws.getColumn(activeDays.length + 9).width = 8; // Horas

        // --- 3. Body Rows ---
        employees.forEach((emp, empIdx) => {
            const totalEmpHours = coverageAnalysis.employeeHours[emp.id] || 0;
            const roleStr = emp.role ? emp.role : "";
            
            let countA = 0, countC = 0, countL = 0, countK = 0, countV = 0, countDM = 0;
            const rowData = [\`\${emp.name}\\n\${roleStr}\`];
            
            const cellStyles = []; // store styles to apply after adding row
            
            activeDays.forEach((d) => {
              const shiftId = assignments[\`\${emp.id}_\${d.dateStr}\`];
              
              if (shiftId === "LIBRE" && (emp.preferredRestDays || []).includes(d.dateStr)) {
                 countL++;
                 rowData.push("L");
                 cellStyles.push({ fill: 'FFFFEB3B', font: 'FF000000' });
              } else {
                  const shift = shifts.find((s) => s.id === shiftId || s.code === shiftId);
                  let code = "-";
                  let bgHex = 'FFFFFFFF';
                  let textHex = 'FF000000';
                  
                  if (shift) {
                     code = shift.type || shift.code || (shift.name ? shift.name.charAt(0).toUpperCase() : "-");
                     if (code === "A") countA++;
                     else if (code === "C") countC++;
                     else if (code === "L") countL++;
                     else if (code === "K") countK++;
                     else if (code === "V") countV++;
                     else if (code === "DM") countDM++;
                     
                     let rawBg = (shift.customBg || '#2196F3').replace('#', '');
                     if (rawBg.length === 3) rawBg = rawBg.split('').map(c=>c+c).join('');
                     bgHex = 'FF' + (rawBg.length === 6 ? rawBg.toUpperCase() : '2196F3');
                     
                     let rawText = (shift.customText || '#FFFFFF').replace('#', '');
                     if (rawText.length === 3) rawText = rawText.split('').map(c=>c+c).join('');
                     textHex = 'FF' + (rawText.length === 6 ? rawText.toUpperCase() : 'FFFFFF');
                  }
                  
                  // Weekend styling if no shift
                  if (!shift && d.isWeekend) {
                      bgHex = 'FFDBEAFE'; // blue-100
                  }

                  rowData.push(code);
                  cellStyles.push({ fill: bgHex, font: textHex });
              }
            });
            
            rowData.push(""); // separator
            rowData.push(countA || "-");
            rowData.push(countC || "-");
            rowData.push(countL || "-");
            rowData.push(countK || "-");
            rowData.push(countV || "-");
            rowData.push(countDM || "-");
            rowData.push(\`\${totalEmpHours.toFixed(1)}h\`);
            
            const r = ws.addRow(rowData);
            r.height = 25;
            
            // Apply styles to body row
            r.eachCell((cell, colNumber) => {
                cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
                if (colNumber === 1) {
                    cell.alignment.horizontal = 'left';
                    cell.font = { size: 9, bold: true };
                } else {
                    cell.font = { size: 9, bold: true };
                }
                
                // Borders
                if (colNumber <= activeDays.length + 1 || colNumber >= activeDays.length + 3) {
                    cell.border = {
                        top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
                    };
                }
                
                // Colors for day cells
                if (colNumber > 1 && colNumber <= activeDays.length + 1) {
                    const style = cellStyles[colNumber - 2];
                    if (style) {
                        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: style.fill } };
                        cell.font.color = { argb: style.font };
                    }
                }
                
                // Summary columns style
                if (colNumber >= activeDays.length + 3) {
                    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF0F4F8' } };
                    cell.font.color = { argb: 'FF000000' };
                }
            });
        });
        
        // Empty row before footer
        ws.addRow([]);

        // --- 4. Footer Rows ---
        const ROLE_ORDER = [
            "Gerente de Tienda",
            "Gerente de Operaciones",
            "Gerente de Ventas",
            "Jefe de Ventas",
            "Supervisor de Caja",
            "Asesor Experto"
        ];
        
        ROLE_ORDER.forEach(role => {
            const counts = activeDays.map(d => {
                let activeCount = 0;
                employees.filter(e => e.role === role).forEach(emp => {
                    const shiftId = assignments[\`\${emp.id}_\${d.dateStr}\`];
                    if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                        activeCount++;
                    }
                });
                return activeCount > 0 ? activeCount.toString() : "-";
            });
            const row = ws.addRow([role, ...counts]);
            row.eachCell((cell, colNumber) => {
                if (colNumber <= activeDays.length + 1) {
                    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
                    cell.font = { size: 9, bold: true, color: { argb: 'FF0F172A' } };
                    cell.alignment = { vertical: 'middle', horizontal: 'center' };
                    if (colNumber === 1) cell.alignment.horizontal = 'left';
                    cell.border = {
                        top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
                        right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
                    };
                }
            });
        });
        
        // Total Row
        const totalCounts = activeDays.map(d => {
            let totalActive = 0;
            employees.forEach(emp => {
                const shiftId = assignments[\`\${emp.id}_\${d.dateStr}\`];
                if (shiftId && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftId)) {
                    totalActive++;
                }
            });
            return totalActive > 0 ? totalActive.toString() : "-";
        });
        const totalRow = ws.addRow(["Total Empleados", ...totalCounts]);
        totalRow.eachCell((cell, colNumber) => {
            if (colNumber <= activeDays.length + 1) {
                cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } };
                cell.font = { size: 9, bold: true, color: { argb: 'FFFFFFFF' } };
                cell.alignment = { vertical: 'middle', horizontal: 'center' };
                if (colNumber === 1) cell.alignment.horizontal = 'left';
                cell.border = {
                    top: { style: 'thin', color: { argb: 'FF000000' } },
                    left: { style: 'thin', color: { argb: 'FF000000' } },
                    bottom: { style: 'thin', color: { argb: 'FF000000' } },
                    right: { style: 'thin', color: { argb: 'FF000000' } }
                };
            }
        });
        
        // Fix thick borders for the main grid (Optional but nice to have in Excel)
        
        // Finalize and Download
        const buffer = await wb.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        if (window.saveAs) {
           window.saveAs(blob, \`Reporte_Cobertura_\${monthNames[selectedMonth]}_\${selectedYear}.xlsx\`);
        } else {
           const link = document.createElement('a');
           link.href = window.URL.createObjectURL(blob);
           link.download = \`Reporte_Cobertura_\${monthNames[selectedMonth]}_\${selectedYear}.xlsx\`;
           link.click();
        }
        
        if (showToast) showToast("Archivo Excel descargado.");
      }
`;

const anchor = '      // ==========================================';
const idx = content.lastIndexOf(anchor);

if (idx !== -1) {
    content = content.substring(0, idx) + generateExcelCode + "\n" + content.substring(idx);
    fs.writeFileSync('./app/src/main/assets/index.html', content);
    console.log("Injected generateCoverageExcel");
} else {
    console.log("Anchor not found");
}
