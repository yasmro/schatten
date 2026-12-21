import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-CjkX46V4.js";import{n as r,t as i}from"./check-C3sJgQE7.js";import{n as a,t as o}from"./Badge-BjmL26E9.js";import{n as s,t as c}from"./Tag-BidtZ5MZ.js";function l(){let[e,t]=(0,u.useState)([`Design`,`Frontend`,`Accessibility`,`Tokens`,`Motion`]);return(0,d.jsx)(`ul`,{className:`m-0 flex max-w-xs list-none flex-wrap gap-2 p-0`,children:e.map(e=>(0,d.jsx)(`li`,{children:(0,d.jsx)(c,{size:`sm`,onRemove:()=>t(t=>t.filter(t=>t!==e)),children:e})},e))})}var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{r(),u=t(),a(),s(),d=n(),f={title:`Components/lv1/Tag`,component:c,parameters:{layout:`centered`,docs:{description:{component:'Tag — a small label for a value the user can add and remove. With `onRemove`\nit ends in a remove (×) button. It has no tone.\n\n### Tag or Badge\n\n- **`Badge`** marks a **state** the system reports: "Active", "Failed", "3 new".\n  The user does not edit it. It has a tone (`success` / `error` / …).\n- **`Tag`** is a **value the user added and can remove**: a filter, a recipient,\n  a keyword. It has no tone and may carry a remove button.\n\nIf the user can take it away, use `Tag`. If it says something about the state of\na thing, use `Badge`. See "Versus Badge" below for the two side by side.\n\nDo not put a remove button on a `Badge`. Do not give a `Tag` a state colour\n(`success` / `error`): show the state with a `Badge` next to it.'}}},tags:[`autodocs`],argTypes:{size:{description:`Size of the tag.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},icon:{description:`Lucide icon component rendered before the label.`,control:!1,table:{type:{summary:`LucideIcon`}}},onRemove:{description:`Called when the remove button is clicked. The button renders only when this is given.`,control:!1,table:{type:{summary:`(event: MouseEvent<HTMLButtonElement>) => void`}}},removeLabel:{description:`Accessible name of the remove button. Replaces the whole name; default is "Remove" + the label.`,control:`text`,table:{type:{summary:`string`}}},disabled:{description:`Dims the tag and disables the remove button.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},children:{description:`Label of the tag.`,control:`text`,table:{type:{summary:`ReactNode`}}}}},p=[`sm`,`md`,`lg`],m={name:`Playground`,args:{size:`md`,children:`Apple`,onRemove:()=>{}}},h={name:`Sizes`,render:()=>(0,d.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,d.jsx)(`div`,{className:`flex items-center gap-4`,children:p.map(e=>(0,d.jsx)(c,{size:e,children:e},e))}),(0,d.jsx)(`div`,{className:`flex items-center gap-4`,children:p.map(e=>(0,d.jsx)(c,{size:e,onRemove:()=>{},children:e},e))})]})},g={name:`Removable`,render:()=>(0,d.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,d.jsx)(c,{onRemove:()=>{},children:`Apple`}),(0,d.jsx)(c,{icon:i,onRemove:()=>{},children:`Done`}),(0,d.jsx)(c,{onRemove:()=>{},removeLabel:`りんごを削除`,children:`りんご`})]})},_={name:`Disabled`,render:()=>(0,d.jsx)(`div`,{className:`flex flex-col gap-3`,children:p.map(e=>(0,d.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,d.jsx)(c,{size:e,disabled:!0,children:e}),(0,d.jsx)(c,{size:e,disabled:!0,onRemove:()=>{},children:e})]},e))})},v={name:`Focus Ring`,render:()=>(0,d.jsx)(`div`,{className:`flex items-center gap-6 p-2`,children:p.map(e=>(0,d.jsx)(c,{size:e,onRemove:()=>{},children:e},e))})},y={name:`In List`,render:()=>(0,d.jsx)(l,{})},b={name:`Versus Badge`,render:()=>(0,d.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[p.map(e=>(0,d.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,d.jsx)(`span`,{className:`w-8 text-xs text-foreground-muted`,children:e}),(0,d.jsx)(o,{size:e,children:`Active`}),(0,d.jsx)(c,{size:e,children:`Design`}),(0,d.jsx)(c,{size:e,onRemove:()=>{},children:`Design`})]},e)),(0,d.jsxs)(`div`,{className:`flex items-center gap-4 text-xs text-foreground-muted`,children:[(0,d.jsx)(`span`,{className:`w-8`}),(0,d.jsx)(`span`,{children:`Badge: a state`}),(0,d.jsx)(`span`,{children:`Tag: a value`}),(0,d.jsx)(`span`,{children:`Tag: a value the user can remove`})]})]})},x=[`Playground`,`Sizes`,`Removable`,`Disabled`,`FocusRing`,`InList`,`VersusBadge`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    size: 'md',
    children: 'Apple',
    onRemove: () => {},
  },
}`,...m.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source},description:{story:`All sizes, display-only and removable.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:`Removable tags with and without a leading icon, and a translated remove name.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:"Disabled tags: the remove button is natively disabled. Without `onRemove` the tag only dims.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:`The focus ring of the remove button at each size. The VRT presses Tab to move
focus to each button in turn (a small ring is lost under the 1% threshold in
a larger frame, so this frame holds only the three tags).`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'In List',
  render: () => <RemovableList />,
}`,...y.parameters?.docs?.source},description:{story:`A wrapping list of removable tags. The 24px hit area of one remove button
must not reach the next tag's: the gap is the smallest we recommend (8px).`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Versus Badge',
  render: () => (
    <div className="flex flex-col gap-4">
      {SIZES.map((size) => (
        <div key={size} className="flex items-center gap-4">
          <span className="w-8 text-xs text-foreground-muted">{size}</span>
          <Badge size={size}>Active</Badge>
          <Tag size={size}>Design</Tag>
          <Tag size={size} onRemove={() => {}}>
            Design
          </Tag>
        </div>
      ))}
      <div className="flex items-center gap-4 text-xs text-foreground-muted">
        <span className="w-8" />
        <span>Badge: a state</span>
        <span>Tag: a value</span>
        <span>Tag: a value the user can remove</span>
      </div>
    </div>
  ),
}`,...b.parameters?.docs?.source},description:{story:"A neutral subtle `Badge` and a `Tag` at each size. They share the square corners and\ntype; the Tag surface is lighter (the border stays), and only the Tag can carry a remove button. The row\nlabels say which to reach for.",...b.parameters?.docs?.description}}}})))()}S();export{_ as Disabled,v as FocusRing,y as InList,m as Playground,g as Removable,h as Sizes,b as VersusBadge,x as __namedExportsOrder,f as default};