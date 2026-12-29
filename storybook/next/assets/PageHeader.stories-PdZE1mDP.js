import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as c}from"./iframe-4RiUE_Wy.js";import{n as e,t}from"./plus-c9VHzj45.js";import{a,i,n as s,o,r,t as l}from"./Breadcrumb-DIizLIX7.js";import{n as u,t as d}from"./Button-C_-tDuw8.js";import{n as f,t as p}from"./PageHeader-DSbJx2l5.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{e(),o(),u(),f(),m=c(),h={title:`Components/lv2/PageHeader`,component:p,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{title:{description:"Heading text, rendered as a heading through `Text`.",control:`text`,table:{type:{summary:`ReactNode`}}},description:{description:`Supporting copy below the title. Inline content only.`,control:`text`,table:{type:{summary:`ReactNode`}}},actions:{description:"Page-level actions — one `Button`, or several wrapped in a fragment.",control:!1,table:{type:{summary:`ReactNode`}}},breadcrumb:{description:"Navigation above the title — pass a `Breadcrumb`.",control:!1,table:{type:{summary:`ReactNode`}}},headingLevel:{description:`Heading level of the title. The consumer decides the page outline.`,control:`select`,options:[1,2,3,4,5,6],table:{type:{summary:`1 | 2 | 3 | 4 | 5 | 6`},defaultValue:{summary:`1`}}},size:{description:`Overall scale — title size, description size and spacing.`,control:`inline-radio`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}}}},g=m.jsxs(m.Fragment,{children:[m.jsx(d,{variant:`secondary`,children:`Export`}),m.jsx(d,{variant:`primary`,icon:t,children:`Add member`})]}),_=m.jsx(l,{children:m.jsxs(i,{children:[m.jsx(s,{children:m.jsx(r,{href:`#`,children:`Settings`})}),m.jsx(s,{children:m.jsx(a,{children:`Members`})})]})}),v={args:{title:`Members`,description:`Manage the people who can access this workspace.`,actions:g,size:`md`},render:n=>m.jsx(`div`,{className:`w-[720px]`,children:m.jsx(p,{...n})})},y={name:`Sizes`,render:()=>m.jsx(`div`,{className:`flex w-[720px] flex-col gap-8`,children:[`sm`,`md`,`lg`].map(n=>m.jsx(p,{size:n,title:`Members`,description:`Manage the people who can access this workspace.`,actions:g},n))})},b={name:`Compositions`,render:()=>m.jsxs(`div`,{className:`flex w-[720px] flex-col gap-8`,children:[m.jsx(p,{title:`Members`}),m.jsx(p,{title:`Members`,description:`Manage the people who can access this workspace.`}),m.jsx(p,{title:`Members`,actions:g}),m.jsx(p,{breadcrumb:_,title:`Members`,description:`Manage the people who can access this workspace.`,actions:g}),m.jsx(p,{title:`Billing`,headingLevel:2,description:`Shown as an h2 inside a page.`})]})},x={name:`Narrow`,render:()=>m.jsx(`div`,{className:`w-full max-w-[640px]`,children:m.jsx(p,{breadcrumb:_,title:`Members`,description:`Manage the people who can access this workspace.`,actions:g})})},S=[`Playground`,`Sizes`,`Compositions`,`Narrow`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Members',
    description: 'Manage the people who can access this workspace.',
    actions,
    size: 'md',
  },
  render: (args) => (
    <div className="w-[720px]">
      <PageHeader {...args} />
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:`Interactive single instance — adjust the props in the Controls panel.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex w-[720px] flex-col gap-8">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <PageHeader
          key={size}
          size={size}
          title="Members"
          description="Manage the people who can access this workspace."
          actions={actions}
        />
      ))}
    </div>
  ),
}`,...y.parameters?.docs?.source},description:{story:"`sm` for a panel, `md` for a page, `lg` for a top-level section page.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Compositions',
  render: () => (
    <div className="flex w-[720px] flex-col gap-8">
      <PageHeader title="Members" />
      <PageHeader title="Members" description="Manage the people who can access this workspace." />
      <PageHeader title="Members" actions={actions} />
      <PageHeader
        breadcrumb={breadcrumb}
        title="Members"
        description="Manage the people who can access this workspace."
        actions={actions}
      />
      <PageHeader title="Billing" headingLevel={2} description="Shown as an h2 inside a page." />
    </div>
  ),
}`,...b.parameters?.docs?.source},description:{story:"Every part but `title` is optional.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Narrow',
  render: () => (
    <div className="w-full max-w-[640px]">
      <PageHeader
        breadcrumb={breadcrumb}
        title="Members"
        description="Manage the people who can access this workspace."
        actions={actions}
      />
    </div>
  ),
}`,...x.parameters?.docs?.source},description:{story:`At a viewport of 40rem (640px) or narrower, the actions move under the title.
The media query follows the viewport, not this box, so the VRT spec loads this
story at 375px.`,...x.parameters?.docs?.description}}}})))()}C();export{b as Compositions,x as Narrow,v as Playground,y as Sizes,S as __namedExportsOrder,h as default};