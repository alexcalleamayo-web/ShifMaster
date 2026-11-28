const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const regex = /<input\s+type="date"\s+defaultValue={[^}]+}\s+onChange={\(e\) => {[\s\S]*?}}\s+id="dashboard-date-picker"\s+className="[^"]+"\s+\/>/m;

const replacement = `<input
                           type="date"
                           value={dashboardDate}
                           onChange={(e) => setDashboardDate(e.target.value)}
                           id="dashboard-date-picker"
                           className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-bold focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
                        />`;

content = content.replace(regex, replacement);

const regex2 = /const dashboardDate = document.getElementById\('dashboard-date-picker'\)\?.value \|\| \(\(\) => {[\s\S]*?}\)\(\);/gm;
content = content.replace(regex2, "");

fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Fixed dashboard state.");
