const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const regex = /<div className="mb-2 text-center font-bold text-xs text-slate-700 capitalize">\{nextMonthCalendar\.monthName\}<\/div>[\s\S]*?<div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">/;

const replacement = `<div className="mb-2 text-center font-bold text-xs text-slate-700 capitalize">{nextMonthCalendar.monthName}</div>
<div className="grid grid-cols-7 gap-1 text-center mb-1">
  {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(day => (<div key={day} className="text-[10px] font-bold text-slate-500">{day}</div>))}
</div>
<div className="grid grid-cols-7 gap-1">
  {nextMonthCalendar.days.map((d, i) => {
    if (!d) return <div key={\`empty-\${i}\`} className="p-1"></div>;
    const isSelected = (loggedWorker.preferredRestDays || []).includes(d.dateStr);
    return (
      <label
        key={d.dateStr}
        className={\`flex flex-col items-center justify-center p-1.5 border rounded-lg cursor-pointer transition-all \${isSelected ? 'bg-secondary text-white border-secondary' : 'bg-surface-container-low border-outline-variant hover:bg-surface-container hover:border-secondary'}\`}
      >
        <span className={\`text-[11px] font-bold \${isSelected ? 'text-white' : 'text-on-surface'}\`}>{d.dateNum}</span>
        <input type="checkbox" name="wRestDays" value={d.dateStr} defaultChecked={isSelected} className="hidden" />
      </label>
    );
  })}
</div>
                              </div>
                              <div className="flex justify-end pt-3 border-t border-outline-variant mt-4">
                                <button
                                  type="submit"
                                  className="px-6 py-2.5 bg-secondary text-white hover:bg-secondary/90 text-xs font-bold rounded-xl shadow-md active:scale-95 transition-all flex items-center gap-2"
                                >
                                  <span className="material-symbols-outlined text-[18px]">
                                    save
                                  </span>
                                  Guardar Cambios
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    )}

            {employeeModalOpen && (
              <div
                className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                style={{ zIndex: 999999 }}
                onClick={() => setEmployeeModalOpen(false)}
              >
                <form
                  className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-full overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!employeeFormData?.name?.trim()) return;
                    handleSaveEmployee({
                      ...employeeFormData,
                      id: employeeFormData.id || \`EMP-\${Date.now()}\`,
                    });
                  }}
                >
                  <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined">
                          {editingEmployee ? "manage_accounts" : "person_add"}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">
                          {editingEmployee
                            ? "Modificar Colaborador"
                            : "Nuevo Colaborador"}
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEmployeeModalOpen(false)}
                      className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        close
                      </span>
                    </button>
                  </div>

                  <div className="custom-scrollbar p-5 flex flex-col gap-4 flex-1 overflow-y-auto min-h-0">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-1">
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">
                          CÓDIGO
                        </label>
                        <input
                          value={employeeFormData?.id || ""}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              id: e.target.value,
                            })
                          }
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono uppercase"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">
                          NOMBRE COMPLETO
                        </label>
                        <input
                          value={employeeFormData?.name || ""}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              name: e.target.value,
                            })
                          }
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">
                          PUESTO
                        </label>
                        <select
                          value={employeeFormData?.role || ""}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              role: e.target.value,
                            })
                          }
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                        >
                          <option value="">Seleccione...</option>
                          {roles.map((r) => (
                            <option key={r.id} value={r.name}>
                              {r.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">
                          ESTADO
                        </label>
                        <select
                          value={employeeFormData?.status || "Activo"}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              status: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
                        >
                          <option value="Activo">Activo</option>
                          <option value="Licencia">En Licencia</option>
                          <option value="Inactivo">Inactivo</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">
                          HORAS DE CONTRATO SEMANAL
                        </label>
                        <input
                          type="number"
                          step="0.25"
                          min="1"
                          max="60"
                          value={employeeFormData?.maxWeeklyHours || ""}
                          onChange={(e) =>
                            setEmployeeFormData({
                              ...employeeFormData,
                              maxWeeklyHours: Number(e.target.value),
                            })
                          }
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">
                        DÍAS DE DESCANSO PREFERIDOS (OPCIONAL)
                      </label>
                      <div className="mb-2 text-center font-bold text-xs text-slate-700 capitalize">{nextMonthCalendar.monthName}</div>
                      <div className="grid grid-cols-7 gap-1 text-center mb-1">
                        {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(day => (<div key={day} className="text-[10px] font-bold text-slate-500">{day}</div>))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {nextMonthCalendar.days.map((d, i) => {
                          if (!d) return <div key={\`empty-\${i}\`} className="p-1"></div>;
                          const isSelected = (employeeFormData?.preferredRestDays || []).includes(d.dateStr);
                          return (
                            <button
                              key={d.dateStr}
                              type="button"
                              onClick={() => {
                                const curr = employeeFormData?.preferredRestDays || [];
                                const next = curr.includes(d.dateStr) ? curr.filter(x => x !== d.dateStr) : [...curr, d.dateStr];
                                setEmployeeFormData({ ...employeeFormData, preferredRestDays: next });
                              }}
                              className={\`w-full aspect-square rounded-lg text-xs font-bold flex items-center justify-center transition-colors \${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}\`}
                            >
                              {d.dateNum}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
<div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">`;

content = content.replace(regex, replacement);
fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Damage repaired.");
