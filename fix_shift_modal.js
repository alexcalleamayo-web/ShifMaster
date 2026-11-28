const fs = require('fs');
let code = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// Replace flex flex-col overflow-hidden with relative
code = code.replace(
  /<div\s*className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"\s*style=\{\{\s*maxHeight:\s*"90vh",?\s*\}\}\s*onClick=\{\(e\) => e.stopPropagation\(\)\}\s*>/g,
  '<div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl relative" onClick={(e) => e.stopPropagation()}>'
);

// Replace the scrollable container inside shiftModalOpen
code = code.replace(
  /<div\s*className="custom-scrollbar p-4 flex flex-col gap-2"\s*style=\{\{\s*flex:\s*"1 1 auto",\s*minHeight:\s*0,\s*overflowY:\s*"auto",?\s*\}\}\s*>/g,
  '<div className="custom-scrollbar p-4 flex flex-col gap-2 overflow-y-auto" style={{ maxHeight: "calc(90vh - 80px)" }}>'
);

fs.writeFileSync('./app/src/main/assets/index.html', code);
console.log("Fixed shift modal");
