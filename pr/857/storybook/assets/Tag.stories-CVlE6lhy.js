import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-CeoBbWA3.js";import{n as r,t as i}from"./check-DaODpk1N.js";import{n as a,t as o}from"./Badge-CDkfbN2b.js";import{n as s,t as c}from"./Button-gRJpHCxm.js";import{n as l,s as u,t as d}from"./Card-mX2viK4e.js";import{n as f,t as p}from"./Tag-BG2Ckhtu.js";function m(){let[e,t]=(0,h.useState)([`Design`,`Frontend`,`Accessibility`,`Tokens`,`Motion`]);return(0,g.jsx)(`ul`,{className:`m-0 flex max-w-xs list-none flex-wrap gap-2 p-0`,children:e.map(e=>(0,g.jsx)(`li`,{children:(0,g.jsx)(p,{size:`sm`,onRemove:()=>t(t=>t.filter(t=>t!==e)),children:e})},e))})}var h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),h=t(),a(),s(),u(),f(),g=n(),_={title:`Components/lv1/Tag`,component:p,parameters:{layout:`centered`,docs:{description:{component:'Tag — a small label for a value the user can add and remove. With `onRemove`\nit ends in a remove (×) button. It has no tone.\n\n### Tag or Badge\n\n- **`Badge`** marks a **state** the system reports: "Active", "Failed", "3 new".\n  The user does not edit it. It has a tone (`success` / `error` / …).\n- **`Tag`** is a **value the user added and can remove**: a filter, a recipient,\n  a keyword. It has no tone and may carry a remove button.\n\nIf the user can take it away, use `Tag`. If it says something about the state of\na thing, use `Badge`. See "Versus Badge" below for the two side by side.\n\nDo not put a remove button on a `Badge`. Do not give a `Tag` a state colour\n(`success` / `error`): show the state with a `Badge` next to it.\n\n### Tag or Button\n\nA `Tag` has square corners like a `Button`, so it is told apart by its look: no fill (a\nSecondary `Button` is white), a smaller size and type, and a × at the end. A `Tag` is not an\naction. Use `Button` for an action; the only thing a `Tag` does is remove itself.'}}},tags:[`autodocs`],argTypes:{size:{description:`Size of the tag.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},icon:{description:`Lucide icon component rendered before the label.`,control:!1,table:{type:{summary:`LucideIcon`}}},onRemove:{description:`Called when the remove button is clicked. The button renders only when this is given.`,control:!1,table:{type:{summary:`(event: MouseEvent<HTMLButtonElement>) => void`}}},removeLabel:{description:`Accessible name of the remove button. Replaces the whole name; default is "Remove" + the label.`,control:`text`,table:{type:{summary:`string`}}},disabled:{description:`Dims the tag and disables the remove button.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},children:{description:`Label of the tag.`,control:`text`,table:{type:{summary:`ReactNode`}}}}},v=[`sm`,`md`,`lg`],y={name:`Playground`,args:{size:`md`,children:`Apple`,onRemove:()=>{}}},b={name:`Sizes`,render:()=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,g.jsx)(`div`,{className:`flex items-center gap-4`,children:v.map(e=>(0,g.jsx)(p,{size:e,children:e},e))}),(0,g.jsx)(`div`,{className:`flex items-center gap-4`,children:v.map(e=>(0,g.jsx)(p,{size:e,onRemove:()=>{},children:e},e))})]})},x={name:`Removable`,render:()=>(0,g.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,g.jsx)(p,{onRemove:()=>{},children:`Apple`}),(0,g.jsx)(p,{icon:i,onRemove:()=>{},children:`Done`}),(0,g.jsx)(p,{onRemove:()=>{},removeLabel:`りんごを削除`,children:`りんご`})]})},S={name:`Disabled`,render:()=>(0,g.jsx)(`div`,{className:`flex flex-col gap-3`,children:v.map(e=>(0,g.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,g.jsx)(p,{size:e,disabled:!0,children:e}),(0,g.jsx)(p,{size:e,disabled:!0,onRemove:()=>{},children:e})]},e))})},C={name:`Focus Ring`,render:()=>(0,g.jsx)(`div`,{className:`flex items-center gap-6 p-2`,children:v.map(e=>(0,g.jsx)(p,{size:e,onRemove:()=>{},children:e},e))})},w={name:`In List`,render:()=>(0,g.jsx)(m,{})},T={name:`Versus Badge`,render:()=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[v.map(e=>(0,g.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,g.jsx)(`span`,{className:`w-8 text-xs text-foreground-muted`,children:e}),(0,g.jsx)(o,{size:e,children:`Active`}),(0,g.jsx)(p,{size:e,children:`Design`}),(0,g.jsx)(p,{size:e,onRemove:()=>{},children:`Design`})]},e)),(0,g.jsxs)(`div`,{className:`flex items-center gap-4 text-xs text-foreground-muted`,children:[(0,g.jsx)(`span`,{className:`w-8`}),(0,g.jsx)(`span`,{children:`Badge: a state`}),(0,g.jsx)(`span`,{children:`Tag: a value`}),(0,g.jsx)(`span`,{children:`Tag: a value the user can remove`})]})]})},E={name:`On Surfaces`,render:()=>{let e=(0,g.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,g.jsx)(c,{variant:`secondary`,children:`Secondary`}),(0,g.jsx)(o,{children:`Active`}),(0,g.jsx)(p,{children:`Design`}),(0,g.jsx)(p,{onRemove:()=>{},children:`Apple`}),(0,g.jsx)(p,{disabled:!0,onRemove:()=>{},children:`Pear`})]});return(0,g.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,g.jsx)(`div`,{children:e}),(0,g.jsx)(d,{variant:`filled`,children:(0,g.jsx)(l,{className:`pt-6`,children:e})}),(0,g.jsx)(d,{variant:`plain`,children:(0,g.jsx)(l,{className:`pt-6`,children:e})})]})}},D=[`Playground`,`Sizes`,`Removable`,`Disabled`,`FocusRing`,`InList`,`VersusBadge`,`OnSurfaces`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    size: 'md',
    children: 'Apple',
    onRemove: () => {},
  },
}`,...y.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:`All sizes, display-only and removable.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`Removable tags with and without a leading icon, and a translated remove name.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:"Disabled tags: the remove button is natively disabled. Without `onRemove` the tag only dims.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`The focus ring of the remove button at each size. The VRT presses Tab to move
focus to each button in turn (a small ring is lost under the 1% threshold in
a larger frame, so this frame holds only the three tags).`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'In List',
  render: () => <RemovableList />,
}`,...w.parameters?.docs?.source},description:{story:`A wrapping list of removable tags. The 24px hit area of one remove button
must not reach the next tag's: the gap is the smallest we recommend (8px).`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:"A neutral subtle `Badge` and a `Tag` at each size. They share the type. The Badge is a\npill with a fill; the Tag has square corners and only a border, and only the Tag can carry\na remove button. The row labels say which to reach for.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'On Surfaces',
  render: () => {
    const row = (
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary">Secondary</Button>
        <Badge>Active</Badge>
        <Tag>Design</Tag>
        <Tag onRemove={() => {}}>Apple</Tag>
        <Tag disabled onRemove={() => {}}>
          Pear
        </Tag>
      </div>
    )
    return (
      <div className="flex flex-col gap-4">
        <div>{row}</div>
        <Card variant="filled">
          <CardContent className="pt-6">{row}</CardContent>
        </Card>
        <Card variant="plain">
          <CardContent className="pt-6">{row}</CardContent>
        </Card>
      </div>
    )
  },
}`,...E.parameters?.docs?.source},description:{story:"A `Tag` has no fill, so it takes the colour of the surface under it. The same row on the\npage, on a filled `Card` and on a plain `Card`, next to a Secondary `Button` and a\n`Badge`: the label and the border keep their contrast on each, and the Tag is not the\nwhite of the Button.",...E.parameters?.docs?.description}}}})))()}O();export{S as Disabled,C as FocusRing,w as InList,E as OnSurfaces,y as Playground,x as Removable,b as Sizes,T as VersusBadge,D as __namedExportsOrder,_ as default};