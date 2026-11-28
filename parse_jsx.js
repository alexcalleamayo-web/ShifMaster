const fs = require('fs');
const content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');
const scriptMatch = content.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);
if (scriptMatch) {
    fs.writeFileSync('temp.jsx', scriptMatch[1]);
    console.log("Extracted to temp.jsx");
}
