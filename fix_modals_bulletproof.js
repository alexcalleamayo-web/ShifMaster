const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

// We will use Babel to enforce the exact layout structure:
// <form> or <div> container:
//   className: "w-full max-w-X bg-white rounded-2xl shadow-2xl"
//   style: { display: 'flex', flexDirection: 'column', maxHeight: '85vh' }
// Header div:
//   className: "..." + " shrink-0" (ensure it has shrink-0)
// Scrollable div:
//   style: { flex: '1 1 auto', overflowY: 'auto' }
// Footer div:
//   className: "..." + " shrink-0" (ensure it has shrink-0)

const babel = require('@babel/core');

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
                
                // Set modal style to { display: 'flex', flexDirection: 'column', maxHeight: '85vh' }
                modalNode.openingElement.attributes = modalNode.openingElement.attributes.filter(a => !(a.name && a.name.name === 'style'));
                modalNode.openingElement.attributes.push(
                  t.jsxAttribute(t.jsxIdentifier('style'), t.jsxExpressionContainer(t.objectExpression([
                    t.objectProperty(t.identifier('display'), t.stringLiteral('flex')),
                    t.objectProperty(t.identifier('flexDirection'), t.stringLiteral('column')),
                    t.objectProperty(t.identifier('maxHeight'), t.stringLiteral('85vh'))
                  ])))
                );
                
                // Make sure it doesn't have "overflow-hidden" or "flex flex-col" in className (since we added it in style explicitly to be safe)
                const mClsAttr = modalNode.openingElement.attributes.find(a => a.name && a.name.name === 'className');
                if (mClsAttr) {
                  mClsAttr.value.value = mClsAttr.value.value.replace(/flex flex-col/g, '').replace(/overflow-hidden/g, '').trim();
                }

                // Now for its children (header, scroll, footer)
                let headerFound = false;
                modalNode.children.forEach(c => {
                  if (c.type === 'JSXElement' && c.openingElement.name.name === 'div') {
                    const cClsAttr = c.openingElement.attributes.find(a => a.name && a.name.name === 'className');
                    if (cClsAttr && cClsAttr.value && cClsAttr.value.value) {
                      const cls = cClsAttr.value.value;
                      if (cls.includes('custom-scrollbar')) {
                        // Scrollable area
                        // Remove inline style
                        c.openingElement.attributes = c.openingElement.attributes.filter(a => !(a.name && a.name.name === 'style'));
                        c.openingElement.attributes.push(
                          t.jsxAttribute(t.jsxIdentifier('style'), t.jsxExpressionContainer(t.objectExpression([
                            t.objectProperty(t.identifier('flex'), t.stringLiteral('1 1 auto')),
                            t.objectProperty(t.identifier('overflowY'), t.stringLiteral('auto')),
                            t.objectProperty(t.identifier('minHeight'), t.numericLiteral(0))
                          ])))
                        );
                        // Clean up className
                        cClsAttr.value.value = cls.replace(/flex-1/g, '').replace(/min-h-0/g, '').replace(/overflow-y-auto/g, '').trim();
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
  console.log("Bulletproof modals applied.");
}
