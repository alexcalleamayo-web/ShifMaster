const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const targetStr = `                      {sortedEmployees.filter((emp) => {
                        const shiftCode =
                          assignments[\`\${emp.id}_\${dashboardDate}\`];
                        return shiftCode && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftCode);
                      }).length === 0 && (
                        <div className="p-8 text-center text-slate-500 text-sm font-medium">
                          No hay turnos asignados para esta fecha.
                        </div>
                      )}
                    </div>
                  </div>`;

const newPanelStr = `                      {sortedEmployees.filter((emp) => {
                        const shiftCode =
                          assignments[\`\${emp.id}_\${dashboardDate}\`];
                        return shiftCode && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftCode);
                      }).length === 0 && (
                        <div className="p-8 text-center text-slate-500 text-sm font-medium">
                          No hay turnos asignados para esta fecha.
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Personal Fuera de Cobertura */}
                  <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex-1 flex flex-col">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div>
                        <h2 className="text-xl font-extrabold text-slate-900">
                          Personal Fuera de Cobertura
                        </h2>
                        <p className="text-sm text-slate-500">
                          Colaboradores libres, de vacaciones o permisos especiales
                        </p>
                      </div>
                    </div>
                    
                    <div className="overflow-x-auto table-container flex-1 border border-outline-variant rounded-xl min-w-0 w-full">
                      <table className="min-w-full divide-y divide-outline-variant border-collapse text-left">
                        <thead>
                          <tr className="bg-surface-container-low">
                            <th className="sticky left-0 z-20 bg-surface-container-low py-3 px-3 text-xs font-extrabold text-on-surface uppercase tracking-wider border-r border-outline-variant min-w-[140px] shadow-sm">
                              <span>Colaborador</span>
                            </th>
                            <th className="py-3 px-4 text-center border-r border-outline-variant/50 min-w-[120px]">
                              <div className="text-xs uppercase font-bold tracking-wider">
                                Estado
                              </div>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant bg-surface-container-lowest">
                          {sortedEmployees.map((emp) => {
                            const shiftCode = assignments[\`\${emp.id}_\${dashboardDate}\`];
                            const s = shifts.find((x) => x.code === shiftCode || x.id === shiftCode);

                            if (shiftCode && !["LIBRE", "LC", "V", "DM", "K"].includes(shiftCode))
                              return null; 

                            return (
                              <tr
                                key={emp.id}
                                className="hover:bg-surface-container-low/30 transition-colors"
                              >
                                <td
                                  className="sticky left-0 z-10 bg-surface-container-lowest py-2 px-3 border-r border-outline-variant shadow-sm"
                                  title={emp.name}
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <div
                                      className={\`w-7 h-7 rounded-full \${emp.bgAvatar || "bg-surface-container-high"} flex items-center justify-center font-bold text-[9px] uppercase shrink-0 shadow-sm\`}
                                      title={emp.role}
                                    >
                                      {emp.role
                                        ? emp.role.substring(0, 2)
                                        : emp.name.substring(0, 2)}
                                    </div>
                                    <div className="truncate">
                                      <div className="font-bold text-xs text-on-surface truncate">
                                        {emp.name}
                                      </div>
                                      <div className="text-[10px] text-on-surface-variant truncate">
                                        {emp.role}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                
                                <td className="p-2 border-r border-outline-variant/40 text-center align-middle">
                                  {s ? (
                                    <div className="flex flex-col items-center justify-center gap-1 mx-auto" style={{ maxWidth: '140px' }}>
                                      <div
                                        className={\`w-full h-8 rounded flex items-center justify-center transition-all shadow-xs text-center font-bold text-[11px] leading-tight \${!s.customBg ? s.color || "bg-slate-200 text-slate-700" : ""}\`}
                                        style={s.customBg ? { backgroundColor: s.customBg, color: s.customText || '#FFFFFF' } : {}}
                                      >
                                        <span>
                                          {s.type || s.code || (s.name ? s.name.charAt(0).toUpperCase() : "-")}
                                        </span>
                                      </div>
                                      <span className="text-[10px] font-bold text-slate-800">{s.name}</span>
                                    </div>
                                  ) : (
                                    <div className="font-bold text-xs text-slate-700">
                                      {shiftCode === "LIBRE" ? "Libre" : (shiftCode || "No asignado")}
                                    </div>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                          
                          {sortedEmployees.filter((emp) => {
                            const shiftCode = assignments[\`\${emp.id}_\${dashboardDate}\`];
                            return !shiftCode || ["LIBRE", "LC", "V", "DM", "K"].includes(shiftCode);
                          }).length === 0 && (
                            <tr className="border-t border-outline-variant">
                              <td colSpan="2" className="p-8 text-center text-slate-500 text-sm font-medium">
                                Todos los colaboradores están asignados a un turno.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>`;

if (content.indexOf(targetStr) === -1) {
    console.log("Could not find exact target string. Attempting fallback.");
    const fallbackTarget = 'No hay turnos asignados para esta fecha.\n                        </div>\n                      )}\n                    </div>\n                  </div>';
    let idx = content.indexOf(fallbackTarget);
    if (idx !== -1) {
        content = content.substring(0, idx + fallbackTarget.length) + "\n" + newPanelStr.substring(newPanelStr.indexOf('                  {/* Personal Fuera de Cobertura */}')) + content.substring(idx + fallbackTarget.length);
        console.log("Patched using fallback.");
    } else {
        console.log("Fallback also failed.");
    }
} else {
    content = content.replace(targetStr, newPanelStr);
    console.log("Patched using exact target string.");
}

fs.writeFileSync('./app/src/main/assets/index.html', content);
