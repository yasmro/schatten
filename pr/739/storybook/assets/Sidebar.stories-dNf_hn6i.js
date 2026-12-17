import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-ClmQpS9j.js";import{n,t as r}from"./createLucideIcon-BS2fmtU6.js";import{n as i,t as a}from"./settings-CjfDMnBK.js";import{n as o,t as s}from"./user-CokQ9ud_.js";import{n as c,t as l}from"./users-BpHFABcn.js";import{n as u,t as d}from"./Icon-epgY0KtO.js";import{a as f,i as p,n as m,o as h,r as g,s as _,t as v}from"./Sidebar-BGMEEvS8.js";var y,b;function x(){return(x=e((()=>{n(),y=[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}]],b=r(`credit-card`,y)})))()}var S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{x(),i(),o(),c(),h(),u(),f(),S=t(),C={title:`Components/lv1/Sidebar`,component:v,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{"aria-label":{description:`Accessible name of the navigation landmark.`,control:`text`,table:{type:{summary:`string`}}}}},w={args:{"aria-label":`Account`},render:e=>(0,S.jsx)(v,{...e,className:`w-56`,children:(0,S.jsxs)(m,{label:`Settings`,children:[(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#profile`,"aria-current":`page`,children:`Profile`})}),(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#billing`,children:`Billing`})}),(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#members`,children:`Members`})})]})})},T={name:`Links`,render:()=>(0,S.jsx)(v,{"aria-label":`Docs`,className:`w-56`,children:(0,S.jsxs)(m,{children:[(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#introduction`,children:`Introduction`})}),(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#installation`,"aria-current":`page`,children:`Installation`})}),(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#theming`,children:`Theming`})}),(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#migration`,children:`Migrating from an earlier major version`})})]})})},E={name:`Groups`,render:()=>(0,S.jsxs)(v,{"aria-label":`Documentation`,className:`w-56`,children:[(0,S.jsxs)(m,{label:`Guides`,children:[(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#quick-start`,children:`Quick start`})}),(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#dark-mode`,"aria-current":`page`,children:`Dark mode`})})]}),(0,S.jsxs)(m,{label:`Reference`,children:[(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#tokens`,children:`Tokens`})}),(0,S.jsx)(g,{children:(0,S.jsx)(p,{href:`#css-api`,children:`CSS API`})})]})]})},D=[{label:`Profile`,href:`#profile`,icon:s},{label:`Members`,href:`#members`,icon:l},{label:`Billing`,href:`#billing`,icon:b},{label:`Preferences`,href:`#preferences`,icon:a}],O={name:`With Icons`,render:()=>(0,S.jsx)(v,{"aria-label":`Workspace`,className:`w-56`,children:(0,S.jsx)(m,{label:`Workspace`,children:D.map(({label:e,href:t,icon:n})=>(0,S.jsx)(g,{children:(0,S.jsxs)(p,{href:t,"aria-current":e===`Members`?`page`:void 0,children:[(0,S.jsx)(d,{icon:n,size:`sm`}),e]})},t))})})},k=e=>(0,S.jsx)(`a`,{...e}),A={name:`Router Links`,render:()=>(0,S.jsx)(v,{"aria-label":`Billing`,className:`w-56`,children:(0,S.jsx)(m,{label:`Billing`,children:[[`#plan`,`Plan`],[`#invoices`,`Invoices`],[`#payment`,`Payment method`]].map(([e,t])=>(0,S.jsx)(g,{children:(0,S.jsx)(k,{href:e,className:_(),"aria-current":e===`#invoices`?`page`:void 0,children:t})},e))})})},j=[`Playground`,`Links`,`Groups`,`WithIcons`,`RouterLinks`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Account' },
  render: (args) => (
    <Sidebar {...args} className="w-56">
      <SidebarGroup label="Settings">
        <SidebarItem>
          <SidebarLink href="#profile" aria-current="page">
            Profile
          </SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#billing">Billing</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#members">Members</SidebarLink>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Links',
  render: () => (
    <Sidebar aria-label="Docs" className="w-56">
      <SidebarGroup>
        <SidebarItem>
          <SidebarLink href="#introduction">Introduction</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#installation" aria-current="page">
            Installation
          </SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#theming">Theming</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#migration">Migrating from an earlier major version</SidebarLink>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}`,...T.parameters?.docs?.source},description:{story:'A single unlabelled list. The link to the current page carries `aria-current="page"`.',...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Groups',
  render: () => (
    <Sidebar aria-label="Documentation" className="w-56">
      <SidebarGroup label="Guides">
        <SidebarItem>
          <SidebarLink href="#quick-start">Quick start</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#dark-mode" aria-current="page">
            Dark mode
          </SidebarLink>
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Reference">
        <SidebarItem>
          <SidebarLink href="#tokens">Tokens</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#css-api">CSS API</SidebarLink>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}`,...E.parameters?.docs?.source},description:{story:"Links split into groups. Each `label` is also the accessible name of its list.",...E.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'With Icons',
  render: () => (
    <Sidebar aria-label="Workspace" className="w-56">
      <SidebarGroup label="Workspace">
        {iconLinks.map(({ label, href, icon }) => (
          <SidebarItem key={href}>
            <SidebarLink href={href} aria-current={label === 'Members' ? 'page' : undefined}>
              <Icon icon={icon} size="sm" />
              {label}
            </SidebarLink>
          </SidebarItem>
        ))}
      </SidebarGroup>
    </Sidebar>
  ),
}`,...O.parameters?.docs?.source},description:{story:`An icon goes in the link's children, before the text.`,...O.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Router Links',
  render: () => {
    const pathname = '#invoices'
    return (
      <Sidebar aria-label="Billing" className="w-56">
        <SidebarGroup label="Billing">
          {[
            ['#plan', 'Plan'],
            ['#invoices', 'Invoices'],
            ['#payment', 'Payment method'],
          ].map(([href, label]) => (
            <SidebarItem key={href}>
              <RouterLink
                href={href}
                className={sidebarLinkVariants()}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </RouterLink>
            </SidebarItem>
          ))}
        </SidebarGroup>
      </Sidebar>
    )
  },
}`,...A.parameters?.docs?.source},description:{story:'With a router, render its link inside `SidebarItem` and put\n`sidebarLinkVariants()` on it. React Router\'s `NavLink` sets\n`aria-current="page"` itself; with Next.js, compare against `usePathname()`.',...A.parameters?.docs?.description}}}})))()}M();export{E as Groups,T as Links,w as Playground,A as RouterLinks,O as WithIcons,j as __namedExportsOrder,C as default};