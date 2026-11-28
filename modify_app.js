const fs = require('fs');

let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// 1. Inject nextMonthCalendar logic
if (!content.includes('nextMonthCalendar')) {
  content = content.replace(
    /const \[criteriaActiveTab, setCriteriaActiveTab\] = useState\("daily"\);/,
    `const [criteriaActiveTab, setCriteriaActiveTab] = useState("daily");
        const nextMonthCalendar = React.useMemo(() => {
          const today = new Date();
          const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
          const year = nextMonth.getFullYear();
          const month = nextMonth.getMonth();
          const daysInMonth = new Date(year, month + 1, 0).getDate();
          const firstDay = new Date(year, month, 1).getDay();
          const startOffset = firstDay === 0 ? 6 : firstDay - 1;
          const days = [];
          for(let i = 0; i < startOffset; i++) {
            days.push(null);
          }
          for(let i = 1; i <= daysInMonth; i++) {
            const d = new Date(year, month, i);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const dStr = String(d.getDate()).padStart(2, '0');
            days.push({
              dateStr: \`\${y}-\${m}-\${dStr}\`,
              dateNum: i,
            });
          }
          let monthName = nextMonth.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
          return { monthName, days };
        }, []);`
  );
}

// 2. Replace Rest Days UI in Mi Portal (worker)
// Find the block: <div className="grid grid-cols-7 gap-1.5"> ... </div> right after "Seleccione los días que prefiere tener como día libre:"
const portalRestDaysRegex = /<div className="grid grid-cols-7 gap-1\.5">\s*\{\[\s*\{\s*day:\s*1[\s\S]*?\]\.map\(\(d\) => \([\s\S]*?<\label>\s*\)\)\}\s*<\/div>/;
const portalReplacement = `<div className="mb-2 text-center font-bold text-xs text-slate-700 capitalize">{nextMonthCalendar.monthName}</div>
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
</div>`;
content = content.replace(portalRestDaysRegex, portalReplacement);

// 3. Replace Rest Days UI in Employee Modal
const employeeRestDaysRegex = /<div className="grid grid-cols-7 gap-1\.5">\s*\{\[\s*\{\s*day:\s*1[\s\S]*?\]\.map\(\(d\) => \([\s\S]*?<\/button>\s*\)\)\}\s*<\/div>/;
const employeeReplacement = `<div className="mb-2 text-center font-bold text-xs text-slate-700 capitalize">{nextMonthCalendar.monthName}</div>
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
</div>`;
content = content.replace(employeeRestDaysRegex, employeeReplacement);

// 4. Add "Code" input in Shift Modal
// Right before: <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// And change the parent to not just have "Nombre del Turno" but also "Letra"
const shiftModalRegex = /(<div>\s*<label className="text-\[11px\] font-bold text-slate-700 uppercase block mb-1">\s*Nombre del Turno\s*<\/label>\s*<input\s*name="sName"\s*defaultValue=\{editingShift\?\.name \|\| ""\}\s*required\s*className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"\s*\/>\s*<\/div>)/;
const shiftModalReplacement = `<div className="grid grid-cols-3 gap-3">
  <div className="col-span-2">
    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
      Nombre del Turno
    </label>
    <input
      name="sName"
      defaultValue={editingShift?.name || ""}
      required
      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
    />
  </div>
  <div className="col-span-1">
    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
      Letra (Cód)
    </label>
    <input
      name="sCode"
      defaultValue={editingShift?.code || ""}
      required
      maxLength={2}
      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600 uppercase text-center"
    />
  </div>
</div>`;
content = content.replace(shiftModalRegex, shiftModalReplacement);


// 5. Simplify "Gestión Integral de Personal y Puestos" Table and List
// We will replace the <table> and the mobile <div> list entirely.

// Find the table block
const desktopTableRegex = /<div className="hidden md:block overflow-x-auto custom-scrollbar border border-outline-variant rounded-xl">[\s\S]*?<\/table>\s*<\/div>/;
const desktopTableReplacement = `<div className="hidden md:block overflow-x-auto custom-scrollbar border border-outline-variant rounded-xl">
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
      {filteredEmployees.map((emp) => (
        <tr
          key={emp.id}
          onClick={() => handleOpenEditEmployee(emp)}
          className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
        >
          <td className="py-3 px-4">
            <div className="flex items-center gap-3">
              <div className={\`w-8 h-8 rounded-full \${emp.bgAvatar || "bg-blue-100"} flex items-center justify-center text-xs font-bold text-slate-800 shrink-0\`}>
                {emp.avatar}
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
      {filteredEmployees.length === 0 && (
        <tr>
          <td colSpan={2} className="py-6 text-center text-sm text-slate-500 italic">
            No se encontraron colaboradores.
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>`;
content = content.replace(desktopTableRegex, desktopTableReplacement);

// Find the mobile list block
const mobileListRegex = /<div className="md:hidden flex flex-col gap-3">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*\{employeeModalOpen/g;
// Wait, that regex might eat too much.
// Let's refine the mobile list replace.
const mobileListStart = `<div className="md:hidden flex flex-col gap-3">`;
const mobileListIndex = content.indexOf(mobileListStart);
if (mobileListIndex !== -1) {
  // Extract up to employeeModalOpen
  const afterListStart = content.slice(mobileListIndex);
  const employeeModalIndex = afterListStart.indexOf('{employeeModalOpen');
  
  if (employeeModalIndex !== -1) {
    const mobileListReplacement = `<div className="md:hidden flex flex-col gap-3">
      {filteredEmployees.map((emp) => (
        <div
          key={emp.id}
          onClick={() => handleOpenEditEmployee(emp)}
          className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between active:bg-slate-50"
        >
          <div className="flex items-center gap-3">
            <div className={\`w-10 h-10 rounded-full \${emp.bgAvatar || "bg-blue-100"} flex items-center justify-center text-sm font-bold text-slate-800 shrink-0\`}>
              {emp.avatar}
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
      {filteredEmployees.length === 0 && (
        <div className="text-center text-sm text-slate-500 py-6 italic">
          No hay resultados.
        </div>
      )}
    </div>
  </div>
</div>`;
    // We need to replace from mobileListIndex to employeeModalIndex + mobileListIndex
    content = content.slice(0, mobileListIndex) + mobileListReplacement + "\n\n" + "            " + afterListStart.slice(employeeModalIndex);
  }
}

// 6. Fix and reorder metric summary panels
// Find the block: {/* Metric Summary Cards */}
const metricsRegex = /\{\/\* Metric Summary Cards \*\/\}\s*<div className="grid grid-cols-[^"]* gap-3">[\s\S]*?\{\/\* Roles Grid \*\/\}/;
const metricsReplacement = `{/* Metric Summary Cards */}
<div className="flex flex-wrap gap-2">
  <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
      <span className="material-symbols-outlined text-[16px]">groups</span>
    </div>
    <div>
      <span className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight">Total Nómina</span>
      <div className="text-sm font-black text-on-surface leading-tight">{employees.length}</div>
    </div>
  </div>
  
  <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
      <span className="material-symbols-outlined text-[16px]">check_circle</span>
    </div>
    <div>
      <span className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight">Activos</span>
      <div className="text-sm font-black text-emerald-700 leading-tight">{employees.filter(e => e.status === "Activo").length}</div>
    </div>
  </div>

  <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
      <span className="material-symbols-outlined text-[16px]">medical_services</span>
    </div>
    <div>
      <span className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight">En Licencia</span>
      <div className="text-sm font-black text-amber-700 leading-tight">{employees.filter(e => e.status === "Licencia").length}</div>
    </div>
  </div>

  <div className="bg-surface-container-lowest py-2 px-3 rounded-xl border border-outline-variant shadow-xs flex items-center gap-2">
    <div className="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center shrink-0">
      <span className="material-symbols-outlined text-[16px]">person_off</span>
    </div>
    <div>
      <span className="text-[9px] font-bold text-on-surface-variant uppercase block leading-tight">Inactivos</span>
      <div className="text-sm font-black text-red-700 leading-tight">{employees.filter(e => e.status === "Inactivo" || e.status === "Desvinculado").length}</div>
    </div>
  </div>
</div>

{/* Roles Grid */}`;
content = content.replace(metricsRegex, metricsReplacement);

fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Modifications completed.");
