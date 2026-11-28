const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const targetStr = `onClick={() => {
                        if (typeof window.generateCoverageExcel === 'function') {
                          window.generateCoverageExcel({`;
const newStr = `onClick={() => {
                        generateCoverageExcel({`;

content = content.replace(targetStr, newStr);

const targetStr2 = `showToast: setNotificationToast,
                          });
                        }
                        setCoverageImageModal(false);`;
const newStr2 = `showToast: setNotificationToast,
                        });
                        setCoverageImageModal(false);`;

content = content.replace(targetStr2, newStr2);
fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Fixed Excel Button");
