import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as r}from"./iframe-BQh3MoqW.js";import{n as e,t}from"./Grid-Bj1us5uu.js";var i,a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=n((()=>{e(),i=r(),a={title:`Components/lv1/Grid`,component:t,parameters:{docs:{description:{component:"Grid — a grid container whose columns, gap and alignment are props. It has\nno role of its own; `as` picks the element."}},layout:`centered`},tags:[`autodocs`],argTypes:{columns:{description:`A fixed number of equal columns. Ignored when autoFit is set.`,control:`select`,options:[void 0,1,2,3,4,6,12],table:{type:{summary:`1 | 2 | 3 | 4 | 6 | 12`}}},autoFit:{description:`As many columns as fit, each at least this wide (sm 12rem, md 16rem, lg 20rem, xl 28rem). Wins over columns. With few items the columns grow to fill the row; for one fixed column width, auto-fill would fit, which this component does not offer.`,control:`select`,options:[void 0,`sm`,`md`,`lg`,`xl`],table:{type:{summary:`"sm" | "md" | "lg" | "xl"`}}},gap:{description:`Space between rows and columns, as a spacing step.`,control:`select`,options:[void 0,0,1,2,3,4,6,8,12,16],table:{type:{summary:`0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16`}}},align:{description:`Alignment of items within their cell (CSS align-items, not text-align).`,control:`select`,options:[void 0,`start`,`center`,`end`,`stretch`],table:{type:{summary:`"start" | "center" | "end" | "stretch"`}}},as:{description:`The element to render.`,control:`select`,options:[`div`,`span`,`section`,`article`,`aside`,`nav`,`ul`,`ol`],table:{type:{summary:`"div" | "span" | "section" | "article" | "aside" | "nav" | "ul" | "ol"`},defaultValue:{summary:`div`}}}}},o=[0,1,2,3,4,6,8,12,16],s=({children:n,tall:r=!1})=>i.jsx(`div`,{className:`flex items-center justify-center border border-border bg-surface px-3 text-xs text-foreground-muted ${r?`h-16`:`h-8`}`,children:n}),c=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`],l=n=>c.slice(0,n).map(n=>i.jsx(s,{children:n},n)),u={name:`Playground`,args:{columns:3,gap:4,className:`w-96 max-w-[calc(100vw-6rem)]`,children:l(6)}},d={name:`Columns`,render:()=>i.jsx(`div`,{className:`flex w-96 max-w-[calc(100vw-6rem)] flex-col gap-4`,children:[1,2,3,4,6,12].map(n=>i.jsx(t,{columns:n,gap:1,children:l(12)},n))})},f={name:`Auto fit`,render:()=>i.jsx(`div`,{className:`flex flex-col gap-4`,children:[`sm`,`md`,`lg`,`xl`].map(n=>i.jsxs(`div`,{className:`flex flex-col gap-2`,children:[i.jsx(t,{autoFit:n,gap:2,className:`w-[44rem] max-w-[calc(100vw-6rem)]`,children:l(5)}),i.jsx(t,{autoFit:n,gap:2,className:`w-[22rem] max-w-[calc(100vw-6rem)]`,children:l(5)})]},n))})},p={name:`Gaps`,render:()=>i.jsx(`div`,{className:`flex flex-col gap-3`,children:o.map(n=>i.jsx(t,{columns:4,gap:n,className:`w-80 max-w-[calc(100vw-6rem)]`,children:l(4)},n))})},m={name:`Alignment`,render:()=>i.jsx(`div`,{className:`flex flex-col gap-3`,children:[`start`,`center`,`end`,`stretch`].map(n=>i.jsxs(t,{columns:3,align:n,gap:2,className:`w-80 max-w-[calc(100vw-6rem)]`,children:[i.jsx(s,{children:n}),i.jsx(s,{tall:!0,children:`tall`}),i.jsx(s,{children:`c`})]},n))})},h=[`Playground`,`Columns`,`AutoFit`,`Gaps`,`Alignment`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    columns: 3,
    gap: 4,
    className: 'w-96 max-w-[calc(100vw-6rem)]',
    children: cells(6),
  },
}`,...u.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Columns',
  render: () => (
    <div className="flex w-96 max-w-[calc(100vw-6rem)] flex-col gap-4">
      {([1, 2, 3, 4, 6, 12] as const).map((columns) => (
        <Grid key={columns} columns={columns} gap={1}>
          {cells(12)}
        </Grid>
      ))}
    </div>
  ),
}`,...d.parameters?.docs?.source},description:{story:`Each column count, 12 cells each.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Auto fit',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <Grid autoFit={size} gap={2} className="w-[44rem] max-w-[calc(100vw-6rem)]">
            {cells(5)}
          </Grid>
          <Grid autoFit={size} gap={2} className="w-[22rem] max-w-[calc(100vw-6rem)]">
            {cells(5)}
          </Grid>
        </div>
      ))}
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:"`autoFit` reflows without a breakpoint: the same grid in a narrow and a wide\ncontainer, at each minimum width.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Gaps',
  render: () => (
    <div className="flex flex-col gap-3">
      {STEPS.map((step) => (
        <Grid key={step} columns={4} gap={step} className="w-80 max-w-[calc(100vw-6rem)]">
          {cells(4)}
        </Grid>
      ))}
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:"Every spacing step as `gap`, in one frame. The pixel values of each step are pinned by the browser test (`*.browser.test.tsx`), not by this screenshot: a 4px drift is too small for the VRT threshold.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Alignment',
  render: () => (
    <div className="flex flex-col gap-3">
      {(['start', 'center', 'end', 'stretch'] as const).map((align) => (
        <Grid
          key={align}
          columns={3}
          align={align}
          gap={2}
          className="w-80 max-w-[calc(100vw-6rem)]"
        >
          <Cell>{align}</Cell>
          <Cell tall>tall</Cell>
          <Cell>c</Cell>
        </Grid>
      ))}
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:"`align` places each item within its cell on the cross axis.",...m.parameters?.docs?.description}}}})))()}g();export{m as Alignment,f as AutoFit,d as Columns,p as Gaps,u as Playground,h as __namedExportsOrder,a as default};