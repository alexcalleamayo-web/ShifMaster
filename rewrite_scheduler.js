const fs = require('fs');

let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// Find the start of the scheduling block
const startMarker = `            const activeEmployees = employees.filter(
              (e) => e.status !== "Inactivo"
            );`;

// Find the end of the scheduling block
const endMarker = `            setAssignments(newAssignments);
            setAiReport({`;

if (content.indexOf(startMarker) === -1 || content.indexOf(endMarker) === -1) {
    console.error("Markers not found");
    process.exit(1);
}

const replacement = startMarker + `
            
            // Clear existing assignments for the active period so AI generates fresh
            activeEmployees.forEach(emp => {
               activeDays.forEach(day => {
                  delete newAssignments[\`\${emp.id}_\${day.dateStr}\`];
               });
            });

            // Identify default shifts globally (Safe Mode)
            let morningShift = shifts.find(s => s.code === "A" || s.name.toLowerCase().includes("apertura") || s.name.toLowerCase().includes("mañana"));
            let nightShift = shifts.find(s => s.code === "C" || s.name.toLowerCase().includes("cierre") || s.name.toLowerCase().includes("noche"));
            let afternoonShift = shifts.find(s => s.code === "N" || s.name.toLowerCase().includes("normal") || s.name.toLowerCase().includes("tarde"));
            
            if (!morningShift) morningShift = shifts.find(s => s.start <= "08:00") || shifts[0];
            if (!nightShift) nightShift = shifts.find(s => s.start >= "17:00") || shifts[shifts.length - 1];
            if (!afternoonShift) {
                afternoonShift = shifts.find(s => s.id !== morningShift.id && s.id !== nightShift.id) || shifts[1] || morningShift;
            }
            
            logs.push(\`⚙️ Resolviendo Turnos: Apertura=[\${morningShift.code}], Normal=[\${afternoonShift.code}], Cierre=[\${nightShift.code}]\`);

            // Pre-calculate weeks for rest day logic
            const weekForDay = {};
            let curWk = 0;
            activeDays.forEach(day => {
              weekForDay[day.dateStr] = curWk;
              if (day.dayOfWeek === 7) curWk++;
            });

            // Track assigned counts per employee
            const openingsCount = {};
            const closingsCount = {};
            const weekendOffAssigned = {};
            activeEmployees.forEach((e) => {
              openingsCount[e.id] = 0;
              closingsCount[e.id] = 0;
              weekendOffAssigned[e.id] = false;
            });

            // 1. Calculate weekends in the range
            const weekends = [];
            activeDays.forEach((d) => {
              if (d.dayOfWeek === 6) {
                const sunDateObj = new Date(d.dateStr + "T00:00:00");
                sunDateObj.setDate(sunDateObj.getDate() + 1);
                const sunStr = sunDateObj.toISOString().slice(0, 10);
                weekends.push({
                  sat: d.dateStr,
                  sun: sunStr,
                  dayNumber: d.dayNumber,
                });
              }
            });

            // STEP 1: Absences (Highest priority)
            activeEmployees.forEach((emp) => {
              activeDays.forEach(day => {
                const isUnavailable = ["Licencia", "Vacaciones", "Descanso Médico"].includes(emp.status) &&
                  emp.unavailableStartDate && emp.unavailableEndDate &&
                  day.dateStr >= emp.unavailableStartDate && day.dateStr <= emp.unavailableEndDate;
                
                if (isUnavailable) {
                  let absenceCode = "LIBRE";
                  if (emp.status === "Licencia") absenceCode = "LC";
                  if (emp.status === "Vacaciones") absenceCode = "V";
                  if (emp.status === "Descanso Médico") absenceCode = "DM";
                  newAssignments[\`\${emp.id}_\${day.dateStr}\`] = absenceCode;
                }
              });
            });

            // STEP 2: Guarantee Weekend Off Rule (1 full weekend off per month per employee)
            if (weekendRule.enabled && weekends.length > 0) {
              logs.push(
                \`⚙️ Aplicando Regla de Fines de Semana: Asignando 01 fin de semana completo (Sáb y Dom) libre por trabajador.\`
              );
              activeEmployees.forEach((emp, empIdx) => {
                // Distribute weekends equitably among employees
                const assignedWeekendIdx = empIdx % weekends.length;
                const weekend = weekends[assignedWeekendIdx];
                if (weekend) {
                  if (!newAssignments[\`\${emp.id}_\${weekend.sat}\`]) newAssignments[\`\${emp.id}_\${weekend.sat}\`] = "LIBRE";
                  if (!newAssignments[\`\${emp.id}_\${weekend.sun}\`]) newAssignments[\`\${emp.id}_\${weekend.sun}\`] = "LIBRE";
                  weekendOffAssigned[emp.id] = true;
                  logs.push(
                    \`✓ \${emp.name} descansará el fin de semana del día \${weekend.dayNumber} (Sábado y Domingo libres).\`
                  );
                }
              });
            }

            // STEP 3: Ensure EXACTLY 2 days off per week for EVERY employee
            activeEmployees.forEach((emp) => {
              const daysOffPerWeek = {};
              for(let i=0; i<=curWk; i++) daysOffPerWeek[i] = 0;
                
              activeDays.forEach(day => {
                 const shift = newAssignments[\`\${emp.id}_\${day.dateStr}\`];
                 if (["LIBRE", "LC", "V", "DM"].includes(shift)) {
                     daysOffPerWeek[weekForDay[day.dateStr]]++;
                 }
              });

              // Helper: ensure 2 days off per week are NEVER consecutive (except for the assigned weekend off)
              const canAssignRestWithoutConsecutiveViolation = (dateStr) => {
                  const dayIdx = activeDays.findIndex(d => d.dateStr === dateStr);
                  if (dayIdx === -1) return false;
                  const isRest = (shift) => ["LIBRE", "LC", "V", "DM"].includes(shift);
                  
                  if (dayIdx > 0) {
                      const prevDay = activeDays[dayIdx - 1];
                      if (isRest(newAssignments[\`\${emp.id}_\${prevDay.dateStr}\`])) return false;
                  }
                  if (dayIdx < activeDays.length - 1) {
                      const nextDay = activeDays[dayIdx + 1];
                      if (isRest(newAssignments[\`\${emp.id}_\${nextDay.dateStr}\`])) return false;
                  }
                  return true;
              };

              // First try preferred days
              activeDays.forEach(day => {
                if (newAssignments[\`\${emp.id}_\${day.dateStr}\`]) return; 
                const wIdx = weekForDay[day.dateStr];
                const isPreferredRest = (emp.preferredRestDays || []).includes(day.dateStr);
                if (isPreferredRest && daysOffPerWeek[wIdx] < 2 && canAssignRestWithoutConsecutiveViolation(day.dateStr)) {
                   newAssignments[\`\${emp.id}_\${day.dateStr}\`] = "LIBRE";
                   daysOffPerWeek[wIdx]++;
                }
              });

              // Then fill up to 2 days off per week
              activeDays.forEach(day => {
                if (newAssignments[\`\${emp.id}_\${day.dateStr}\`]) return;
                const wIdx = weekForDay[day.dateStr];
                if (daysOffPerWeek[wIdx] < 2 && canAssignRestWithoutConsecutiveViolation(day.dateStr)) {
                   newAssignments[\`\${emp.id}_\${day.dateStr}\`] = "LIBRE";
                   daysOffPerWeek[wIdx]++;
                }
              });
              
              // FALLBACK: if STILL less than 2 days off (e.g. impossible due to edges), relax consecutive constraint!
              activeDays.forEach(day => {
                if (newAssignments[\`\${emp.id}_\${day.dateStr}\`]) return;
                const wIdx = weekForDay[day.dateStr];
                if (daysOffPerWeek[wIdx] < 2) {
                   newAssignments[\`\${emp.id}_\${day.dateStr}\`] = "LIBRE";
                   daysOffPerWeek[wIdx]++;
                }
              });
            });

            // STEP 4: Daily Coverage (Openings / Closings)
            activeDays.forEach((day) => {
              const dayRule = dayCoverageRules.find((r) => r.dayOfWeek === day.dayOfWeek);
              const reqs = dayRule ? dayRule.requirements : [];
              let dailyOpenings = 0;
              let dailyClosings = 0;

              // Normal coverage requirements
              reqs.forEach((req) => {
                let assignedCount = 0;
                const candidates = activeEmployees.filter((emp) => {
                  if (!emp.role || !req.role) return false;
                  if (emp.role.trim().toLowerCase() !== req.role.trim().toLowerCase()) return false;
                  // If already has a day off, can't work!
                  const currentShift = newAssignments[\`\${emp.id}_\${day.dateStr}\`];
                  if (["LIBRE", "LC", "V", "DM"].includes(currentShift)) return false;
                  return true;
                });
                
                candidates.forEach((emp) => {
                  if (assignedCount >= req.count) return;
                  const currentShift = newAssignments[\`\${emp.id}_\${day.dateStr}\`];
                  if (currentShift) return; // already got an assignment in this loop

                  const openRule = openingClosingRules.find(r => r.role === emp.role && r.type === "apertura");
                  const closeRule = openingClosingRules.find(r => r.role === emp.role && r.type === "cierre");
                  // Rule 3: Only roles explicitly defined in the rules can do opening or closing.
                  const canDoOpen = openRule && openingsCount[emp.id] < openRule.maxPerMonth;
                  const canDoClose = closeRule && closingsCount[emp.id] < closeRule.maxPerMonth;
                  
                  let chosenShift = afternoonShift ? afternoonShift.id : morningShift.id;
                  if (canDoOpen && openingsCount[emp.id] <= closingsCount[emp.id] && dailyOpenings < 1) {
                    chosenShift = morningShift.id;
                    openingsCount[emp.id] = (openingsCount[emp.id] || 0) + 1;
                    dailyOpenings++;
                  } else if (canDoClose && dailyClosings < 1) {
                    chosenShift = nightShift.id;
                    closingsCount[emp.id] = (closingsCount[emp.id] || 0) + 1;
                    dailyClosings++;
                  } else {
                    chosenShift = afternoonShift ? afternoonShift.id : morningShift.id;
                  }
                  newAssignments[\`\${emp.id}_\${day.dateStr}\`] = chosenShift;
                  assignedCount++;
                });
              });

              // GUARANTEE 1 OPENING and 1 CLOSING per day
              const unassignedCandidates = activeEmployees.filter(emp => !newAssignments[\`\${emp.id}_\${day.dateStr}\`]);
              
              if (dailyOpenings < 1 && unassignedCandidates.length > 0) {
                  let emp = unassignedCandidates.find(e => {
                      const rule = openingClosingRules.find(r => r.role === e.role && r.type === "apertura");
                      return rule && openingsCount[e.id] < rule.maxPerMonth;
                  });
                  if (!emp) emp = unassignedCandidates[0]; 
                  if (emp) {
                      newAssignments[\`\${emp.id}_\${day.dateStr}\`] = morningShift.id;
                      openingsCount[emp.id] = (openingsCount[emp.id] || 0) + 1;
                      dailyOpenings++;
                  }
              }
              if (dailyClosings < 1 && unassignedCandidates.length > 0) {
                  let emp = unassignedCandidates.find(e => {
                      if (newAssignments[\`\${e.id}_\${day.dateStr}\`] === morningShift.id) return false;
                      const rule = openingClosingRules.find(r => r.role === e.role && r.type === "cierre");
                      return rule && closingsCount[e.id] < rule.maxPerMonth;
                  });
                  if (!emp) emp = unassignedCandidates.find(e => newAssignments[\`\${e.id}_\${day.dateStr}\`] !== morningShift.id) || unassignedCandidates[0];
                  if (emp) {
                      newAssignments[\`\${emp.id}_\${day.dateStr}\`] = nightShift.id;
                      closingsCount[emp.id] = (closingsCount[emp.id] || 0) + 1;
                      dailyClosings++;
                  }
              }
            });

            // STEP 5: Fill remaining days with "Normal" shift
            activeEmployees.forEach((emp) => {
              activeDays.forEach(day => {
                if (!newAssignments[\`\${emp.id}_\${day.dateStr}\`]) {
                  newAssignments[\`\${emp.id}_\${day.dateStr}\`] = afternoonShift ? afternoonShift.id : morningShift.id;
                }
              });
            });

`;

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker);
const finalContent = content.substring(0, startIdx) + replacement + content.substring(endIdx);

fs.writeFileSync('./app/src/main/assets/index.html', finalContent);
console.log("Rewrote scheduler");
