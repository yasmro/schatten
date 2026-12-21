import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CjkX46V4.js";import{n,t as r}from"./Text-l_y2d5Nt.js";import{n as i,t as a}from"./Progress-CpmL-q5X.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=t(),s={title:`Components/lv1/Progress`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{value:{description:"Current value from 0 to `max`. Omit it (or pass `null`) for an indeterminate bar. A value outside the range is clamped.",control:{type:`number`},table:{type:{summary:`number | null`}}},max:{description:`Maximum value. Must be greater than 0.`,control:{type:`number`},table:{type:{summary:`number`},defaultValue:{summary:`100`}}},size:{description:"Thickness of the bar: `sm` 4px, `md` 8px, `lg` 12px.",control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}}}},c={name:`Playground`,args:{"aria-label":`Upload`,value:60,max:100,size:`md`},render:e=>(0,o.jsx)(`div`,{className:`w-[320px]`,children:(0,o.jsx)(a,{...e})})},l={name:`Values`,render:()=>(0,o.jsx)(`div`,{className:`flex w-[320px] flex-col gap-4`,children:[0,25,50,75,100].map(e=>(0,o.jsx)(a,{"aria-label":`${e}%`,value:e},e))})},u={name:`Sizes`,render:()=>(0,o.jsxs)(`div`,{className:`flex w-[320px] flex-col gap-4`,children:[(0,o.jsx)(a,{"aria-label":`Small`,size:`sm`,value:60}),(0,o.jsx)(a,{"aria-label":`Medium`,size:`md`,value:60}),(0,o.jsx)(a,{"aria-label":`Large`,size:`lg`,value:60})]})},d={name:`Indeterminate`,render:()=>(0,o.jsxs)(`div`,{className:`flex w-[320px] flex-col gap-4`,children:[(0,o.jsx)(a,{"aria-label":`Loading, small`,size:`sm`}),(0,o.jsx)(a,{"aria-label":`Loading, medium`,size:`md`}),(0,o.jsx)(a,{"aria-label":`Loading, large`,size:`lg`})]})},f={name:`With label`,render:()=>(0,o.jsxs)(`div`,{className:`flex w-[320px] flex-col gap-6`,children:[(0,o.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,o.jsxs)(`div`,{className:`flex justify-between`,children:[(0,o.jsx)(`label`,{htmlFor:`progress-upload`,className:`text-sm font-medium text-foreground`,children:`Uploading report.pdf`}),(0,o.jsx)(r,{as:`span`,size:`sm`,color:`muted`,children:`60%`})]}),(0,o.jsx)(a,{id:`progress-upload`,value:60})]}),(0,o.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,o.jsxs)(`div`,{className:`flex justify-between`,children:[(0,o.jsx)(`label`,{htmlFor:`progress-steps`,className:`text-sm font-medium text-foreground`,children:`Setup`}),(0,o.jsx)(r,{as:`span`,size:`sm`,color:`muted`,children:`Step 3 of 5`})]}),(0,o.jsx)(a,{id:`progress-steps`,value:3,max:5,"aria-valuetext":`3 of 5 steps`})]})]})},p=[`Playground`,`Values`,`Sizes`,`Indeterminate`,`WithLabel`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    'aria-label': 'Upload',
    value: 60,
    max: 100,
    size: 'md',
  },
  render: (args) => (
    <div className="w-[320px]">
      <Progress {...args} />
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Values',
  render: () => (
    // Five values in one frame: the bar is small, so one image holds the whole
    // range instead of five separate ones.
    <div className="flex w-[320px] flex-col gap-4">
      {[0, 25, 50, 75, 100].map((v) => (
        <Progress key={v} aria-label={\`\${v}%\`} value={v} />
      ))}
    </div>
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex w-[320px] flex-col gap-4">
      <Progress aria-label="Small" size="sm" value={60} />
      <Progress aria-label="Medium" size="md" value={60} />
      <Progress aria-label="Large" size="lg" value={60} />
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Indeterminate',
  render: () => (
    // Without \`value\` the amount is unknown. In use, the band slides (or pulses
    // under reduced motion). The VRT screenshot cancels the animation, so it
    // shows the band at its resting place (the left 40%), not a 40% value.
    <div className="flex w-[320px] flex-col gap-4">
      <Progress aria-label="Loading, small" size="sm" />
      <Progress aria-label="Loading, medium" size="md" />
      <Progress aria-label="Loading, large" size="lg" />
    </div>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'With label',
  render: () => (
    // Progress shows no text. A <label for> names it and carries the visible
    // text; \`aria-valuetext\` changes what a screen reader announces (steps
    // instead of "60%").
    <div className="flex w-[320px] flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <label htmlFor="progress-upload" className="text-sm font-medium text-foreground">
            Uploading report.pdf
          </label>
          <Text as="span" size="sm" color="muted">
            60%
          </Text>
        </div>
        <Progress id="progress-upload" value={60} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <label htmlFor="progress-steps" className="text-sm font-medium text-foreground">
            Setup
          </label>
          <Text as="span" size="sm" color="muted">
            Step 3 of 5
          </Text>
        </div>
        <Progress id="progress-steps" value={3} max={5} aria-valuetext="3 of 5 steps" />
      </div>
    </div>
  ),
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as Indeterminate,c as Playground,u as Sizes,l as Values,f as WithLabel,p as __namedExportsOrder,s as default};