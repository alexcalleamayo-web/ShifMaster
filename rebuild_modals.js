const fs = require('fs');
const content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const mainEndIndex = content.indexOf('          </main>');
if (mainEndIndex === -1) {
  console.log("Could not find </main>");
  process.exit(1);
}

const beforeModals = content.substring(0, mainEndIndex + 17); // Keep </main>\n

const modals = `
          {/* ======================================================== */}
          {/* MODALS REBUILT WITH TAILWIND */}
          {/* ======================================================== */}

          {/* 1. shiftEditModalOpen */}
          {shiftEditModalOpen && (
            <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" onClick={() => setShiftEditModalOpen(false)}>
              <div className="relative w-full max-w-md max-h-[92vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">{editingShift ? "Modificar Turno" : "Crear Nuevo Turno"}</h3>
                    <p className="text-xs text-slate-500">Configure el código y horario del turno</p>
                  </div>
                  <button type="button" onClick={() => setShiftEditModalOpen(false)} className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center transition-colors shrink-0">
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
                <form 
                  className="flex flex-col flex-1 min-h-0"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const name = e.target.sName.value;
                    const start = e.target.sStart.value;
                    const end = e.target.sEnd.value;
                    const code = e.target.sCode?.value || name[0].toUpperCase();
                    
                    const [h1, m1] = start.split(':').map(Number);
                    const [h2, m2] = end.split(':').map(Number);
                    let diff = (h2 + m2/60) - (h1 + m1/60);
                    if (diff < 0) diff += 24;
                    const duration = Number(diff.toFixed(2));

                    if (editingShift) {
                      setShifts(shifts.map(s => s.id === editingShift.id ? { ...s, name, code, start, end, duration } : s));
                    } else {
                      setShifts([...shifts, { id: "s_" + Date.now(), name, code, start, end, duration, color: "shift-custom", badgeBg: "bg-purple-600", badgeText: "text-white" }]);
                    }
                    setShiftEditModalOpen(false);
                  }}
                >
                  <div className="custom-scrollbar overflow-y-auto p-5 flex flex-col gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">Nombre del Turno</label>
                      <input name="sName" defaultValue={editingShift?.name || ""} required className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">Hora Inicio</label>
                        <input name="sStart" type="time" defaultValue={editingShift?.start || "08:00"} required className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600" />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">Hora Fin</label>
                        <input name="sEnd" type="time" defaultValue={editingShift?.end || "16:00"} required className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600" />
                      </div>
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">
                    {editingShift && (
                      <button type="button" onClick={() => { setShifts(shifts.filter(s => s.id !== editingShift.id)); setShiftEditModalOpen(false); }} className="text-xs text-red-600 font-bold hover:underline">Eliminar</button>
                    )}
                    <div className="flex gap-2 ml-auto">
                      <button type="button" onClick={() => setShiftEditModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900">Cancelar</button>
                      <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm">Guardar</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 2. shiftModalOpen */}
          {shiftModalOpen && selectedCell && (
            <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" onClick={() => setShiftModalOpen(false)}>
              <div className="relative w-full max-w-sm max-h-[92vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="px-4 py-3 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">
                  <h3 className="font-extrabold text-sm text-slate-900">Asignar Turno</h3>
                  <button onClick={() => setShiftModalOpen(false)} className="w-7 h-7 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">close</span>
                  </button>
                </div>
                <div className="custom-scrollbar overflow-y-auto p-4 flex flex-col gap-2">
                  {shifts.map(s => (
                    <button key={s.id} onClick={() => { setAssignments({...assignments, [\`\${selectedCell.empId}_\${selectedCell.date}\`]: s.id}); setShiftModalOpen(false); }} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-colors text-left">
                      <div className={\`w-3 h-3 rounded-full bg-\${s.badgeBg?.replace('bg-', '') || 'blue-500'}\`}></div>
                      <div>
                        <div className="font-bold text-xs text-slate-900">{s.name}</div>
                        <div className="text-[10px] text-slate-500">{s.start} - {s.end} ({s.duration}h)</div>
                      </div>
                    </button>
                  ))}
                  <button onClick={() => { setAssignments({...assignments, [\`\${selectedCell.empId}_\${selectedCell.date}\`]: 'LIBRE'}); setShiftModalOpen(false); }} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-slate-400 hover:bg-slate-100 transition-colors text-left mt-2">
                    <div className="w-3 h-3 rounded-full bg-slate-400"></div>
                    <div className="font-bold text-xs text-slate-700">Día Libre</div>
                  </button>
                  <button onClick={() => { const newA = {...assignments}; delete newA[\`\${selectedCell.empId}_\${selectedCell.date}\`]; setAssignments(newA); setShiftModalOpen(false); }} className="text-[11px] text-red-500 font-bold text-center mt-2 p-2 hover:bg-red-50 rounded-lg">Borrar Asignación</button>
                </div>
              </div>
            </div>
          )}

          {/* 3. employeeModalOpen */}
          {employeeModalOpen && (
            <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" onClick={() => setEmployeeModalOpen(false)}>
              <div className="relative w-full max-w-lg max-h-[92vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">{editingEmployee ? 'manage_accounts' : 'person_add'}</span>
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-slate-900">{editingEmployee ? 'Modificar Colaborador' : 'Nuevo Colaborador'}</h3>
                    </div>
                  </div>
                  <button type="button" onClick={() => setEmployeeModalOpen(false)} className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
                <form 
                  className="flex flex-col flex-1 min-h-0"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!employeeFormData?.name?.trim()) return;
                    handleSaveEmployee({...employeeFormData, id: employeeFormData.id || \`EMP-\${Date.now()}\`});
                  }}
                >
                  <div className="custom-scrollbar overflow-y-auto p-5 flex flex-col gap-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-1">
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">CÓDIGO</label>
                        <input value={employeeFormData?.id || ""} onChange={e => setEmployeeFormData({...employeeFormData, id: e.target.value})} required className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono uppercase" />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">NOMBRE COMPLETO</label>
                        <input value={employeeFormData?.name || ""} onChange={e => setEmployeeFormData({...employeeFormData, name: e.target.value})} required className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">PUESTO</label>
                        <select value={employeeFormData?.role || ""} onChange={e => setEmployeeFormData({...employeeFormData, role: e.target.value})} className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold">
                          {roles.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">HORAS SEMANALES</label>
                        <input type="number" step="0.5" value={employeeFormData?.maxWeeklyHours || 40} onChange={e => setEmployeeFormData({...employeeFormData, maxWeeklyHours: e.target.value})} className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold" />
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-2">DÍAS LIBRES PREFERIDOS</label>
                      <div className="flex gap-2">
                        {[{day: 1, label: 'L'},{day: 2, label: 'M'},{day: 3, label: 'X'},{day: 4, label: 'J'},{day: 5, label: 'V'},{day: 6, label: 'S'},{day: 7, label: 'D'}].map(d => (
                          <button
                            key={d.day}
                            type="button"
                            onClick={() => {
                              const curr = employeeFormData?.preferredRestDays || [];
                              const next = curr.includes(d.day) ? curr.filter(x => x !== d.day) : [...curr, d.day];
                              setEmployeeFormData({...employeeFormData, preferredRestDays: next});
                            }}
                            className={\`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center transition-colors \${(employeeFormData?.preferredRestDays || []).includes(d.day) ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}\`}
                          >
                            {d.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">
                    {editingEmployee && (
                      <button type="button" onClick={() => { setEmployeeToDelete(editingEmployee); setEmployeeModalOpen(false); setDeleteEmployeeModalOpen(true); }} className="text-xs text-red-600 font-bold hover:underline">Eliminar</button>
                    )}
                    <div className="flex gap-2 ml-auto">
                      <button type="button" onClick={() => setEmployeeModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900">Cancelar</button>
                      <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm">Guardar</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 4. deleteEmployeeModalOpen */}
          {deleteEmployeeModalOpen && employeeToDelete && (
            <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" onClick={() => { setDeleteEmployeeModalOpen(false); setEmployeeToDelete(null); }}>
              <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 flex flex-col items-center" onClick={e => e.stopPropagation()}>
                <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-[24px]">person_remove</span>
                </div>
                <h3 className="font-extrabold text-base text-slate-900 mb-1">¿Eliminar Colaborador?</h3>
                <p className="text-xs text-slate-500 text-center mb-5">Esta acción eliminará a <b>{employeeToDelete.name}</b> y borrará sus turnos asignados. No se puede deshacer.</p>
                <div className="flex w-full gap-3">
                  <button onClick={() => { setDeleteEmployeeModalOpen(false); setEmployeeToDelete(null); }} className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl">Cancelar</button>
                  <button onClick={handleConfirmDeleteEmployee} className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl">Sí, Eliminar</button>
                </div>
              </div>
            </div>
          )}

          {/* 5. roleModalOpen */}
          {roleModalOpen && (
            <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" onClick={() => setRoleModalOpen(false)}>
              <div className="relative w-full max-w-sm max-h-[92vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">
                  <h3 className="font-extrabold text-base text-slate-900">{editingRole ? 'Modificar Puesto' : 'Nuevo Puesto'}</h3>
                  <button type="button" onClick={() => setRoleModalOpen(false)} className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
                <form 
                  className="flex flex-col flex-1 min-h-0"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!roleFormData?.name?.trim()) return;
                    handleSaveRole({...roleFormData, id: roleFormData.id || \`r_\${Date.now()}\`});
                  }}
                >
                  <div className="custom-scrollbar overflow-y-auto p-5 flex flex-col gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">NOMBRE DEL PUESTO</label>
                      <input value={roleFormData?.name || ""} onChange={e => setRoleFormData({...roleFormData, name: e.target.value})} required className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold" />
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">
                    {editingRole && (
                      <button type="button" onClick={() => { setRoleToDelete(editingRole); setRoleModalOpen(false); setDeleteRoleModalOpen(true); }} className="text-xs text-red-600 font-bold hover:underline">Eliminar</button>
                    )}
                    <div className="flex gap-2 ml-auto">
                      <button type="button" onClick={() => setRoleModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900">Cancelar</button>
                      <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm">Guardar</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 6. deleteRoleModalOpen */}
          {deleteRoleModalOpen && roleToDelete && (
            <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" onClick={() => { setDeleteRoleModalOpen(false); setRoleToDelete(null); }}>
              <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 flex flex-col items-center" onClick={e => e.stopPropagation()}>
                <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-[24px]">delete</span>
                </div>
                <h3 className="font-extrabold text-base text-slate-900 mb-1">¿Eliminar Puesto?</h3>
                <p className="text-xs text-slate-500 text-center mb-5">Esta acción borrará el puesto <b>{roleToDelete.name}</b>. Colaboradores con este puesto serán reasignados.</p>
                <div className="flex w-full gap-3">
                  <button onClick={() => { setDeleteRoleModalOpen(false); setRoleToDelete(null); }} className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl">Cancelar</button>
                  <button onClick={handleConfirmDeleteRole} className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl">Sí, Eliminar</button>
                </div>
              </div>
            </div>
          )}
          
          {/* Bottom Nav */}
          {isLoggedIn && (
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant px-2 pt-2 pb-6 flex justify-around items-center shadow-2xl" style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 16px))' }}>
              {currentUserRole === "supervisor" ? (
                <>
                  <button onClick={() => setCurrentView("schedule")} className={\`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-extrabold min-h-[50px] justify-center \${currentView === "schedule" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}\`}>
                    <span className="material-symbols-outlined text-[24px]">calendar_month</span><span>Planificación</span>
                  </button>
                  <button onClick={() => setCurrentView("staffing")} className={\`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-extrabold min-h-[50px] justify-center \${currentView === "staffing" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}\`}>
                    <span className="material-symbols-outlined text-[24px]">group</span><span>Personal</span>
                  </button>
                  <button onClick={() => setCurrentView("worker")} className={\`flex flex-col items-center py-1 px-3 rounded-xl text-[10px] font-extrabold min-h-[50px] justify-center \${currentView === "worker" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}\`}>
                    <span className="material-symbols-outlined text-[24px]">badge</span><span>Mi Portal</span>
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => setCurrentView("schedule")} className={\`flex-1 flex flex-col items-center py-1 px-3 rounded-xl text-xs font-extrabold min-h-[50px] justify-center \${currentView === "schedule" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}\`}>
                    <span className="material-symbols-outlined text-[26px]">calendar_month</span><span>Plantilla del Mes</span>
                  </button>
                  <button onClick={() => setCurrentView("worker")} className={\`flex-1 flex flex-col items-center py-1 px-3 rounded-xl text-xs font-extrabold min-h-[50px] justify-center \${currentView === "worker" ? "text-secondary bg-secondary/10" : "text-on-surface-variant"}\`}>
                    <span className="material-symbols-outlined text-[26px]">manage_accounts</span><span>Mi Perfil</span>
                  </button>
                </>
              )}
            </nav>
          )}

          {coverageImageModal && (
            <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" onClick={() => setCoverageImageModal(false)}>
              <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 flex flex-col items-center" onClick={e => e.stopPropagation()}>
                <h3 className="font-extrabold text-base text-slate-900 mb-4">Reporte Generado</h3>
                <button onClick={() => setCoverageImageModal(false)} className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl">Cerrar</button>
              </div>
            </div>
          )}

        </div>
      );
    }
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<App />);
  </script>
</body>
</html>
`;

fs.writeFileSync('./app/src/main/assets/index.html', beforeModals + modals);
