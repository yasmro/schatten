import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CZSOuu3F.js";import{n,t as r}from"./Box-DakNFeAc.js";var i,a,o,s;function c(){return(c=e((()=>{n(),i=t(),a={title:`Components/lv1/Box`,component:r,parameters:{layout:`padded`,docs:{description:{component:"Parity stories — React `<Box>` and hand-written vanilla `<div>`s carrying\nthe matching `.st-box` class chain must render pixel-identical. Backs the\nVRT in `Box.parity.vrt.spec.ts`.\n\nThe React `<Box>` import pulls in `Box.css` as a side effect, so the\n`.st-box` rules are loaded for the vanilla half too. Box has no ARIA\nof its own, so there is nothing to wire by hand on the vanilla side."}}}},o={name:`React vs Vanilla HTML`,render:()=>(0,i.jsxs)(`div`,{className:`grid max-w-5xl grid-cols-2 gap-12`,children:[(0,i.jsxs)(`div`,{className:`space-y-6`,children:[(0,i.jsx)(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`React`}),(0,i.jsx)(r,{padding:4,className:`border border-border text-xs text-foreground-muted`,children:`p4`}),(0,i.jsx)(r,{paddingX:8,paddingY:2,className:`border border-border text-xs text-foreground-muted`,children:`x8 y2`}),(0,i.jsx)(r,{padding:6,paddingX:1,className:`border border-border text-xs text-foreground-muted`,children:`p6 x1`}),(0,i.jsx)(r,{padding:0,className:`border border-border text-xs text-foreground-muted`,children:`p0`})]}),(0,i.jsxs)(`div`,{className:`space-y-6`,children:[(0,i.jsx)(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Vanilla HTML`}),(0,i.jsx)(`div`,{className:`st-box st-box--p-4 border border-border text-xs text-foreground-muted`,children:`p4`}),(0,i.jsx)(`div`,{className:`st-box st-box--px-8 st-box--py-2 border border-border text-xs text-foreground-muted`,children:`x8 y2`}),(0,i.jsx)(`div`,{className:`st-box st-box--p-6 st-box--px-1 border border-border text-xs text-foreground-muted`,children:`p6 x1`}),(0,i.jsx)(`div`,{className:`st-box st-box--p-0 border border-border text-xs text-foreground-muted`,children:`p0`})]})]})},s=[`Parity`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid max-w-5xl grid-cols-2 gap-12">
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Box padding={4} className="border border-border text-xs text-foreground-muted">
          p4
        </Box>
        <Box
          paddingX={8}
          paddingY={2}
          className="border border-border text-xs text-foreground-muted"
        >
          x8 y2
        </Box>
        <Box
          padding={6}
          paddingX={1}
          className="border border-border text-xs text-foreground-muted"
        >
          p6 x1
        </Box>
        <Box padding={0} className="border border-border text-xs text-foreground-muted">
          p0
        </Box>
      </div>
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="st-box st-box--p-4 border border-border text-xs text-foreground-muted">
          p4
        </div>
        <div className="st-box st-box--px-8 st-box--py-2 border border-border text-xs text-foreground-muted">
          x8 y2
        </div>
        <div className="st-box st-box--p-6 st-box--px-1 border border-border text-xs text-foreground-muted">
          p6 x1
        </div>
        <div className="st-box st-box--p-0 border border-border text-xs text-foreground-muted">
          p0
        </div>
      </div>
    </div>
  ),
}`,...o.parameters?.docs?.source}}}})))()}c();export{o as Parity,s as __namedExportsOrder,a as default};