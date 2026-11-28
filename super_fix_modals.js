const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// We want to replace the current modal structure with a simplified one.
// Let's use string manipulation or targeted regex to fix ALL modals that have forms.

function fixFormModal(modalName, widthClass) {
    const regex = new RegExp(
        `(\\{${modalName} && \\(\\s*<div[^>]*?onClick=\\{[^\}]*?set${modalName.charAt(0).toUpperCase() + modalName.slice(1)}\\(false\\)[^\}]*?\\}[^>]*?>)\\s*<div[^>]*?className="([^"]*?w-full ${widthClass}[^"]*?)"[^>]*?onClick=\\{\\(?e\\)? => e\\.stopPropagation\\(\\)\\}[^>]*?>\\s*(<div[^>]*?>[\\s\\S]*?<\\/div>)\\s*<form[^>]*?onSubmit=\\{([\\s\\S]*?)\\}\\s*>\\s*(<div[^>]*?className="custom-scrollbar[^>]*?>[\\s\\S]*?<\\/div>)\\s*(<div[^>]*?>[\\s\\S]*?<\\/div>)\\s*<\\/form>\\s*<\\/div>`,
        'g'
    );
    
    content = content.replace(regex, (match, p1, p2, p3, p4, p5, p6) => {
        return `${p1}
          <form className="${p2}" style={{ maxHeight: '90vh' }} onClick={e => e.stopPropagation()} onSubmit={${p4}}>
            ${p3}
            ${p5}
            ${p6}
          </form>`;
    });
}

// Manual fixes since Prettier reformatted everything.
