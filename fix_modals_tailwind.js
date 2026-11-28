const fs = require('fs');
const babel = require('@babel/core');

const content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');
const scriptMatch = content.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);

if (scriptMatch) {
  const code = scriptMatch[1];
  
  const plugin = function(babel) {
    const { types: t } = babel;
    return {
      visitor: {
        JSXElement(path) {
          const opening = path.node.openingElement;
          
          if (opening.name.name === 'div') {
            const clsAttr = opening.attributes.find(a => a.name && a.name.name === 'className');
            if (clsAttr && clsAttr.value && clsAttr.value.value && clsAttr.value.value.includes('fixed inset-0 z-[999999] bg-slate-900/75')) {
              
              // Find the modal window
              const modalChildIndex = path.node.children.findIndex(c => 
                c.type === 'JSXElement' && 
                c.openingElement.attributes.some(a => a.name && a.name.name === 'className' && a.value && a.value.value && a.value.value.includes('bg-white'))
              );
              
              if (modalChildIndex !== -1) {
                const modalNode = path.node.children[modalChildIndex];
                
                // Clear inline style completely
                modalNode.openingElement.attributes = modalNode.openingElement.attributes.filter(a => !(a.name && a.name.name === 'style'));
                
                // Add tailwind classes: flex flex-col max-h-[85vh] overflow-hidden
                const mClsAttr = modalNode.openingElement.attributes.find(a => a.name && a.name.name === 'className');
                if (mClsAttr) {
                  let cls = mClsAttr.value.value;
                  // strip old
                  cls = cls.replace(/flex flex-col/g, '').replace(/overflow-hidden/g, '').replace(/max-h-\[.*?\]/g, '').trim();
                  // add new
                  mClsAttr.value.value = cls + ' flex flex-col overflow-hidden max-h-[90vh]';
                }

                // Now for its children (header, scroll, footer)
                modalNode.children.forEach(c => {
                  if (c.type === 'JSXElement' && c.openingElement.name.name === 'div') {
                    const cClsAttr = c.openingElement.attributes.find(a => a.name && a.name.name === 'className');
                    if (cClsAttr && cClsAttr.value && cClsAttr.value.value) {
                      const cls = cClsAttr.value.value;
                      if (cls.includes('custom-scrollbar')) {
                        // Scrollable area
                        c.openingElement.attributes = c.openingElement.attributes.filter(a => !(a.name && a.name.name === 'style'));
                        
                        let newCls = cls.replace(/flex-1/g, '').replace(/overflow-y-auto/g, '').trim();
                        cClsAttr.value.value = newCls + ' flex-1 overflow-y-auto';
                      } else {
                        // Header or footer
                        if (!cls.includes('shrink-0')) {
                          cClsAttr.value.value = cls + ' shrink-0';
                        }
                      }
                    }
                  }
                });
              }
            }
          }
        }
      }
    };
  };

  const output = babel.transformSync(code, {
    plugins: ['@babel/plugin-syntax-jsx', plugin],
    presets: [],
    ast: false,
    code: true
  });
  
  const newContent = content.replace(scriptMatch[0], `<script type="text/babel">\n${output.code}\n</script>`);
  fs.writeFileSync('./app/src/main/assets/index.html', newContent);
  console.log("Tailwind modals applied.");
}
