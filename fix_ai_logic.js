const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// 1. Modify Step 2 for Gerente de Tienda
const targetStep2 = `            if (weekendRule.enabled && weekends.length > 0) {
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
            }`;

const newStep2 = `            if (weekendRule.enabled && weekends.length > 0) {
              logs.push(
                \`⚙️ Aplicando Regla de Fines de Semana: Asignando fines de semana libres equitativamente.\`
              );
              activeEmployees.forEach((emp, empIdx) => {
                if (emp.role === "Gerente de Tienda") {
                    // Give 2 weekends if possible
                    const w1 = weekends[0];
                    const w2 = weekends.length >= 3 ? weekends[2] : (weekends[1] || null);
                    
                    if (w1) {
                        if (!newAssignments[\`\${emp.id}_\${w1.sat}\`]) newAssignments[\`\${emp.id}_\${w1.sat}\`] = "LIBRE";
                        if (!newAssignments[\`\${emp.id}_\${w1.sun}\`]) newAssignments[\`\${emp.id}_\${w1.sun}\`] = "LIBRE";
                    }
                    if (w2 && w2 !== w1) {
                        if (!newAssignments[\`\${emp.id}_\${w2.sat}\`]) newAssignments[\`\${emp.id}_\${w2.sat}\`] = "LIBRE";
                        if (!newAssignments[\`\${emp.id}_\${w2.sun}\`]) newAssignments[\`\${emp.id}_\${w2.sun}\`] = "LIBRE";
                    }
                    weekendOffAssigned[emp.id] = true;
                    logs.push(\`✓ \${emp.name} (Gerente de Tienda) descansará múltiples fines de semana como excepción.\`);
                } else {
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
                }
              });
            }`;

content = content.replace(targetStep2, newStep2);

// 2. Add getGlobalSurplus and use it in Step 3
const targetGetSurplus = `            const getSurplus = (dateStr, dayOfWeek, role) => {
                const total = employeesByRole[role] ? employeesByRole[role].length : 0;
                const required = reqsByDayOfWeekAndRole[dayOfWeek][role] || 0;
                let resting = 0;
                activeEmployees.forEach(e => {
                    if (e.role === role && isRest(newAssignments[\`\${e.id}_\${dateStr}\`])) {
                        resting++;
                    }
                });
                return total - required - resting;
            };`;

const newGetSurplus = `            const getSurplus = (dateStr, dayOfWeek, role) => {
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
            
            const getGlobalSurplus = (dateStr) => {
                let resting = 0;
                activeEmployees.forEach(e => {
                    if (isRest(newAssignments[\`\${e.id}_\${dateStr}\`])) {
                        resting++;
                    }
                });
                const working = activeEmployees.length - resting;
                return working - 6; // Goal is at least 6 employees working per day
            };`;

content = content.replace(targetGetSurplus, newGetSurplus);

const targetScoring = `                    let scoredDays = candidateDays.map(d => {
                        let surplus = getSurplus(d.dateStr, d.dayOfWeek, emp.role);
                        let isPref = (emp.preferredRestDays || []).includes(d.dateStr) ? 10 : 0;
                        let spread = (d.dayNumber * 7) % 5;
                        
                        // NEW RULE: Max 7 days streak
                        let maxStreak = getMaxStreakSoFar(emp.id, d.dateStr, weekEndIdx);
                        let streakPenalty = maxStreak > 7 ? -10000 : 0; 
                        
                        return { 
                            day: d, 
                            surplus, 
                            score: surplus * 10 + isPref + spread + streakPenalty, 
                            consecOk: canAssignWithoutConsecutiveViolation(d.dateStr), 
                            maxStreak 
                        };
                    });

                    scoredDays.sort((a, b) => b.score - a.score);

                    let assigned = false;
                    
                    // Pass 1: Try to assign only if no consecutive violation AND surplus > 0 AND maxStreak <= 7
                    for (let sd of scoredDays) {
                        if (sd.consecOk && sd.surplus > 0 && sd.maxStreak <= 7) {
                            newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                            daysOffThisWeek++;
                            assigned = true;
                            break;
                        }
                    }
                    // Pass 2: Drop surplus requirement but STRICTLY ENFORCE non-consecutive AND maxStreak <= 7
                    if (!assigned) {
                        for (let sd of scoredDays) {
                            if (sd.consecOk && sd.maxStreak <= 7) {
                                newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                                daysOffThisWeek++;
                                assigned = true;
                                break;
                            }
                        }
                    }
                    // Pass 3: Drop maxStreak <= 7 requirement, but keep non-consecutive (should rarely happen unless forced)
                    if (!assigned) {
                        for (let sd of scoredDays) {
                            if (sd.consecOk) {
                                newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                                daysOffThisWeek++;
                                assigned = true;
                                break;
                            }
                        }
                    }
                    // Pass 4: Ultimate Fallback ONLY IF mathematically blocked (should almost never happen on 5 weekdays)
                    if (!assigned) {
                        if (scoredDays.length > 0) {
                            newAssignments[\`\${emp.id}_\${scoredDays[0].day.dateStr}\`] = "LIBRE";
                            daysOffThisWeek++;
                        } else {
                            break; // No valid days left
                        }
                    }`;

const newScoring = `                    let scoredDays = candidateDays.map(d => {
                        let surplus = getSurplus(d.dateStr, d.dayOfWeek, emp.role);
                        let globalSurplus = getGlobalSurplus(d.dateStr);
                        let isPref = (emp.preferredRestDays || []).includes(d.dateStr) ? 10 : 0;
                        let spread = (d.dayNumber * 7) % 5;
                        
                        // NEW RULE: Max 7 days streak
                        let maxStreak = getMaxStreakSoFar(emp.id, d.dateStr, weekEndIdx);
                        let streakPenalty = maxStreak > 7 ? -10000 : 0; 
                        let globalCoveragePenalty = globalSurplus <= 0 ? -20000 : 0; // Extremely high penalty to avoid dropping below 6 workers
                        
                        return { 
                            day: d, 
                            surplus, 
                            globalSurplus,
                            score: (surplus * 10) + isPref + spread + streakPenalty + globalCoveragePenalty, 
                            consecOk: canAssignWithoutConsecutiveViolation(d.dateStr), 
                            maxStreak 
                        };
                    });

                    scoredDays.sort((a, b) => b.score - a.score);

                    let assigned = false;
                    
                    // Pass 1: Strict constraints (consecutive OK, role surplus OK, max streak OK, AND global coverage >= 6)
                    for (let sd of scoredDays) {
                        if (sd.consecOk && sd.surplus > 0 && sd.maxStreak <= 7 && sd.globalSurplus > 0) {
                            newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                            daysOffThisWeek++;
                            assigned = true;
                            break;
                        }
                    }
                    // Pass 1.5: Drop role surplus requirement, but MAINTAIN global coverage >= 6
                    if (!assigned) {
                        for (let sd of scoredDays) {
                            if (sd.consecOk && sd.maxStreak <= 7 && sd.globalSurplus > 0) {
                                newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                                daysOffThisWeek++;
                                assigned = true;
                                break;
                            }
                        }
                    }
                    // Pass 2: If we absolutely must drop below 6 workers to give a mandatory day off, we do it but keep other limits
                    if (!assigned) {
                        for (let sd of scoredDays) {
                            if (sd.consecOk && sd.maxStreak <= 7) {
                                newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                                daysOffThisWeek++;
                                assigned = true;
                                break;
                            }
                        }
                    }
                    // Pass 3: Drop maxStreak <= 7 requirement, but keep non-consecutive
                    if (!assigned) {
                        for (let sd of scoredDays) {
                            if (sd.consecOk) {
                                newAssignments[\`\${emp.id}_\${sd.day.dateStr}\`] = "LIBRE";
                                daysOffThisWeek++;
                                assigned = true;
                                break;
                            }
                        }
                    }
                    // Pass 4: Ultimate Fallback ONLY IF mathematically blocked
                    if (!assigned) {
                        if (scoredDays.length > 0) {
                            newAssignments[\`\${emp.id}_\${scoredDays[0].day.dateStr}\`] = "LIBRE";
                            daysOffThisWeek++;
                        } else {
                            break; // No valid days left
                        }
                    }`;

content = content.replace(targetScoring, newScoring);

fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Successfully patched AI logic");
