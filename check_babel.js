const fs = require('fs');
const babel = require('@babel/core');

const content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');
const scriptMatch = content.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);

if (scriptMatch) {
  try {
    babel.transformSync(scriptMatch[1], {
      presets: ['@babel/preset-react'],
      filename: 'script.js'
    });
    console.log("Babel compilation successful.");
  } catch (err) {
    console.error("Babel error:", err.message);
  }
} else {
  console.log("No babel script found.");
}
