const fs = require('fs');
const babel = require('@babel/core');

const content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');
const scriptMatch = content.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);

if (scriptMatch) {
  const code = scriptMatch[1];
  
  // We'll write a simple visitor to modify JSX
  const plugin = function(babel) {
    const { types: t } = babel;
    return {
      visitor: {
        JSXElement(path) {
          const opening = path.node.openingElement;
          // Find the modal wrapper: w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden
          const classNameAttr = opening.attributes.find(a => a.name && a.name.name === 'className');
          if (classNameAttr && classNameAttr.value && classNameAttr.value.value) {
            const cls = classNameAttr.value.value;
            if (cls.includes('bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden')) {
              // Now we check if the outer is a div and it has a form child
              if (opening.name.name === 'div') {
                const formChild = path.node.children.find(c => c.type === 'JSXElement' && c.openingElement.name.name === 'form');
                if (formChild) {
                  // We found the nested form pattern. Let's convert this div to a form!
                  opening.name.name = 'form';
                  if (path.node.closingElement) path.node.closingElement.name.name = 'form';
                  
                  // Transfer the onSubmit from the formChild to this wrapper
                  const onSubmitAttr = formChild.openingElement.attributes.find(a => a.name && a.name.name === 'onSubmit');
                  if (onSubmitAttr) opening.attributes.push(onSubmitAttr);
                  
                  // Now extract the children of the formChild and replace the formChild with its children
                  const newChildren = [];
                  for (const child of path.node.children) {
                    if (child === formChild) {
                      newChildren.push(...formChild.children);
                    } else {
                      newChildren.push(child);
                    }
                  }
                  path.node.children = newChildren;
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
  console.log("Transformed JSX successfully.");
} else {
  console.log("No babel script found.");
}
