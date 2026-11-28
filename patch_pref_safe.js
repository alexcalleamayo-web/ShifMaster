const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// The original map block
const originalMapStart = `                    let scoredDays = candidateDays.map(d => {`;
const originalMapEnd = `                        if (sd.consecOk && sd.surplus > 0 && sd.maxStreak <= 7 && sd.globalSurplus > 0) {`;

// Make sure we can find it
if (!content.includes(originalMapStart)) {
    console.log("Could not find map start");
    process.exit(1);
}

const replacement = `                    const prefRule = criteria.find(c => c.id === "c4");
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
                        if (sd.consecOk && (sd.surplus > 0 || sd.isPreferred) && sd.maxStreak <= 7 && sd.globalSurplus > 0) {`;

// Replace the substring between mapStart and mapEnd
const part1 = content.split(originalMapStart)[0];
const part2 = content.split(originalMapEnd)[1];

const finalContent = part1 + replacement + part2;
fs.writeFileSync('./app/src/main/assets/index.html', finalContent);
console.log("Patched preferred days logic");
