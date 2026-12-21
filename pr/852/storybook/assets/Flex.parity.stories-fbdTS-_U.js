import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CjkX46V4.js";import{n,t as r}from"./Flex-CRZLYAcV.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a={title:`Components/lv1/Flex`,component:r,parameters:{layout:`padded`,docs:{description:{component:"Parity stories — React `<Flex>` and hand-written vanilla `<div>`s carrying\nthe matching `.st-flex` class chain must render pixel-identical. Backs the\nVRT in `Flex.parity.vrt.spec.ts`.\n\nThe React `<Flex>` import pulls in `Flex.css` as a side effect, so the\n`.st-flex` rules are loaded for the vanilla half too. Flex has no ARIA\nof its own, so there is nothing to wire by hand on the vanilla side."}}}},o=`flex h-8 items-center justify-center border border-border bg-surface px-3 text-xs text-foreground-muted`,s={name:`React vs Vanilla HTML`,render:()=>(0,i.jsxs)(`div`,{className:`grid max-w-5xl grid-cols-2 gap-12`,children:[(0,i.jsxs)(`div`,{className:`space-y-6`,children:[(0,i.jsx)(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`React`}),(0,i.jsxs)(r,{gap:4,align:`center`,justify:`between`,className:`w-72`,children:[(0,i.jsx)(`div`,{className:o,children:`1`}),(0,i.jsx)(`div`,{className:`${o} h-16`,children:`2`}),(0,i.jsx)(`div`,{className:o,children:`3`})]}),(0,i.jsxs)(r,{direction:`column`,gap:2,align:`start`,children:[(0,i.jsx)(`div`,{className:o,children:`a`}),(0,i.jsx)(`div`,{className:o,children:`b`})]}),(0,i.jsxs)(r,{wrap:!0,gap:1,className:`w-40`,children:[(0,i.jsx)(`div`,{className:o,children:`w1`}),(0,i.jsx)(`div`,{className:o,children:`w2`}),(0,i.jsx)(`div`,{className:o,children:`w3`}),(0,i.jsx)(`div`,{className:o,children:`w4`})]}),(0,i.jsxs)(`div`,{children:[`x`,` `,(0,i.jsxs)(r,{inline:!0,gap:2,align:`baseline`,children:[(0,i.jsx)(`div`,{className:o,children:`i1`}),(0,i.jsx)(`div`,{className:o,children:`i2`})]}),` `,`y`]})]}),(0,i.jsxs)(`div`,{className:`space-y-6`,children:[(0,i.jsx)(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Vanilla HTML`}),(0,i.jsxs)(`div`,{className:`st-flex st-flex--row st-flex--gap-4 st-flex--align-center st-flex--justify-between w-72`,children:[(0,i.jsx)(`div`,{className:o,children:`1`}),(0,i.jsx)(`div`,{className:`${o} h-16`,children:`2`}),(0,i.jsx)(`div`,{className:o,children:`3`})]}),(0,i.jsxs)(`div`,{className:`st-flex st-flex--column st-flex--gap-2 st-flex--align-start`,children:[(0,i.jsx)(`div`,{className:o,children:`a`}),(0,i.jsx)(`div`,{className:o,children:`b`})]}),(0,i.jsxs)(`div`,{className:`st-flex st-flex--row st-flex--wrap st-flex--gap-1 w-40`,children:[(0,i.jsx)(`div`,{className:o,children:`w1`}),(0,i.jsx)(`div`,{className:o,children:`w2`}),(0,i.jsx)(`div`,{className:o,children:`w3`}),(0,i.jsx)(`div`,{className:o,children:`w4`})]}),(0,i.jsxs)(`div`,{children:[`x`,` `,(0,i.jsxs)(`div`,{className:`st-flex st-flex--row st-flex--inline st-flex--gap-2 st-flex--align-baseline`,children:[(0,i.jsx)(`div`,{className:o,children:`i1`}),(0,i.jsx)(`div`,{className:o,children:`i2`})]}),` `,`y`]})]})]})},c=[`Parity`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid max-w-5xl grid-cols-2 gap-12">
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Flex gap={4} align="center" justify="between" className="w-72">
          <div className={CELL}>1</div>
          <div className={\`\${CELL} h-16\`}>2</div>
          <div className={CELL}>3</div>
        </Flex>
        <Flex direction="column" gap={2} align="start">
          <div className={CELL}>a</div>
          <div className={CELL}>b</div>
        </Flex>
        <Flex wrap gap={1} className="w-40">
          <div className={CELL}>w1</div>
          <div className={CELL}>w2</div>
          <div className={CELL}>w3</div>
          <div className={CELL}>w4</div>
        </Flex>
        <div>
          x{' '}
          <Flex inline gap={2} align="baseline">
            <div className={CELL}>i1</div>
            <div className={CELL}>i2</div>
          </Flex>{' '}
          y
        </div>
      </div>
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="st-flex st-flex--row st-flex--gap-4 st-flex--align-center st-flex--justify-between w-72">
          <div className={CELL}>1</div>
          <div className={\`\${CELL} h-16\`}>2</div>
          <div className={CELL}>3</div>
        </div>
        <div className="st-flex st-flex--column st-flex--gap-2 st-flex--align-start">
          <div className={CELL}>a</div>
          <div className={CELL}>b</div>
        </div>
        <div className="st-flex st-flex--row st-flex--wrap st-flex--gap-1 w-40">
          <div className={CELL}>w1</div>
          <div className={CELL}>w2</div>
          <div className={CELL}>w3</div>
          <div className={CELL}>w4</div>
        </div>
        <div>
          x{' '}
          <div className="st-flex st-flex--row st-flex--inline st-flex--gap-2 st-flex--align-baseline">
            <div className={CELL}>i1</div>
            <div className={CELL}>i2</div>
          </div>{' '}
          y
        </div>
      </div>
    </div>
  ),
}`,...s.parameters?.docs?.source}}}})))()}l();export{s as Parity,c as __namedExportsOrder,a as default};