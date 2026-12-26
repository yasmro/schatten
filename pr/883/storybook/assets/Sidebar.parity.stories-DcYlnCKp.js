import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BYiUUg25.js";import{a as n,i as r,n as i,r as a,t as o}from"./Sidebar-DwG-EU0o.js";var s,c,l,u;function d(){return(d=e((()=>{n(),s=t(),c={title:`Components/lv1/Sidebar`,component:o,parameters:{docs:{description:{component:"Parity story — the React `<Sidebar>` compound and a hand-written vanilla\n`<nav>` carrying the matching `.st-sidebar*` class chain must render\npixel-identical. Backs the VRT in `Sidebar.parity.vrt.spec.ts`."}},layout:`centered`}},l={name:`React vs Vanilla HTML`,render:()=>s.jsxs(`div`,{className:`grid grid-cols-2 gap-12`,children:[s.jsxs(`div`,{children:[s.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`React`}),s.jsxs(o,{"aria-label":`React sample`,className:`w-56`,children:[s.jsxs(i,{label:`Settings`,children:[s.jsx(a,{children:s.jsx(r,{href:`#profile`,"aria-current":`page`,label:`Profile`})}),s.jsx(a,{children:s.jsx(r,{href:`#billing`,label:`Billing`,notificationCount:12})})]}),s.jsx(i,{children:s.jsx(a,{children:s.jsx(r,{href:`#help`,label:`Help`,hasDot:!0,dotLabel:`New articles`})})})]})]}),s.jsxs(`div`,{children:[s.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Vanilla HTML`}),s.jsxs(`nav`,{"aria-label":`Vanilla sample`,className:`st-sidebar w-56`,children:[s.jsxs(`div`,{className:`st-sidebar__group`,children:[s.jsx(`div`,{className:`st-sidebar__group-label`,id:`sidebar-parity-settings`,children:`Settings`}),s.jsxs(`ul`,{className:`st-sidebar__list`,"aria-labelledby":`sidebar-parity-settings`,children:[s.jsx(`li`,{className:`st-sidebar__item`,children:s.jsx(`a`,{className:`st-sidebar__link`,href:`#profile`,"aria-current":`page`,children:`Profile`})}),s.jsx(`li`,{className:`st-sidebar__item`,children:s.jsxs(`a`,{className:`st-sidebar__link`,href:`#billing`,children:[`Billing`,` `,s.jsxs(`span`,{className:`st-sidebar__trailing`,children:[`12 `,s.jsx(`span`,{className:`st-sidebar__count-label`,children:`unpaid`})]})]})})]})]}),s.jsx(`div`,{className:`st-sidebar__group`,children:s.jsx(`ul`,{className:`st-sidebar__list`,children:s.jsx(`li`,{className:`st-sidebar__item`,children:s.jsxs(`a`,{className:`st-sidebar__link`,href:`#help`,children:[`Help`,` `,s.jsx(`span`,{className:`st-sidebar__trailing`,children:s.jsx(`span`,{className:`st-sidebar__dot`,role:`img`,"aria-label":`New articles`})})]})})})})]})]})]})},u=[`Parity`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div>
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Sidebar aria-label="React sample" className="w-56">
          <SidebarGroup label="Settings">
            <SidebarItem>
              <SidebarLink href="#profile" aria-current="page" label="Profile" />
            </SidebarItem>
            <SidebarItem>
              <SidebarLink href="#billing" label="Billing" notificationCount={12} />
            </SidebarItem>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarItem>
              <SidebarLink href="#help" label="Help" hasDot dotLabel="New articles" />
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <nav aria-label="Vanilla sample" className="st-sidebar w-56">
          <div className="st-sidebar__group">
            <div className="st-sidebar__group-label" id="sidebar-parity-settings">
              Settings
            </div>
            <ul className="st-sidebar__list" aria-labelledby="sidebar-parity-settings">
              <li className="st-sidebar__item">
                <a className="st-sidebar__link" href="#profile" aria-current="page">
                  Profile
                </a>
              </li>
              <li className="st-sidebar__item">
                <a className="st-sidebar__link" href="#billing">
                  Billing{' '}
                  <span className="st-sidebar__trailing">
                    12 <span className="st-sidebar__count-label">unpaid</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
          <div className="st-sidebar__group">
            <ul className="st-sidebar__list">
              <li className="st-sidebar__item">
                <a className="st-sidebar__link" href="#help">
                  Help{' '}
                  <span className="st-sidebar__trailing">
                    <span className="st-sidebar__dot" role="img" aria-label="New articles" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Parity,u as __namedExportsOrder,c as default};