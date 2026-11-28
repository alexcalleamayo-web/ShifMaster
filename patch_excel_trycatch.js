const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const startStr = `        if (showToast) showToast("Generando archivo Excel...");`;

const endStr = `        if (navigator.share && navigator.canShare) {
            const file = new File([blob], fileName, { type: blob.type });`;

// We don't need to wrap the whole thing, just knowing where it starts and ends.
// Actually, it's safer to just replace `if (showToast) showToast("Generando archivo Excel...");` with `try { ...`
// Let's just do a manual replace using regex or string replace.

const target = `        if (showToast) showToast("Generando archivo Excel...");`;
const replacement = `        if (showToast) showToast("Generando archivo Excel...");
        try {`;

content = content.replace(target, replacement);

const targetEnd = `        } else {
            fallbackDownload();
        }
      }`;

const replacementEnd = `        } else {
            fallbackDownload();
        }
        } catch (error) {
            console.error("Error al generar Excel:", error);
            if (showToast) showToast("Error al generar Excel: " + error.message, "error");
        }
      }`;

content = content.replace(targetEnd, replacementEnd);
fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Patched Excel try catch");
