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
          
          // Look for the <form> tags that represent our modals
          if (opening.name.name === 'form') {
            const classNameAttr = opening.attributes.find(a => a.name && a.name.name === 'className');
            if (classNameAttr && classNameAttr.value && classNameAttr.value.value) {
              const cls = classNameAttr.value.value;
              if (cls.includes('w-full') && cls.includes('bg-white') && cls.includes('shadow-2xl')) {
                // This is a modal form.
                // We want to transform:
                // <form className="..." style="..." onClick="..." onSubmit="...">
                //   <div header/>
                //   <div scrollable/>
                //   <div footer/>
                // </form>
                // Into:
                // <div className={cls} onClick={...}>
                //   <form onSubmit={...}>
                //     <div header/>
                //     <div scrollable style={{maxHeight: 'calc(90vh - 140px)', overflowY: 'auto'}}/>
                //     <div footer/>
                //   </form>
                // </div>
                
                // Get attributes
                const onSubmitAttr = opening.attributes.find(a => a.name && a.name.name === 'onSubmit');
                const onClickAttr = opening.attributes.find(a => a.name && a.name.name === 'onClick');
                const styleAttr = opening.attributes.find(a => a.name && a.name.name === 'style');
                
                // Remove flex from form classes to prevent issues
                let newCls = cls.replace('flex flex-col overflow-hidden', 'relative');
                
                // The new outer div opening element
                const newOuterOpening = t.jsxOpeningElement(t.jsxIdentifier('div'), [
                  t.jsxAttribute(t.jsxIdentifier('className'), t.stringLiteral(newCls)),
                  ...(onClickAttr ? [onClickAttr] : [])
                ]);
                const newOuterClosing = t.jsxClosingElement(t.jsxIdentifier('div'));
                
                // The new inner form opening element
                const newInnerOpening = t.jsxOpeningElement(t.jsxIdentifier('form'), [
                  ...(onSubmitAttr ? [onSubmitAttr] : [])
                ]);
                const newInnerClosing = t.jsxClosingElement(t.jsxIdentifier('form'));
                
                // Modify the scrollable child
                const children = path.node.children.map(child => {
                  if (child.type === 'JSXElement' && child.openingElement.name.name === 'div') {
                    const childClsAttr = child.openingElement.attributes.find(a => a.name && a.name.name === 'className');
                    if (childClsAttr && childClsAttr.value && childClsAttr.value.value && childClsAttr.value.value.includes('custom-scrollbar')) {
                      // Found the scrollable area
                      // Replace its style with standard fixed max-height
                      const styleExpr = t.jsxExpressionContainer(
                        t.objectExpression([
                          t.objectProperty(t.identifier('maxHeight'), t.stringLiteral('calc(90vh - 140px)')),
                          t.objectProperty(t.identifier('overflowY'), t.stringLiteral('auto'))
                        ])
                      );
                      const newAttrs = child.openingElement.attributes.filter(a => !(a.name && a.name.name === 'style'));
                      newAttrs.push(t.jsxAttribute(t.jsxIdentifier('style'), styleExpr));
                      child.openingElement.attributes = newAttrs;
                    }
                  }
                  return child;
                });
                
                // Build the inner form
                const innerForm = t.jsxElement(newInnerOpening, newInnerClosing, children, false);
                
                // Replace the current node with the outer div containing the inner form
                path.replaceWith(t.jsxElement(newOuterOpening, newOuterClosing, [innerForm], false));
                path.skip(); // Prevent infinite recursion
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
  console.log("Transformed JSX successfully.");
} else {
  console.log("No babel script found.");
}
