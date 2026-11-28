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
          
          // Pattern: We are looking for the modal overlay div
          // <div className="fixed inset-0 z-[999999] bg-slate-900/75 flex items-center justify-center p-3" ...>
          if (opening.name.name === 'div') {
            const clsAttr = opening.attributes.find(a => a.name && a.name.name === 'className');
            if (clsAttr && clsAttr.value && clsAttr.value.value && clsAttr.value.value.includes('fixed inset-0 z-[999999] bg-slate-900/75')) {
              
              // It's a modal wrapper!
              // Look for its child, which is either a <div> or a <form> with 'bg-white rounded-2xl shadow-2xl'
              const modalChildIndex = path.node.children.findIndex(c => 
                c.type === 'JSXElement' && 
                c.openingElement.attributes.some(a => a.name && a.name.name === 'className' && a.value && a.value.value && a.value.value.includes('bg-white'))
              );
              
              if (modalChildIndex !== -1) {
                const modalChild = path.node.children[modalChildIndex];
                
                let isFormModal = false;
                let actualFormNode = null;
                
                // If it's a div, check if it has a <form> inside it
                if (modalChild.openingElement.name.name === 'div') {
                  const formInside = modalChild.children.find(c => c.type === 'JSXElement' && c.openingElement.name.name === 'form');
                  if (formInside) {
                    isFormModal = true;
                    actualFormNode = formInside;
                  }
                } else if (modalChild.openingElement.name.name === 'form') {
                  isFormModal = true;
                  actualFormNode = modalChild;
                }
                
                if (isFormModal && actualFormNode) {
                   // Flatten the form:
                   // The modalChild becomes a <form>
                   // Classes: "w-full ... bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                   // Style: { maxHeight: '90%' }
                   
                   let maxWidth = 'max-w-lg'; // default
                   const childClsAttr = modalChild.openingElement.attributes.find(a => a.name && a.name.name === 'className');
                   if (childClsAttr && childClsAttr.value && childClsAttr.value.value) {
                     if (childClsAttr.value.value.includes('max-w-md')) maxWidth = 'max-w-md';
                     if (childClsAttr.value.value.includes('max-w-sm')) maxWidth = 'max-w-sm';
                     if (childClsAttr.value.value.includes('max-w-lg')) maxWidth = 'max-w-lg';
                   }
                   
                   const formOnSubmit = actualFormNode.openingElement.attributes.find(a => a.name && a.name.name === 'onSubmit');
                   const modalOnClick = modalChild.openingElement.attributes.find(a => a.name && a.name.name === 'onClick');
                   
                   const newOpening = t.jsxOpeningElement(t.jsxIdentifier('form'), [
                     t.jsxAttribute(t.jsxIdentifier('className'), t.stringLiteral(`w-full ${maxWidth} bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden`)),
                     t.jsxAttribute(t.jsxIdentifier('style'), t.jsxExpressionContainer(t.objectExpression([
                       t.objectProperty(t.identifier('maxHeight'), t.stringLiteral('90%'))
                     ]))),
                     ...(modalOnClick ? [modalOnClick] : []),
                     ...(formOnSubmit ? [formOnSubmit] : [])
                   ]);
                   
                   // Find the scrollable div inside actualFormNode
                   const newChildren = actualFormNode.children.map(c => {
                     if (c.type === 'JSXElement' && c.openingElement.name.name === 'div') {
                       const cCls = c.openingElement.attributes.find(a => a.name && a.name.name === 'className');
                       if (cCls && cCls.value && cCls.value.value && cCls.value.value.includes('custom-scrollbar')) {
                         // Overwrite its attributes to be a clean flex-1 scrolling container
                         c.openingElement.attributes = [
                           t.jsxAttribute(t.jsxIdentifier('className'), t.stringLiteral('custom-scrollbar p-5 flex flex-col gap-4 overflow-y-auto'))
                         ];
                       }
                     }
                     return c;
                   });
                   
                   const newForm = t.jsxElement(newOpening, t.jsxClosingElement(t.jsxIdentifier('form')), newChildren, false);
                   path.node.children[modalChildIndex] = newForm;
                } else {
                   // Non-form modal (shiftModalOpen)
                   let maxWidth = 'max-w-sm';
                   
                   const newOpening = t.jsxOpeningElement(t.jsxIdentifier('div'), [
                     t.jsxAttribute(t.jsxIdentifier('className'), t.stringLiteral(`w-full ${maxWidth} bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden`)),
                     t.jsxAttribute(t.jsxIdentifier('style'), t.jsxExpressionContainer(t.objectExpression([
                       t.objectProperty(t.identifier('maxHeight'), t.stringLiteral('90%'))
                     ]))),
                     t.jsxAttribute(t.jsxIdentifier('onClick'), t.jsxExpressionContainer(t.arrowFunctionExpression(
                       [t.identifier('e')],
                       t.callExpression(t.memberExpression(t.identifier('e'), t.identifier('stopPropagation')), [])
                     )))
                   ]);
                   
                   const newChildren = modalChild.children.map(c => {
                     if (c.type === 'JSXElement' && c.openingElement.name.name === 'div') {
                       const cCls = c.openingElement.attributes.find(a => a.name && a.name.name === 'className');
                       if (cCls && cCls.value && cCls.value.value && cCls.value.value.includes('custom-scrollbar')) {
                         c.openingElement.attributes = [
                           t.jsxAttribute(t.jsxIdentifier('className'), t.stringLiteral('custom-scrollbar p-4 flex flex-col gap-2 overflow-y-auto'))
                         ];
                       }
                     }
                     return c;
                   });
                   
                   const newDiv = t.jsxElement(newOpening, t.jsxClosingElement(t.jsxIdentifier('div')), newChildren, false);
                   path.node.children[modalChildIndex] = newDiv;
                }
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
  console.log("Transformed modals to pure flexbox.");
}
