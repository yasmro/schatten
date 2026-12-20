import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-D0nTHpdH.js";import{n,t as r}from"./Flex-D9xMC5ub.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i=t(),a={title:`Components/lv1/Flex`,component:r,parameters:{layout:`centered`,docs:{description:{component:"Flex — a flex container whose direction, gap, alignment and wrapping are\nprops. It has no role of its own; `as` picks the element."}}},tags:[`autodocs`],argTypes:{direction:{description:`Main axis. There is no reverse value (it would split visual and DOM order).`,control:`select`,options:[`row`,`column`],table:{type:{summary:`"row" | "column"`},defaultValue:{summary:`row`}}},wrap:{description:`Let children wrap onto further lines.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},inline:{description:`Render as inline-flex instead of flex.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},gap:{description:`Space between children, as a spacing step.`,control:`select`,options:[void 0,0,1,2,3,4,6,8,12,16],table:{type:{summary:`0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16`}}},align:{description:`Cross-axis alignment (CSS align-items, not text-align).`,control:`select`,options:[void 0,`start`,`center`,`end`,`stretch`,`baseline`],table:{type:{summary:`"start" | "center" | "end" | "stretch" | "baseline"`}}},justify:{description:`Main-axis distribution (CSS justify-content).`,control:`select`,options:[void 0,`start`,`center`,`end`,`between`],table:{type:{summary:`"start" | "center" | "end" | "between"`}}},as:{description:`The element to render.`,control:`select`,options:[`div`,`span`,`section`,`article`,`aside`,`nav`,`ul`,`ol`],table:{type:{summary:`"div" | "span" | "section" | "article" | "aside" | "nav" | "ul" | "ol"`},defaultValue:{summary:`div`}}}}},o=[0,1,2,3,4,6,8,12,16],s=({children:e,tall:t=!1})=>(0,i.jsx)(`div`,{className:`flex items-center justify-center border border-border bg-surface px-3 text-xs text-foreground-muted ${t?`h-16`:`h-8`}`,children:e}),c={name:`Playground`,args:{gap:4,children:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s,{children:`One`}),(0,i.jsx)(s,{children:`Two`}),(0,i.jsx)(s,{children:`Three`})]})}},l={name:`Directions`,render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,i.jsxs)(r,{direction:`row`,gap:2,children:[(0,i.jsx)(s,{children:`row 1`}),(0,i.jsx)(s,{children:`row 2`}),(0,i.jsx)(s,{children:`row 3`})]}),(0,i.jsxs)(r,{direction:`column`,gap:2,children:[(0,i.jsx)(s,{children:`column 1`}),(0,i.jsx)(s,{children:`column 2`}),(0,i.jsx)(s,{children:`column 3`})]}),(0,i.jsxs)(r,{wrap:!0,gap:2,className:`w-56`,children:[(0,i.jsx)(s,{children:`wrap 1`}),(0,i.jsx)(s,{children:`wrap 2`}),(0,i.jsx)(s,{children:`wrap 3`}),(0,i.jsx)(s,{children:`wrap 4`}),(0,i.jsx)(s,{children:`wrap 5`})]}),(0,i.jsxs)(`div`,{children:[`Text with an`,` `,(0,i.jsxs)(r,{inline:!0,gap:1,children:[(0,i.jsx)(s,{children:`inline`}),(0,i.jsx)(s,{children:`flex`})]}),` `,`in the line.`]})]})},u={name:`Gaps`,render:()=>(0,i.jsx)(`div`,{className:`flex max-w-[calc(100vw-6rem)] flex-col gap-3 overflow-x-auto`,children:o.map(e=>(0,i.jsxs)(r,{gap:e,children:[(0,i.jsx)(s,{children:e}),(0,i.jsx)(s,{children:`a`}),(0,i.jsx)(s,{children:`b`}),(0,i.jsx)(s,{children:`c`})]},e))})},d={name:`Alignment`,render:()=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[[`start`,`center`,`end`,`stretch`,`baseline`].map(e=>(0,i.jsxs)(r,{align:e,gap:2,className:`h-20 w-72 max-w-[calc(100vw-6rem)] border border-dashed border-border-strong`,children:[(0,i.jsx)(s,{children:e}),(0,i.jsx)(s,{tall:!0,children:`tall`})]},e)),[`start`,`center`,`end`,`between`].map(e=>(0,i.jsxs)(r,{justify:e,gap:2,className:`w-72 max-w-[calc(100vw-6rem)] border border-dashed border-border-strong`,children:[(0,i.jsx)(s,{children:e}),(0,i.jsx)(s,{children:`b`})]},e))]})},f={name:`As list`,render:()=>(0,i.jsxs)(r,{as:`ul`,role:`list`,direction:`column`,gap:2,"aria-label":`Steps`,children:[(0,i.jsx)(`li`,{children:(0,i.jsx)(s,{children:`First`})}),(0,i.jsx)(`li`,{children:(0,i.jsx)(s,{children:`Second`})}),(0,i.jsx)(`li`,{children:(0,i.jsx)(s,{children:`Third`})})]})},p=[`Playground`,`Directions`,`Gaps`,`Alignment`,`AsList`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    gap: 4,
    children: (
      <>
        <Cell>One</Cell>
        <Cell>Two</Cell>
        <Cell>Three</Cell>
      </>
    ),
  },
}`,...c.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Directions',
  render: () => (
    <div className="flex flex-col gap-6">
      <Flex direction="row" gap={2}>
        <Cell>row 1</Cell>
        <Cell>row 2</Cell>
        <Cell>row 3</Cell>
      </Flex>
      <Flex direction="column" gap={2}>
        <Cell>column 1</Cell>
        <Cell>column 2</Cell>
        <Cell>column 3</Cell>
      </Flex>
      <Flex wrap gap={2} className="w-56">
        <Cell>wrap 1</Cell>
        <Cell>wrap 2</Cell>
        <Cell>wrap 3</Cell>
        <Cell>wrap 4</Cell>
        <Cell>wrap 5</Cell>
      </Flex>
      <div>
        Text with an{' '}
        <Flex inline gap={1}>
          <Cell>inline</Cell>
          <Cell>flex</Cell>
        </Flex>{' '}
        in the line.
      </div>
    </div>
  ),
}`,...l.parameters?.docs?.source},description:{story:"`row` (default) and `column`, plus `wrap` and `inline`.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Gaps',
  render: () => (
    <div className="flex max-w-[calc(100vw-6rem)] flex-col gap-3 overflow-x-auto">
      {STEPS.map((step) => (
        <Flex key={step} gap={step}>
          <Cell>{step}</Cell>
          <Cell>a</Cell>
          <Cell>b</Cell>
          <Cell>c</Cell>
        </Flex>
      ))}
    </div>
  ),
}`,...u.parameters?.docs?.source},description:{story:"Every spacing step as `gap`, in one frame. The pixel values of each step are pinned by the browser test (`*.browser.test.tsx`), not by this screenshot: a 4px drift is too small for the VRT threshold.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Alignment',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['start', 'center', 'end', 'stretch', 'baseline'] as const).map((align) => (
        <Flex
          key={align}
          align={align}
          gap={2}
          className="h-20 w-72 max-w-[calc(100vw-6rem)] border border-dashed border-border-strong"
        >
          <Cell>{align}</Cell>
          <Cell tall>tall</Cell>
        </Flex>
      ))}
      {(['start', 'center', 'end', 'between'] as const).map((justify) => (
        <Flex
          key={justify}
          justify={justify}
          gap={2}
          className="w-72 max-w-[calc(100vw-6rem)] border border-dashed border-border-strong"
        >
          <Cell>{justify}</Cell>
          <Cell>b</Cell>
        </Flex>
      ))}
    </div>
  ),
}`,...d.parameters?.docs?.source},description:{story:"`align` (cross axis) and `justify` (main axis).",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'As list',
  render: () => (
    <Flex as="ul" role="list" direction="column" gap={2} aria-label="Steps">
      <li>
        <Cell>First</Cell>
      </li>
      <li>
        <Cell>Second</Cell>
      </li>
      <li>
        <Cell>Third</Cell>
      </li>
    </Flex>
  ),
}`,...f.parameters?.docs?.source},description:{story:'`as="ul"` renders a list. The preflight sets `list-style: none`, and Safari\n(VoiceOver) then drops the list semantics, so pass `role="list"` yourself.',...f.parameters?.docs?.description}}}})))()}m();export{d as Alignment,f as AsList,l as Directions,u as Gaps,c as Playground,p as __namedExportsOrder,a as default};