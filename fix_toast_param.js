const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// Replace showToast: setNotificationToast, with showToast,
content = content.replace(/showToast:\s*setNotificationToast/g, 'showToast: showToast');

fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Fixed showToast params");
