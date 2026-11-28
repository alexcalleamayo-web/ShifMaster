const fs = require('fs');
let code = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// We want to transform the forms.
// Current structure:
// <div fixed bg...>
//   <form className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ maxHeight: "90vh" }} onClick={(e) => e.stopPropagation()} onSubmit={...}>
//     <div header>
//     <div scrollable style={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto' }}>
//     <div footer>
//   </form>
// </div>

function rewriteModal(codeStr, type) {
    let maxWidth = type === 'employee' ? 'max-w-lg' : (type === 'shiftEdit' ? 'max-w-md' : 'max-w-sm');
    let modalState = type === 'employee' ? 'employeeModalOpen' : (type === 'shiftEdit' ? 'shiftEditModalOpen' : 'roleModalOpen');
    
    // Find the start of the modal
    let startIdx = codeStr.indexOf(`{${modalState} && (`);
    if (startIdx === -1) return codeStr;
    
    // We will do a generic replacement by looking for the form tag.
    // Instead of complex regex, let's just do targeted string replacements.
    
    let regex = new RegExp(
        `(\\{${modalState} && \\(\\s*<div\\s*className="fixed inset-0 z-\\[999999\\] bg-slate-900\\/75 flex items-center justify-center p-3"\\s*style=\\{\\{\\s*zIndex:\\s*999999,\\s*\\}\\}\\s*onClick=\\{[^\\}]+\\}\\s*>\\s*)<form\\s*className="w-full ${maxWidth} bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"\\s*style=\\{\\{\\s*maxHeight:\\s*"90vh",?\\s*\\}\\}\\s*onClick=\\{\\(e\\) => e\\.stopPropagation\\(\\)\\}\\s*onSubmit=\\{([\\s\\S]*?)\\}>(?:\\s*<div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">([\\s\\S]*?)<\\/div>)(?:\\s*<div\\s*className="custom-scrollbar p-5 flex flex-col gap-4"\\s*style=\\{\\{\\s*flex: "1 1 auto",\\s*minHeight: 0,\\s*overflowY: "auto",\\s*\\}\\}\\s*>([\\s\\S]*?)<\\/div>)(?:\\s*<div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">([\\s\\S]*?)<\\/div>)`,
        'g'
    );
    
    return codeStr.replace(regex, (match, p1, p2, p3, p4, p5) => {
        return `${p1}<div className="w-full ${maxWidth} bg-white rounded-2xl shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
                  <form onSubmit={${p2}}>
                    <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center rounded-t-2xl">${p3}</div>
                    <div className="custom-scrollbar p-5 flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 140px)' }}>${p4}</div>
                    <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center rounded-b-2xl">${p5}</div>`; // Note: closing tags missing from regex match, they are matched later, wait, actually I need to close the form and div
    });
}

// Wait, the regex might be too brittle due to Prettier formatting.
// Let's use Babel to do this safely.
