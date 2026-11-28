const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const targetModalContent = `                  <div className="p-5 flex flex-col gap-3">
                    <button
                      onClick={() => {
                        generateCoveragePDF({
                          activeDays,
                          employees,
                          shifts,
                          assignments,
                          coverageAnalysis,
                          selectedMonth,
                          selectedYear,
                          startDate,
                          endDate,
                          action: "download",
                          showToast: setNotificationToast,
                        });
                        setCoverageImageModal(false);
                      }}
                      className="w-full p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary hover:bg-primary/5 flex items-center gap-4 transition-all text-left group"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">
                          picture_as_pdf
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm text-slate-900">
                          Descargar PDF Documento
                        </div>
                        <div className="text-xs text-slate-500">
                          Matriz completa optimizada para impresión (A4)
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary">
                        arrow_forward_ios
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        generateCoveragePDF({
                          activeDays,
                          employees,
                          shifts,
                          assignments,
                          coverageAnalysis,
                          selectedMonth,
                          selectedYear,
                          startDate,
                          endDate,
                          action: "share",
                          showToast: setNotificationToast,
                        });
                        setCoverageImageModal(false);
                      }}
                      className="w-full p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-secondary hover:bg-secondary/5 flex items-center gap-4 transition-all text-left group"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">share</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm text-slate-900">
                          Compartir Archivo PDF
                        </div>
                        <div className="text-xs text-slate-500">
                          Enviar por correo o aplicaciones de mensajería
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-secondary">
                        arrow_forward_ios
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        generateCoveragePDF({
                          activeDays,
                          employees,
                          shifts,
                          assignments,
                          coverageAnalysis,
                          selectedMonth,
                          selectedYear,
                          startDate,
                          endDate,
                          action: "whatsapp",
                          showToast: setNotificationToast,
                        });
                        setCoverageImageModal(false);
                      }}
                      className="w-full p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-green-500 hover:bg-green-50 flex items-center gap-4 transition-all text-left group"
                    >
                      <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">chat</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm text-slate-900">
                          Compartir por WhatsApp
                        </div>
                        <div className="text-xs text-slate-500">
                          Enviar resumen estructurado rápidamente
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-green-500">
                        arrow_forward_ios
                      </span>
                    </button>
                  </div>`;

const newModalContent = `                  <div className="p-5 flex flex-col gap-3">
                    <button
                      onClick={() => {
                        generateCoveragePDF({
                          activeDays,
                          employees,
                          shifts,
                          assignments,
                          coverageAnalysis,
                          selectedMonth,
                          selectedYear,
                          startDate,
                          endDate,
                          action: "share",
                          showToast: setNotificationToast,
                        });
                        setCoverageImageModal(false);
                      }}
                      className="w-full p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-secondary hover:bg-secondary/5 flex items-center gap-4 transition-all text-left group"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">share</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm text-slate-900">
                          Compartir Archivo PDF
                        </div>
                        <div className="text-xs text-slate-500">
                          Enviar por correo o aplicaciones de mensajería
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-secondary">
                        arrow_forward_ios
                      </span>
                    </button>
                    
                    <button
                      onClick={() => {
                        if (typeof window.generateCoverageExcel === 'function') {
                          window.generateCoverageExcel({
                            activeDays,
                            employees: sortedEmployees,
                            shifts,
                            assignments,
                            coverageAnalysis,
                            selectedMonth,
                            selectedYear,
                            startDate,
                            endDate,
                            showToast: setNotificationToast,
                          });
                        }
                        setCoverageImageModal(false);
                      }}
                      className="w-full p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary hover:bg-primary/5 flex items-center gap-4 transition-all text-left group"
                    >
                      <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">
                          table_view
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm text-slate-900">
                          Descargar Archivo Excel
                        </div>
                        <div className="text-xs text-slate-500">
                          Matriz completa con formato en hoja de cálculo
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary">
                        arrow_forward_ios
                      </span>
                    </button>
                  </div>`;

if (content.indexOf(targetModalContent) === -1) {
    console.log("Could not find exact modal content to replace. I might need to refine the search.");
    // try replacing more loosely
    const start = '<div className="p-5 flex flex-col gap-3">';
    const end = '</button>\n                  </div>';
    
    let startIndex = content.indexOf(start);
    if (startIndex !== -1) {
        let endIndex = content.indexOf(end, startIndex);
        if (endIndex !== -1) {
            content = content.substring(0, startIndex) + newModalContent + content.substring(endIndex + end.length);
            console.log("Replaced using boundary logic.");
        }
    }
} else {
    content = content.replace(targetModalContent, newModalContent);
    console.log("Replaced exact modal string");
}

fs.writeFileSync('./app/src/main/assets/index.html', content);
