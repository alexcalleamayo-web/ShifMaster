const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const target = `      </div>

      {/* Roles Grid */}`;

const replacement = `      </div>

      <div className="hidden md:block overflow-x-auto custom-scrollbar border border-outline-variant rounded-xl mt-4">
        <table className="w-full text-left border-collapse min-w-[400px]">
          <thead className="bg-surface-container-low border-b border-outline-variant">
            <tr>
              <th className="py-2.5 px-4 text-xs font-bold text-on-surface-variant uppercase">
                Colaborador
              </th>
              <th className="py-2.5 px-4 text-xs font-bold text-on-surface-variant uppercase">
                Puesto
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {employees.filter(e => e.name.toLowerCase().includes(searchQuery.toLowerCase()) || e.role.toLowerCase().includes(searchQuery.toLowerCase()) || e.id.toLowerCase().includes(searchQuery.toLowerCase())).map((emp) => (
              <tr
                key={emp.id}
                onClick={() => handleOpenEditEmployee(emp)}
                className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className={\`w-8 h-8 rounded-full \${emp.bgAvatar || "bg-blue-100"} flex items-center justify-center text-xs font-bold text-slate-800 shrink-0\`}>
                      {emp.avatar || emp.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="font-bold text-[13px] text-slate-900">
                      {emp.name}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-[12px] font-semibold text-slate-600">
                    {emp.role}
                  </span>
                </td>
              </tr>
            ))}
            {employees.filter(e => e.name.toLowerCase().includes(searchQuery.toLowerCase()) || e.role.toLowerCase().includes(searchQuery.toLowerCase()) || e.id.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
              <tr>
                <td colSpan="2" className="py-6 text-center text-sm text-slate-500 italic">
                  No se encontraron colaboradores.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="md:hidden flex flex-col gap-3 mt-4">
        {employees.filter(e => e.name.toLowerCase().includes(searchQuery.toLowerCase()) || e.role.toLowerCase().includes(searchQuery.toLowerCase()) || e.id.toLowerCase().includes(searchQuery.toLowerCase())).map((emp) => (
          <div
            key={emp.id}
            onClick={() => handleOpenEditEmployee(emp)}
            className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between active:bg-slate-50"
          >
            <div className="flex items-center gap-3">
              <div className={\`w-10 h-10 rounded-full \${emp.bgAvatar || "bg-blue-100"} flex items-center justify-center text-sm font-bold text-slate-800 shrink-0\`}>
                {emp.avatar || emp.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-[13px] text-slate-900">
                  {emp.name}
                </div>
                <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                  {emp.role}
                </div>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 text-[18px]">
              chevron_right
            </span>
          </div>
        ))}
      </div>
    </div>
  )}

  {staffingSubTab === "roles" && (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            value={roleSearchQuery}
            onChange={(e) => setRoleSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-xs text-on-surface input-glow shadow-xs"
            placeholder="Buscar puestos o departamentos..."
          />
        </div>
        <button
          onClick={() => {
            setEditingRole(null);
            setRoleFormData({ name: "", department: "", color: "bg-surface-container text-on-surface border-outline", description: "" });
            setRoleModalOpen(true);
          }}
          className="px-4 py-2 bg-secondary hover:bg-secondary-container hover:text-on-secondary-container text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]">
            work
          </span>
          Añadir Puesto
        </button>
      </div>

      {/* Roles Grid */}`;

content = content.replace(target, replacement);
fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Employees table and roles view repaired.");
