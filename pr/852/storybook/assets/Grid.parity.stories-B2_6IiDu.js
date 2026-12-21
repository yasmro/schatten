import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-D6EHBFbP.js";import{n,t as r}from"./Grid-BaTlG369.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a={title:`Components/lv1/Grid`,component:r,parameters:{layout:`padded`,docs:{description:{component:"Parity stories — React `<Grid>` and hand-written vanilla `<div>`s carrying\nthe matching `.st-grid` class chain must render pixel-identical. Backs the\nVRT in `Grid.parity.vrt.spec.ts`.\n\nThe React `<Grid>` import pulls in `Grid.css` as a side effect, so the\n`.st-grid` rules are loaded for the vanilla half too. Grid has no ARIA\nof its own, so there is nothing to wire by hand on the vanilla side."}}}},o=`flex h-8 items-center justify-center border border-border bg-surface px-3 text-xs text-foreground-muted`,s={name:`React vs Vanilla HTML`,render:()=>(0,i.jsxs)(`div`,{className:`grid max-w-5xl grid-cols-2 gap-12`,children:[(0,i.jsxs)(`div`,{className:`space-y-6`,children:[(0,i.jsx)(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`React`}),(0,i.jsxs)(r,{columns:3,gap:2,className:`w-72`,children:[(0,i.jsx)(`div`,{className:o,children:`1`}),(0,i.jsx)(`div`,{className:o,children:`2`}),(0,i.jsx)(`div`,{className:o,children:`3`}),(0,i.jsx)(`div`,{className:o,children:`4`})]}),(0,i.jsxs)(r,{columns:2,gap:4,align:`center`,className:`w-72`,children:[(0,i.jsx)(`div`,{className:`${o} h-16`,children:`a`}),(0,i.jsx)(`div`,{className:o,children:`b`})]}),(0,i.jsxs)(r,{autoFit:`sm`,gap:2,className:`w-[30rem]`,children:[(0,i.jsx)(`div`,{className:o,children:`f1`}),(0,i.jsx)(`div`,{className:o,children:`f2`}),(0,i.jsx)(`div`,{className:o,children:`f3`})]})]}),(0,i.jsxs)(`div`,{className:`space-y-6`,children:[(0,i.jsx)(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Vanilla HTML`}),(0,i.jsxs)(`div`,{className:`st-grid st-grid--cols-3 st-grid--gap-2 w-72`,children:[(0,i.jsx)(`div`,{className:o,children:`1`}),(0,i.jsx)(`div`,{className:o,children:`2`}),(0,i.jsx)(`div`,{className:o,children:`3`}),(0,i.jsx)(`div`,{className:o,children:`4`})]}),(0,i.jsxs)(`div`,{className:`st-grid st-grid--cols-2 st-grid--gap-4 st-grid--align-center w-72`,children:[(0,i.jsx)(`div`,{className:`${o} h-16`,children:`a`}),(0,i.jsx)(`div`,{className:o,children:`b`})]}),(0,i.jsxs)(`div`,{className:`st-grid st-grid--fit-sm st-grid--gap-2 w-[30rem]`,children:[(0,i.jsx)(`div`,{className:o,children:`f1`}),(0,i.jsx)(`div`,{className:o,children:`f2`}),(0,i.jsx)(`div`,{className:o,children:`f3`})]})]})]})},c=[`Parity`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid max-w-5xl grid-cols-2 gap-12">
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Grid columns={3} gap={2} className="w-72">
          <div className={CELL}>1</div>
          <div className={CELL}>2</div>
          <div className={CELL}>3</div>
          <div className={CELL}>4</div>
        </Grid>
        <Grid columns={2} gap={4} align="center" className="w-72">
          <div className={\`\${CELL} h-16\`}>a</div>
          <div className={CELL}>b</div>
        </Grid>
        <Grid autoFit="sm" gap={2} className="w-[30rem]">
          <div className={CELL}>f1</div>
          <div className={CELL}>f2</div>
          <div className={CELL}>f3</div>
        </Grid>
      </div>
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="st-grid st-grid--cols-3 st-grid--gap-2 w-72">
          <div className={CELL}>1</div>
          <div className={CELL}>2</div>
          <div className={CELL}>3</div>
          <div className={CELL}>4</div>
        </div>
        <div className="st-grid st-grid--cols-2 st-grid--gap-4 st-grid--align-center w-72">
          <div className={\`\${CELL} h-16\`}>a</div>
          <div className={CELL}>b</div>
        </div>
        <div className="st-grid st-grid--fit-sm st-grid--gap-2 w-[30rem]">
          <div className={CELL}>f1</div>
          <div className={CELL}>f2</div>
          <div className={CELL}>f3</div>
        </div>
      </div>
    </div>
  ),
}`,...s.parameters?.docs?.source}}}})))()}l();export{s as Parity,c as __namedExportsOrder,a as default};