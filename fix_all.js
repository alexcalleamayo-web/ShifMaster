const fs = require('fs');
let code = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// shiftEditModalOpen
code = code.replace(
  /<div\s*className="w-full max-w-md bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"\s*style=\{\{\s*maxHeight:\s*"90vh",?\s*\}\}\s*onClick=\{\(e\) => e.stopPropagation\(\)\}\s*>\s*(<div className="px-5 py-4 bg-slate-100[\s\S]*?<\/div>)\s*<form\s*className="flex flex-col min-h-0 w-full"\s*style=\{\{.*?\}\}\s*onSubmit=\{([\s\S]*?)\}\s*>/,
  '<form className="w-full max-w-md bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ maxHeight: "90vh" }} onClick={(e) => e.stopPropagation()} onSubmit={$2}>\n$1\n'
);

// employeeModalOpen
code = code.replace(
  /<div\s*className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"\s*style=\{\{\s*maxHeight:\s*"90vh",?\s*\}\}\s*onClick=\{\(e\) => e.stopPropagation\(\)\}\s*>\s*(<div className="px-5 py-4 bg-slate-100[\s\S]*?<\/div>)\s*<form\s*className="flex flex-col min-h-0 w-full"\s*style=\{\{.*?\}\}\s*onSubmit=\{([\s\S]*?)\}\s*>/,
  '<form className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ maxHeight: "90vh" }} onClick={(e) => e.stopPropagation()} onSubmit={$2}>\n$1\n'
);

// roleModalOpen
code = code.replace(
  /<div\s*className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"\s*style=\{\{\s*maxHeight:\s*"90vh",?\s*\}\}\s*onClick=\{\(e\) => e.stopPropagation\(\)\}\s*>\s*(<div className="px-5 py-4 bg-slate-100[\s\S]*?<\/div>)\s*<form\s*className="flex flex-col min-h-0 w-full"\s*style=\{\{.*?\}\}\s*onSubmit=\{([\s\S]*?)\}\s*>/,
  '<form className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ maxHeight: "90vh" }} onClick={(e) => e.stopPropagation()} onSubmit={$2}>\n$1\n'
);

fs.writeFileSync('./app/src/main/assets/index.html', code);
console.log('Replaced top forms');
