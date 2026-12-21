import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-zZ1oSzG_.js";import{n,t as r}from"./Box-Be283m39.js";var i,a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i=t(),a={title:`Components/lv1/Box`,component:r,parameters:{layout:`centered`,docs:{description:{component:"Box — a container that sets padding from the spacing scale (`--spacing-*`).\nIt has no role of its own; `as` picks the element."}}},tags:[`autodocs`],argTypes:{padding:{description:`Padding on all four sides, as a spacing step.`,control:`select`,options:[void 0,0,1,2,3,4,6,8,12,16],table:{type:{summary:`0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16`}}},paddingX:{description:`Left and right padding, as a spacing step.`,control:`select`,options:[void 0,0,1,2,3,4,6,8,12,16],table:{type:{summary:`0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16`}}},paddingY:{description:`Top and bottom padding, as a spacing step.`,control:`select`,options:[void 0,0,1,2,3,4,6,8,12,16],table:{type:{summary:`0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16`}}},as:{description:`The element to render.`,control:`select`,options:[`div`,`span`,`section`,`article`,`aside`,`nav`,`ul`,`ol`],table:{type:{summary:`"div" | "span" | "section" | "article" | "aside" | "nav" | "ul" | "ol"`},defaultValue:{summary:`div`}}},children:{description:`Content inside the box.`,control:`text`,table:{type:{summary:`ReactNode`}}}}},o=[0,1,2,3,4,6,8,12,16],s=({children:e})=>(0,i.jsx)(`div`,{className:`border border-dashed border-border-strong bg-surface-hover`,children:e}),c=({children:e})=>(0,i.jsx)(`div`,{className:`border border-border bg-surface px-1 text-xs text-foreground-muted`,children:e}),l={name:`Playground`,args:{padding:4,children:`Box`}},u={name:`Padding`,render:()=>(0,i.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:o.map(e=>(0,i.jsx)(s,{children:(0,i.jsx)(r,{padding:e,children:(0,i.jsx)(c,{children:e})})},e))})},d={name:`Padding X / Y`,render:()=>(0,i.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[o.map(e=>(0,i.jsx)(s,{children:(0,i.jsx)(r,{paddingX:e,paddingY:2,children:(0,i.jsxs)(c,{children:[`x`,e]})})},e)),o.map(e=>(0,i.jsx)(s,{children:(0,i.jsx)(r,{paddingX:2,paddingY:e,children:(0,i.jsxs)(c,{children:[`y`,e]})})},e)),(0,i.jsx)(s,{children:(0,i.jsx)(r,{padding:8,paddingX:1,children:(0,i.jsx)(c,{children:`p8 + x1`})})})]})},f=[`Playground`,`Padding`,`PaddingXY`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    padding: 4,
    children: 'Box',
  },
}`,...l.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Padding',
  render: () => (
    <div className="flex flex-wrap items-start gap-4">
      {STEPS.map((step) => (
        <Frame key={step}>
          <Box padding={step}>
            <Inner>{step}</Inner>
          </Box>
        </Frame>
      ))}
    </div>
  ),
}`,...u.parameters?.docs?.source},description:{story:`Every spacing step on all four sides. The dashed frame is the Box; the solid cell is its content. The pixel value of each step is pinned by the browser test, not by this screenshot.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Padding X / Y',
  render: () => (
    <div className="flex flex-wrap items-start gap-4">
      {STEPS.map((step) => (
        <Frame key={step}>
          <Box paddingX={step} paddingY={2}>
            <Inner>x{step}</Inner>
          </Box>
        </Frame>
      ))}
      {STEPS.map((step) => (
        <Frame key={step}>
          <Box paddingX={2} paddingY={step}>
            <Inner>y{step}</Inner>
          </Box>
        </Frame>
      ))}
      <Frame>
        <Box padding={8} paddingX={1}>
          <Inner>p8 + x1</Inner>
        </Box>
      </Frame>
    </div>
  ),
}`,...d.parameters?.docs?.source},description:{story:"`paddingX` and `paddingY` set one axis; they win over `padding` on their own axis.",...d.parameters?.docs?.description}}}})))()}p();export{u as Padding,d as PaddingXY,l as Playground,f as __namedExportsOrder,a as default};