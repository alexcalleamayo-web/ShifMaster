const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const startMarker = `// STEP 3: Ensure EXACTLY 2 days off per week for EVERY employee`;
const endMarker = `// STEP 5: Fill remaining days with "Normal" shift`;

if (content.indexOf(startMarker) === -1 || content.indexOf(endMarker) === -1) {
    console.error("Markers not found");
    process.exit(1);
}

const replacement = startMarker + `
            // Helper structures for Coverage-Aware Rest Assignment
            const employeesByRole = {};
            activeEmployees.forEach(e => {
                if (!employeesByRole[e.role]) employeesByRole[e.role] = [];
                employeesByRole[e.role].push(e);
            });
            const reqsByDayOfWeekAndRole = {};
            for (let i = 1; i <= 7; i++) reqsByDayOfWeekAndRole[i] = {};
            dayCoverageRules.forEach(rule => {
                rule.requirements.forEach(req => {
                    reqsByDayOfWeekAndRole[rule.dayOfWeek][req.role] = req.count;
                });
            });

            const isRest = (shift) => ["LIBRE", "LC", "V", "DM"].includes(shift);
            const getSurplus = (dateStr, dayOfWeek, role) => {
                const total = employeesByRole[role] ? employeesByRole[role].length : 0;
                const required = reqsByDayOfWeekAndRole[dayOfWeek][role] || 0;
                let resting = 0;
                activeEmployees.forEach(e => {
                    if (e.role === role && isRest(newAssignments[\`\${e.id}_\${dateStr}\`])) {
                        resting++;
                    }
                });
                return total - required - resting;
            };

            // Group days by week to ensure 2 days off per week boundary
            const weeks = [];
            let currentWeek = [];
            activeDays.forEach(day => {
                currentWeek.push(day);
                if (day.dayOfWeek === 7) {
                    weeks.push(currentWeek);
                    currentWeek = [];
                }
            });
            if (currentWeek.length > 0) weeks.push(currentWeek);

            activeEmployees.forEach((emp) => {
              weeks.forEach(weekDays => {
                let daysOffThisWeek = weekDays.filter(d => isRest(newAssignments[\`\${emp.id}_\${d.dateStr}\`])).length;
                if (daysOffThisWeek < 2) {
                    let candidateDays = weekDays.filter(d => !newAssignments[\`\${emp.id}_\${d.dateStr}\`]);
                    
                    const canAssignWithoutConsecutiveViolation = (dateStr) => {
                        const dayIdx = activeDays.findIndex(d => d.dateStr === dateStr);
                        if (dayIdx > 0 && isRest(newAssignments[\`\${emp.id}_\${activeDays[dayIdx-1].dateStr}\`])) return false;
                        if (dayIdx < activeDays.length - 1 && isRest(newAssignments[\`\${emp.id}_\${activeDays[dayIdx+1].dateStr}\`])) return false;
                        return true;
                    };

                    // Score days: prioritize days where role surplus is high (meaning coverage is safe)
                    let scoredDays = candidateDays.map(d => {
                        let surplus = getSurplus(d.dateStr, d.dayOfWeek, emp.role);
                        let isPref = (emp.preferredRestDays || []).includes(d.dateStr) ? 10 : 0;
                        let consecOk = canAssignWithoutConsecutiveViolation(d.dateStr) ? 100 : 0;
                        // Minor pseudo-random spread based on day number to avoid everyone picking Monday
                        let spread = (d.dayNumber * 7) % 5;
                        return { day: d, surplus, score: surplus * 10 + isPref + consecOk + spread, consecOk };
                    });

                    scoredDays.sort((a, b) => b.score - a.score);

                    // Pass 1: Strict (Needs Surplus > 0 AND Consecutive OK)
                    for (let sd of scoredDays) {
                        if (daysOffThisWeek >= 2) break;
                        if (sd.consecOk > 0 && sd.surplus > 0) {
                            newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                            daysOffThisWeek++;
                            sd.used = true;
                        }
                    }

                    // Pass 2: Legal Right > Coverage (Consecutive OK, but Surplus <= 0)
                    if (daysOffThisWeek < 2) {
                        for (let sd of scoredDays) {
                            if (daysOffThisWeek >= 2) break;
                            if (!sd.used && sd.consecOk > 0) {
                                newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                                daysOffThisWeek++;
                                sd.used = true;
                            }
                        }
                    }

                    // Pass 3: Legal Right > Anti-Consecutive (Surplus > 0, but Consecutive)
                    if (daysOffThisWeek < 2) {
                        for (let sd of scoredDays) {
                            if (daysOffThisWeek >= 2) break;
                            if (!sd.used && sd.surplus > 0) {
                                newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                                daysOffThisWeek++;
                                sd.used = true;
                            }
                        }
                    }

                    // Pass 4: Extreme Fallback (take whatever is left)
                    if (daysOffThisWeek < 2) {
                        for (let sd of scoredDays) {
                            if (daysOffThisWeek >= 2) break;
                            if (!sd.used) {
                                newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                                daysOffThisWeek++;
                                sd.used = true;
                            }
                        }
                    }
                }
              });
            });

            // STEP 4: Daily Coverage (Openings / Closings)
            activeDays.forEach((day) => {
              const dayRule = dayCoverageRules.find((r) => r.dayOfWeek === day.dayOfWeek);
              const reqs = dayRule ? dayRule.requirements : [];
              let dailyOpenings = 0;
              let dailyClosings = 0;

              // GUARANTEE 1 OPENING and 1 CLOSING per day overall FIRST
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
                  if (!emp) emp = unassignedCandidates.find(e => !newAssignments[\`\${e.id}_\${day.dateStr}\`]) || unassignedCandidates[0];
                  if (emp && !newAssignments[\`\${emp.id}_\${day.dateStr}\`]) {
                      newAssignments[\`\${emp.id}_\${day.dateStr}\`] = nightShift.id;
                      closingsCount[emp.id] = (closingsCount[emp.id] || 0) + 1;
                      dailyClosings++;
                  }
              }

              // Normal coverage requirements
              reqs.forEach((req) => {
                let assignedCount = 0;
                // Count those already assigned in this role (maybe they got the guaranteed open/close)
                activeEmployees.forEach(emp => {
                   if (emp.role.trim().toLowerCase() === req.role.trim().toLowerCase() && 
                       newAssignments[\`\${emp.id}_\${day.dateStr}\`] && 
                       !isRest(newAssignments[\`\${emp.id}_\${day.dateStr}\`])) {
                       assignedCount++;
                   }
                });

                const candidates = activeEmployees.filter((emp) => {
                  if (!emp.role || !req.role) return false;
                  if (emp.role.trim().toLowerCase() !== req.role.trim().toLowerCase()) return false;
                  if (newAssignments[\`\${emp.id}_\${day.dateStr}\`]) return false;
                  return true;
                });
                
                candidates.forEach((emp) => {
                  if (assignedCount >= req.count) return;

                  const openRule = openingClosingRules.find(r => r.role === emp.role && r.type === "apertura");
                  const closeRule = openingClosingRules.find(r => r.role === emp.role && r.type === "cierre");
                  const canDoOpen = openRule && openingsCount[emp.id] < openRule.maxPerMonth;
                  const canDoClose = closeRule && closingsCount[emp.id] < closeRule.maxPerMonth;
                  
                  let chosenShift = afternoonShift ? afternoonShift.id : morningShift.id;
                  if (canDoOpen && openingsCount[emp.id] <= closingsCount[emp.id]) {
                    chosenShift = morningShift.id;
                    openingsCount[emp.id] = (openingsCount[emp.id] || 0) + 1;
                    dailyOpenings++;
                  } else if (canDoClose) {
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
            });

            `;

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker);
const finalContent = content.substring(0, startIdx) + replacement + content.substring(endIdx);

fs.writeFileSync('./app/src/main/assets/index.html', finalContent);
console.log("Rewrote step3 and step4 for coverage-aware rests");
