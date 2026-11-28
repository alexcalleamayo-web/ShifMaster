const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const targetScoring = `                    let scoredDays = candidateDays.map(d => {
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
                    }`;

const newScoring = `                    const prefRule = criteria.find(c => c.id === "c4");
                    const isPrefRuleEnabled = prefRule ? prefRule.enabled : true;

                    let scoredDays = candidateDays.map(d => {
                        let surplus = getSurplus(d.dateStr, d.dayOfWeek, emp.role);
                        let globalSurplus = getGlobalSurplus(d.dateStr);
                        
                        let isPreferred = (emp.preferredRestDays || []).includes(d.dateStr);
                        let isPrefScore = isPreferred ? (isPrefRuleEnabled ? 5000 : 10) : 0;
                        
                        let spread = (d.dayNumber * 7) % 5;
                        
                        // NEW RULE: Max 7 days streak
                        let maxStreak = getMaxStreakSoFar(emp.id, d.dateStr, weekEndIdx);
                        let streakPenalty = maxStreak > 7 ? -10000 : 0; 
                        let globalCoveragePenalty = globalSurplus <= 0 ? -20000 : 0; // Extremely high penalty to avoid dropping below 6 workers
                        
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
                    }`;

if(content.includes(targetScoring.trim().split('\\n')[0])) {
    // we need to be careful with indentation matching. Let's use regex or just simple replace.
    // simpler: replace using split/join to avoid whitespace issues
}
