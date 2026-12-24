import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Beg3wGJz.js";import{n,t as r}from"./check-BBEaQnDh.js";import{n as i,t as a}from"./Tag-DTbbMz8Q.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=t(),s={title:`Components/lv1/Tag`,component:a,parameters:{docs:{description:{component:"Parity stories — React `<Tag>` and a hand-written vanilla `<span>` with the\nmatching `.st-tag` class chain must render pixel-identical. Backs the VRT in\n`Tag.parity.vrt.spec.ts`.\n\nThe vanilla side writes the remove button and its accessible name by hand\n(`aria-label` + `aria-labelledby`), which is what the React layer does for you."}},layout:`centered`}},c=()=>(0,o.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,o.jsx)(`path`,{d:`M20 6 9 17l-5-5`})}),l=()=>(0,o.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,o.jsx)(`path`,{d:`M18 6 6 18`}),(0,o.jsx)(`path`,{d:`m6 6 12 12`})]}),u=[`sm`,`md`,`lg`],d={name:`React vs Vanilla HTML`,render:()=>(0,o.jsxs)(`div`,{className:`grid grid-cols-2 gap-12`,children:[(0,o.jsxs)(`div`,{className:`space-y-3`,children:[(0,o.jsx)(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`React`}),u.map(e=>(0,o.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,o.jsx)(a,{size:e,children:e}),(0,o.jsx)(a,{size:e,icon:r,onRemove:()=>{},children:e}),(0,o.jsx)(a,{size:e,disabled:!0,onRemove:()=>{},children:e})]},e))]}),(0,o.jsxs)(`div`,{className:`space-y-3`,children:[(0,o.jsx)(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`Vanilla HTML`}),u.map(e=>(0,o.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,o.jsx)(`span`,{className:`st-tag st-tag--${e}`,children:(0,o.jsx)(`span`,{className:`st-tag__label`,children:e})}),(0,o.jsxs)(`span`,{className:`st-tag st-tag--${e}`,children:[(0,o.jsx)(c,{}),(0,o.jsx)(`span`,{id:`parity-ok-${e}`,className:`st-tag__label`,children:e}),(0,o.jsx)(`button`,{type:`button`,id:`parity-ok-${e}-remove`,className:`st-tag__remove`,"aria-label":`Remove`,"aria-labelledby":`parity-ok-${e}-remove parity-ok-${e}`,children:(0,o.jsx)(l,{})})]}),(0,o.jsxs)(`span`,{className:`st-tag st-tag--${e}`,"data-disabled":`true`,children:[(0,o.jsx)(`span`,{id:`parity-off-${e}`,className:`st-tag__label`,children:e}),(0,o.jsx)(`button`,{type:`button`,id:`parity-off-${e}-remove`,className:`st-tag__remove`,"aria-label":`Remove`,"aria-labelledby":`parity-off-${e}-remove parity-off-${e}`,disabled:!0,children:(0,o.jsx)(l,{})})]})]},e))]})]})},f=[`Parity`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="space-y-3">
        <p className="text-xs mb-2 text-foreground-muted">React</p>
        {SIZES.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            <Tag size={size}>{size}</Tag>
            <Tag size={size} icon={Check} onRemove={() => {}}>
              {size}
            </Tag>
            <Tag size={size} disabled onRemove={() => {}}>
              {size}
            </Tag>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <p className="text-xs mb-2 text-foreground-muted">Vanilla HTML</p>
        {SIZES.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            <span className={\`st-tag st-tag--\${size}\`}>
              <span className="st-tag__label">{size}</span>
            </span>
            <span className={\`st-tag st-tag--\${size}\`}>
              <CheckVanilla />
              <span id={\`parity-ok-\${size}\`} className="st-tag__label">
                {size}
              </span>
              <button
                type="button"
                id={\`parity-ok-\${size}-remove\`}
                className="st-tag__remove"
                aria-label="Remove"
                aria-labelledby={\`parity-ok-\${size}-remove parity-ok-\${size}\`}
              >
                <XVanilla />
              </button>
            </span>
            <span className={\`st-tag st-tag--\${size}\`} data-disabled="true">
              <span id={\`parity-off-\${size}\`} className="st-tag__label">
                {size}
              </span>
              <button
                type="button"
                id={\`parity-off-\${size}-remove\`}
                className="st-tag__remove"
                aria-label="Remove"
                aria-labelledby={\`parity-off-\${size}-remove parity-off-\${size}\`}
                disabled
              >
                <XVanilla />
              </button>
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Parity,f as __namedExportsOrder,s as default};