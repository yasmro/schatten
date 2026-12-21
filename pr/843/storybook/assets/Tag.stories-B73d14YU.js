import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-D52udNLq.js";import{n as r,t as i}from"./check-CevBYkDJ.js";import{n as a,t as o}from"./Tag-BY_gf9ZD.js";function s(){let[e,t]=(0,c.useState)([`Design`,`Frontend`,`Accessibility`,`Tokens`,`Motion`]);return(0,l.jsx)(`ul`,{className:`m-0 flex max-w-xs list-none flex-wrap gap-2 p-0`,children:e.map(e=>(0,l.jsx)(`li`,{children:(0,l.jsx)(o,{size:`sm`,onRemove:()=>t(t=>t.filter(t=>t!==e)),children:e})},e))})}var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),c=t(),a(),l=n(),u={title:`Components/lv1/Tag`,component:o,parameters:{layout:`centered`,docs:{description:{component:"Tag — a small label for a value the user can add and remove. With `onRemove`\nit ends in a remove (×) button. It has no tone: for a status marker use `Badge`."}}},tags:[`autodocs`],argTypes:{size:{description:`Size of the tag.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},icon:{description:`Lucide icon component rendered before the label.`,control:!1,table:{type:{summary:`LucideIcon`}}},onRemove:{description:`Called when the remove button is clicked. The button renders only when this is given.`,control:!1,table:{type:{summary:`(event: MouseEvent<HTMLButtonElement>) => void`}}},removeLabel:{description:`Accessible name of the remove button. Replaces the whole name; default is "Remove" + the label.`,control:`text`,table:{type:{summary:`string`}}},disabled:{description:`Dims the tag and disables the remove button.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},children:{description:`Label of the tag.`,control:`text`,table:{type:{summary:`ReactNode`}}}}},d=[`sm`,`md`,`lg`],f={name:`Playground`,args:{size:`md`,children:`Apple`,onRemove:()=>{}}},p={name:`Sizes`,render:()=>(0,l.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,l.jsx)(`div`,{className:`flex items-center gap-4`,children:d.map(e=>(0,l.jsx)(o,{size:e,children:e},e))}),(0,l.jsx)(`div`,{className:`flex items-center gap-4`,children:d.map(e=>(0,l.jsx)(o,{size:e,onRemove:()=>{},children:e},e))})]})},m={name:`Removable`,render:()=>(0,l.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,l.jsx)(o,{onRemove:()=>{},children:`Apple`}),(0,l.jsx)(o,{icon:i,onRemove:()=>{},children:`Done`}),(0,l.jsx)(o,{onRemove:()=>{},removeLabel:`りんごを削除`,children:`りんご`})]})},h={name:`Disabled`,render:()=>(0,l.jsx)(`div`,{className:`flex flex-col gap-3`,children:d.map(e=>(0,l.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,l.jsx)(o,{size:e,disabled:!0,children:e}),(0,l.jsx)(o,{size:e,disabled:!0,onRemove:()=>{},children:e})]},e))})},g={name:`Focus Ring`,render:()=>(0,l.jsx)(`div`,{className:`flex items-center gap-6 p-2`,children:d.map(e=>(0,l.jsx)(o,{size:e,onRemove:()=>{},children:e},e))})},_={name:`In List`,render:()=>(0,l.jsx)(s,{})},v=[`Playground`,`Sizes`,`Removable`,`Disabled`,`FocusRing`,`InList`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    size: 'md',
    children: 'Apple',
    onRemove: () => {},
  },
}`,...f.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4">
        {SIZES.map((size) => (
          <Tag key={size} size={size}>
            {size}
          </Tag>
        ))}
      </div>
      <div className="flex items-center gap-4">
        {SIZES.map((size) => (
          <Tag key={size} size={size} onRemove={() => {}}>
            {size}
          </Tag>
        ))}
      </div>
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:`All sizes, display-only and removable.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Removable',
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Tag onRemove={() => {}}>Apple</Tag>
      <Tag icon={Check} onRemove={() => {}}>
        Done
      </Tag>
      <Tag onRemove={() => {}} removeLabel="りんごを削除">
        りんご
      </Tag>
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Removable tags with and without a leading icon, and a translated remove name.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => (
    <div className="flex flex-col gap-3">
      {SIZES.map((size) => (
        <div key={size} className="flex items-center gap-4">
          <Tag size={size} disabled>
            {size}
          </Tag>
          <Tag size={size} disabled onRemove={() => {}}>
            {size}
          </Tag>
        </div>
      ))}
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:"Disabled tags: the remove button is natively disabled. Without `onRemove` the tag only dims.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Focus Ring',
  render: () => (
    <div className="flex items-center gap-6 p-2">
      {SIZES.map((size) => (
        <Tag key={size} size={size} onRemove={() => {}}>
          {size}
        </Tag>
      ))}
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:`The focus ring of the remove button at each size. The VRT presses Tab to move
focus to each button in turn (a small ring is lost under the 1% threshold in
a larger frame, so this frame holds only the three tags).`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'In List',
  render: () => <RemovableList />,
}`,..._.parameters?.docs?.source},description:{story:`A wrapping list of removable tags. The 24px hit area of one remove button
must not reach the next tag's: the gap is the smallest we recommend (8px).`,..._.parameters?.docs?.description}}}})))()}y();export{h as Disabled,g as FocusRing,_ as InList,f as Playground,m as Removable,p as Sizes,v as __namedExportsOrder,u as default};