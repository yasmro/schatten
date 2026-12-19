import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-WyL9lD33.js";import{n,t as r}from"./AvatarGroup-CR-15iXx.js";function i(e){return Array.from({length:e},(e,t)=>({id:`m${t}`,name:`Member ${t+1}`,fallback:`M${(t+1)%100}`}))}var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),a=t(),o=`data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='96'%20height='96'%3E%3Crect%20width='96'%20height='96'%20fill='%234f46e5'/%3E%3Ccircle%20cx='48'%20cy='38'%20r='17'%20fill='%23c7d2fe'/%3E%3Crect%20x='20'%20y='60'%20width='56'%20height='34'%20rx='17'%20fill='%23c7d2fe'/%3E%3C/svg%3E`,s=[{name:`Alice Adams`,fallback:`AA`,src:o},{name:`Bob Brown`,fallback:`BB`},{name:`Carol Clark`,fallback:`CC`,src:o},{name:`Dan Davis`,fallback:`DD`},{name:`Eve Evans`,fallback:`EE`,src:o},{name:`Finn Fox`,fallback:`FF`},{name:`Gina Green`,fallback:`GG`}],c={title:`Components/lv2/AvatarGroup`,component:r,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{items:{description:`The members, in display order. An empty array renders nothing.`,table:{type:{summary:`AvatarGroupItem[]`}}},max:{description:`The most avatars to show. The "+N" chip is not counted.`,control:`number`,table:{type:{summary:`number`}}},size:{description:`Size of every avatar in the group.`,control:`inline-radio`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},overflowLabel:{description:`Accessible name of the "+N" chip.`,table:{type:{summary:`(count: number) => string`}}},formatCount:{description:`Text of the "+N" chip.`,table:{type:{summary:`(count: number) => string`}}}}},l={args:{items:s,max:4,size:`md`,"aria-label":`Project members`}},u={name:`Sizes`,render:()=>(0,a.jsx)(`div`,{className:`flex flex-col items-start gap-6`,children:[`sm`,`md`,`lg`].map(e=>(0,a.jsx)(r,{size:e,items:s.slice(0,4),"aria-label":`${e} group`},e))})},d={name:`Overflow`,render:()=>(0,a.jsxs)(`div`,{className:`flex flex-col items-start gap-6`,children:[(0,a.jsx)(r,{items:i(5),max:3,"aria-label":`Two folded`}),(0,a.jsx)(r,{items:i(15),max:3,"aria-label":`Twelve folded`}),(0,a.jsx)(r,{items:i(103),max:3,"aria-label":`A hundred folded`}),(0,a.jsx)(r,{items:i(3),"aria-label":`No max`})]})},f={name:`RTL`,render:()=>(0,a.jsx)(`div`,{dir:`rtl`,className:`flex flex-col items-start gap-6`,children:(0,a.jsx)(r,{items:s,max:4,"aria-label":`Members`})})},p=[`Playground`,`Sizes`,`Overflow`,`Rtl`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    items: NAMES,
    max: 4,
    size: 'md',
    'aria-label': 'Project members',
  },
}`,...l.parameters?.docs?.source},description:{story:`Interactive single instance — adjust the props in the Controls panel.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col items-start gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <AvatarGroup
          key={size}
          size={size}
          items={NAMES.slice(0, 4)}
          aria-label={\`\${size} group\`}
        />
      ))}
    </div>
  ),
}`,...u.parameters?.docs?.source},description:{story:`All three sizes, with and without images, in one frame.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Overflow',
  render: () => (
    <div className="flex flex-col items-start gap-6">
      <AvatarGroup items={members(5)} max={3} aria-label="Two folded" />
      <AvatarGroup items={members(15)} max={3} aria-label="Twelve folded" />
      <AvatarGroup items={members(103)} max={3} aria-label="A hundred folded" />
      <AvatarGroup items={members(3)} aria-label="No max" />
    </div>
  ),
}`,...d.parameters?.docs?.source},description:{story:'Beyond `max` the rest fold into "+N". From 100 up the default shows `99+`.',...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'RTL',
  render: () => (
    <div dir="rtl" className="flex flex-col items-start gap-6">
      <AvatarGroup items={NAMES} max={4} aria-label="Members" />
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:`The overlap follows the writing direction.`,...f.parameters?.docs?.description}}}})))()}m();export{d as Overflow,l as Playground,f as Rtl,u as Sizes,p as __namedExportsOrder,c as default};