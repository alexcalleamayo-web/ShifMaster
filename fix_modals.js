const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const target = `{employeeModalOpen && (
                    <div`;
                    
const replacement = `</div> {/* End of main content area flex-1 max-w-[1600px] */}

                  {shiftModalOpen && selectedCell && (
                    <div
                      className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                      onClick={() => setShiftModalOpen(false)}
                    >
                      <div
                        className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col p-5 gap-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex justify-between items-center">
                          <h3 className="font-extrabold text-base text-slate-900">
                            Opciones de Turno
                          </h3>
                          <button
                            type="button"
                            onClick={() => setShiftModalOpen(false)}
                            className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0"
                          >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                          </button>
                        </div>
                        <p className="text-sm text-slate-600">
                          ¿Qué desea hacer con este turno?
                        </p>
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => {
                              setShiftModalOpen(false);
                              const existingShift = shifts.find(
                                (s) =>
                                  s.employeeId === selectedCell.empId &&
                                  s.dateStr === selectedCell.dateStr
                              );
                              if (existingShift) {
                                setEditingShift(existingShift);
                              } else {
                                setEditingShift({
                                  id: \`SHF-\${Date.now()}\`,
                                  employeeId: selectedCell.empId,
                                  dateStr: selectedCell.dateStr,
                                  type: "M",
                                  startTime: "08:00",
                                  endTime: "16:00",
                                });
                              }
                              setShiftEditModalOpen(true);
                            }}
                            className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2"
                          >
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                            Asignar / Modificar Turno
                          </button>
                          {shifts.find((s) => s.employeeId === selectedCell.empId && s.dateStr === selectedCell.dateStr) && (
                            <button
                              onClick={() => {
                                const existingShift = shifts.find((s) => s.employeeId === selectedCell.empId && s.dateStr === selectedCell.dateStr);
                                if(existingShift) {
                                   const newShifts = shifts.filter(s => s.id !== existingShift.id);
                                   setShifts(newShifts);
                                   localStorage.setItem("sm_shifts", JSON.stringify(newShifts));
                                }
                                setShiftModalOpen(false);
                              }}
                              className="w-full py-2.5 bg-red-100 text-red-700 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-red-200"
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                              Eliminar Turno
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {shiftEditModalOpen && editingShift && (
                    <div
                      className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3"
                      onClick={() => setShiftEditModalOpen(false)}
                    >
                      <form
                        className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col p-5 gap-4"
                        onClick={(e) => e.stopPropagation()}
                        onSubmit={(e) => {
                          e.preventDefault();
                          
                          const existingIndex = shifts.findIndex(s => s.id === editingShift.id);
                          let newShifts;
                          if(existingIndex >= 0) {
                            newShifts = [...shifts];
                            newShifts[existingIndex] = editingShift;
                          } else {
                            newShifts = [...shifts, editingShift];
                          }
                          setShifts(newShifts);
                          localStorage.setItem("sm_shifts", JSON.stringify(newShifts));
                          setShiftEditModalOpen(false);
                        }}
                      >
                        <div className="flex justify-between items-center">
                          <h3 className="font-extrabold text-base text-slate-900">
                            Modificar Turno
                          </h3>
                          <button
                            type="button"
                            onClick={() => setShiftEditModalOpen(false)}
                            className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center shrink-0"
                          >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                          </button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div className="col-span-2">
                            <label className="text-[11px] font-bold text-slate-700 block mb-1">
                              CÓDIGO DE TURNO (LETRA)
                            </label>
                            <input
                              value={editingShift.type || ""}
                              onChange={(e) => setEditingShift({...editingShift, type: e.target.value.toUpperCase()})}
                              maxLength={2}
                              required
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold uppercase text-center focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                              placeholder="Ej: M, T, N"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-700 block mb-1">
                              HORA INICIO
                            </label>
                            <input
                              type="time"
                              value={editingShift.startTime || ""}
                              onChange={(e) => setEditingShift({...editingShift, startTime: e.target.value})}
                              required
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-700 block mb-1">
                              HORA FIN
                            </label>
                            <input
                              type="time"
                              value={editingShift.endTime || ""}
                              onChange={(e) => setEditingShift({...editingShift, endTime: e.target.value})}
                              required
                              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => setShiftEditModalOpen(false)}
                            className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                          >
                            Cancelar
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 rounded-xl"
                          >
                            Guardar
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                  
                  {employeeModalOpen && (
                    <div`;
                    
content = content.replace(target, replacement);
fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Modals and wrapper fixed.");
