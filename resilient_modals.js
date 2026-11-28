const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const modalStyles = `style={{ zIndex: 999999 }}`;
const cardStyles = `style={{ maxHeight: '90vh' }}`;
const formStyles = `style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}`;
const scrollStyles = `style={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto' }}`;

// 1. shiftEditModalOpen
content = content.replace(
  /\{shiftEditModalOpen && \(\s*<div className="fixed inset-0 z-\[999999\] bg-slate-900\/75 flex items-center justify-center p-3" onClick=\{\(\) => setShiftEditModalOpen\(false\)\}>\s*<form className="relative w-full max-w-md max-h-\[92vh\] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick=\{e => e.stopPropagation\(\)\} onSubmit=\{([\s\S]*?)\}>\s*<div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">([\s\S]*?)<\/div>\s*<div className="custom-scrollbar overflow-y-auto flex-1 min-h-0 p-5 flex flex-col gap-4">([\s\S]*?)<\/div>\s*<div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">([\s\S]*?)<\/div>\s*<\/form>\s*<\/div>\s*\)/,
  `{shiftEditModalOpen && (
    <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" ${modalStyles} onClick={() => setShiftEditModalOpen(false)}>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" ${cardStyles} onClick={e => e.stopPropagation()}>
        <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">$2</div>
        <form className="flex flex-col min-h-0 w-full" ${formStyles} onSubmit={$1}>
          <div className="custom-scrollbar p-5 flex flex-col gap-4" ${scrollStyles}>$3</div>
          <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">$4</div>
        </form>
      </div>
    </div>
  )}`
);

// 3. employeeModalOpen
content = content.replace(
  /\{employeeModalOpen && \(\s*<div className="fixed inset-0 z-\[999999\] bg-slate-900\/75 flex items-center justify-center p-3" onClick=\{\(\) => setEmployeeModalOpen\(false\)\}>\s*<form className="relative w-full max-w-lg max-h-\[92vh\] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick=\{e => e.stopPropagation\(\)\} onSubmit=\{([\s\S]*?)\}>\s*<div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">([\s\S]*?)<\/div>\s*<div className="custom-scrollbar overflow-y-auto flex-1 min-h-0 p-5 flex flex-col gap-4">([\s\S]*?)<\/div>\s*<div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">([\s\S]*?)<\/div>\s*<\/form>\s*<\/div>\s*\)/,
  `{employeeModalOpen && (
    <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" ${modalStyles} onClick={() => setEmployeeModalOpen(false)}>
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" ${cardStyles} onClick={e => e.stopPropagation()}>
        <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">$2</div>
        <form className="flex flex-col min-h-0 w-full" ${formStyles} onSubmit={$1}>
          <div className="custom-scrollbar p-5 flex flex-col gap-4" ${scrollStyles}>$3</div>
          <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">$4</div>
        </form>
      </div>
    </div>
  )}`
);

// 5. roleModalOpen
content = content.replace(
  /\{roleModalOpen && \(\s*<div className="fixed inset-0 z-\[999999\] bg-slate-900\/75 flex items-center justify-center p-3" onClick=\{\(\) => setRoleModalOpen\(false\)\}>\s*<form className="relative w-full max-w-sm max-h-\[92vh\] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick=\{e => e.stopPropagation\(\)\} onSubmit=\{([\s\S]*?)\}>\s*<div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">([\s\S]*?)<\/div>\s*<div className="custom-scrollbar overflow-y-auto flex-1 min-h-0 p-5 flex flex-col gap-4">([\s\S]*?)<\/div>\s*<div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">([\s\S]*?)<\/div>\s*<\/form>\s*<\/div>\s*\)/,
  `{roleModalOpen && (
    <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" ${modalStyles} onClick={() => setRoleModalOpen(false)}>
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" ${cardStyles} onClick={e => e.stopPropagation()}>
        <div className="px-5 py-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">$2</div>
        <form className="flex flex-col min-h-0 w-full" ${formStyles} onSubmit={$1}>
          <div className="custom-scrollbar p-5 flex flex-col gap-4" ${scrollStyles}>$3</div>
          <div className="px-5 py-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center shrink-0">$4</div>
        </form>
      </div>
    </div>
  )}`
);

// Also fix shiftModalOpen (which is slightly different)
content = content.replace(
  /\{shiftModalOpen && selectedCell && \(\s*<div className="fixed inset-0 z-\[999999\] bg-slate-900\/75 flex items-center justify-center p-3" onClick=\{\(\) => setShiftModalOpen\(false\)\}>\s*<div className="relative w-full max-w-sm max-h-\[92vh\] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick=\{e => e.stopPropagation\(\)\}>\s*<div className="px-4 py-3 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">([\s\S]*?)<\/div>\s*<div className="custom-scrollbar overflow-y-auto flex-1 min-h-0 p-4 flex flex-col gap-2">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*\)/,
  `{shiftModalOpen && selectedCell && (
    <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" ${modalStyles} onClick={() => setShiftModalOpen(false)}>
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" ${cardStyles} onClick={e => e.stopPropagation()}>
        <div className="px-4 py-3 bg-slate-100 border-b border-slate-200 flex justify-between items-center shrink-0">$1</div>
        <div className="custom-scrollbar p-4 flex flex-col gap-2" ${scrollStyles}>$2</div>
      </div>
    </div>
  )}`
);

fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Done");
