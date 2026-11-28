const shifts = [
  { id: 's1', name: 'Apertura', code: 'A', start: '06:00' },
  { id: 's2', name: 'Normal', code: 'N', start: '14:00' },
  { id: 's3', name: 'Cierre', code: 'C', start: '22:00' }
];

const morningShift =
              shifts.find(
                (s) =>
                  s.code === "A" || s.name.toLowerCase().includes("apertura") || s.name.toLowerCase().includes("mañana") || s.start <= "08:00",
              ) || shifts[0];
            const afternoonShift =
              shifts.find((s) => s.code === "N" || s.name.toLowerCase().includes("normal") || s.name.toLowerCase().includes("tarde") || (s.start > "08:00" && s.start < "17:00")) ||
              shifts[1] ||
              shifts[0];
            const nightShift =
              shifts.find(
                (s) =>
                  s.code === "C" || s.name.toLowerCase().includes("cierre") || s.name.toLowerCase().includes("noche") || s.start >= "17:00",
              ) || shifts[shifts.length - 1];
              
console.log(morningShift.name, afternoonShift.name, nightShift.name);
