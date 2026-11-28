const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const targetStart = `            // STEP 1: Absences (Highest priority)`;
const targetEnd = `            // STEP 3.5: Calculate PROPORTIONAL Opening/Closing Limits for Rule 4`;

if (!content.includes(targetStart) || !content.includes(targetEnd)) {
    console.log("Could not find targets");
    process.exit(1);
}

const replacement = `            // Helper structures for Coverage-Aware Rest Assignment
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

            const isRest = (shift) => ["LIBRE", "LC", "V", "DM", "K"].includes(shift);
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
            
            const getGlobalSurplus = (dateStr) => {
                let resting = 0;
                activeEmployees.forEach(e => {
                    if (isRest(newAssignments[\`\${e.id}_\${dateStr}\`])) {
                        resting++;
                    }
                });
                const working = activeEmployees.length - resting;
                return working - 6; // Goal is at least 6 employees working per day
            };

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

            // STEP 1.5: Preferred Rest Days (Rule c4)
            const prefRule = criteria.find(c => c.id === "c4");
            if (prefRule && prefRule.enabled) {
                logs.push(\`⚙️ Aplicando Regla de Descansos Preferidos: Priorizando días solicitados por los colaboradores.\`);
                activeEmployees.forEach(emp => {
                    if (emp.preferredRestDays && emp.preferredRestDays.length > 0) {
                        emp.preferredRestDays.forEach(prefDateStr => {
                            const dayObj = activeDays.find(d => d.dateStr === prefDateStr);
                            if (dayObj && !newAssignments[\`\${emp.id}_\${prefDateStr}\`]) {
                                // Force assign if global coverage allows it
                                if (getGlobalSurplus(prefDateStr) > 0 || dayObj.isWeekend) {
                                    newAssignments[\`\${emp.id}_\${prefDateStr}\`] = "LIBRE";
                                    logs.push(\`✓ \${emp.name} descansará el día \${dayObj.dayNumber} (Día Preferido).\`);
                                }
                            }
                        });
                    }
                });
            }

            // STEP 2: Guarantee Weekend Off Rule (1 full weekend off per month per employee)
            if (weekendRule.enabled && weekends.length > 0) {
              logs.push(
                \`⚙️ Aplicando Regla de Fines de Semana: Asignando fines de semana libres.\`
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
                    logs.push(\`✓ \${emp.name} (Gerente de Tienda) descansará múltiples fines de semana.\`);
                } else {
                    // Distribute weekends equitably among employees
                    // Try to find a weekend where they don't already have a preferred day off that week to avoid >2 days off
                    let bestWeekend = null;
                    for (let i = 0; i < weekends.length; i++) {
                        const candidateWkIdx = (empIdx + i) % weekends.length;
                        const wk = weekends[candidateWkIdx];
                        
                        // Check if they already have days off in this week (e.g., from preferred days)
                        // A rough check: does weekForDay of sat have any other rests?
                        const wkNum = weekForDay[wk.sat];
                        let restsInWk = 0;
                        activeDays.filter(d => weekForDay[d.dateStr] === wkNum).forEach(d => {
                            if (isRest(newAssignments[\`\${emp.id}_\${d.dateStr}\`])) restsInWk++;
                        });
                        
                        if (restsInWk === 0) {
                            bestWeekend = wk;
                            break;
                        }
                    }
                    
                    if (!bestWeekend) bestWeekend = weekends[empIdx % weekends.length]; // fallback

                    if (bestWeekend) {
                      if (!newAssignments[\`\${emp.id}_\${bestWeekend.sat}\`]) newAssignments[\`\${emp.id}_\${bestWeekend.sat}\`] = "LIBRE";
                      if (!newAssignments[\`\${emp.id}_\${bestWeekend.sun}\`]) newAssignments[\`\${emp.id}_\${bestWeekend.sun}\`] = "LIBRE";
                      weekendOffAssigned[emp.id] = true;
                      logs.push(
                        \`✓ \${emp.name} descansará el fin de semana del día \${bestWeekend.dayNumber} (Sábado y Domingo libres).\`
                      );
                    }
                }
              });
            }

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

            const getMaxStreakSoFar = (empId, testDateStr, currentWeekEndIdx) => {
                let maxStreak = 0;
                let currStreak = 0;
                for (let i = 0; i <= currentWeekEndIdx; i++) {
                    const isTestDay = activeDays[i].dateStr === testDateStr;
                    const shift = newAssignments[\`\${empId}_\${activeDays[i].dateStr}\`];
                    if (isTestDay || isRest(shift)) {
                        currStreak = 0;
                    } else {
                        currStreak++;
                        if (currStreak > maxStreak) maxStreak = currStreak;
                    }
                }
                return maxStreak;
            };

            // STEP 3: Ensure EXACTLY 2 days off per week for EVERY employee
            activeEmployees.forEach((emp) => {
              weeks.forEach(weekDays => {
                let daysOffThisWeek = weekDays.filter(d => isRest(newAssignments[\`\${emp.id}_\${d.dateStr}\`])).length;
                const weekEndIdx = activeDays.findIndex(d => d.dateStr === weekDays[weekDays.length - 1].dateStr);

                while (daysOffThisWeek < 2) {
                    // RULE 1: Exclude weekends (Saturdays & Sundays) from regular days off candidates
                    let candidateDays = weekDays.filter(d => !newAssignments[\`\${emp.id}_\${d.dateStr}\`] && d.dayOfWeek !== 6 && d.dayOfWeek !== 7);
                    if (candidateDays.length === 0) break;

                    const canAssignWithoutConsecutiveViolation = (dateStr) => {
                        const dayIdx = activeDays.findIndex(d => d.dateStr === dateStr);
                        if (dayIdx > 0 && isRest(newAssignments[\`\${emp.id}_\${activeDays[dayIdx-1].dateStr}\`])) return false;
                        if (dayIdx < activeDays.length - 1 && isRest(newAssignments[\`\${emp.id}_\${activeDays[dayIdx+1].dateStr}\`])) return false;
                        return true;
                    };

                    const isPrefRuleEnabled = prefRule ? prefRule.enabled : true;

                    let scoredDays = candidateDays.map(d => {
                        let surplus = getSurplus(d.dateStr, d.dayOfWeek, emp.role);
                        let globalSurplus = getGlobalSurplus(d.dateStr);
                        
                        let isPreferred = (emp.preferredRestDays || []).includes(d.dateStr);
                        let isPrefScore = isPreferred ? (isPrefRuleEnabled ? 5000 : 10) : 0;
                        
                        let spread = (d.dayNumber * 7) % 5;
                        
                        let maxStreak = getMaxStreakSoFar(emp.id, d.dateStr, weekEndIdx);
                        let streakPenalty = maxStreak > 7 ? -10000 : 0; 
                        let globalCoveragePenalty = globalSurplus <= 0 ? -20000 : 0;
                        
                        return { 
                            day: d, 
                            surplus, 
                            globalSurplus,
                            isPreferred: isPrefRuleEnabled && isPreferred,
                            score: (surplus * 10) + isPrefScore + spread + streakPenalty + globalCoveragePenalty, 
                            consecOk: canAssignWithoutConsecutiveViolation(d.dateStr), 
                            maxStreak 
                        };
                    });

                    scoredDays.sort((a, b) => b.score - a.score);

                    let assigned = false;
                    
                    // Pass 1: Strict constraints (consecutive OK, role surplus OK OR is preferred day, max streak OK, AND global coverage >= 6)
                    for (let sd of scoredDays) {
                        if (sd.consecOk && (sd.surplus > 0 || sd.isPreferred) && sd.maxStreak <= 7 && sd.globalSurplus > 0) {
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
                    }
                }
              });
            });

`;

const part1 = content.split(targetStart)[0];
const part2 = targetEnd + content.split(targetEnd)[1];

fs.writeFileSync('./app/src/main/assets/index.html', part1 + replacement + part2);
console.log("Rewrite complete");
