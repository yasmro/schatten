import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Beg3wGJz.js";import{a as n,i as r,n as i,r as a,t as o}from"./Sidebar-zqnwprkQ.js";var s,c,l,u;function d(){return(d=e((()=>{n(),s=t(),c={title:`Components/lv1/Sidebar`,component:o,parameters:{docs:{description:{component:"Parity story — the React `<Sidebar>` compound and a hand-written vanilla\n`<nav>` carrying the matching `.st-sidebar*` class chain must render\npixel-identical. Backs the VRT in `Sidebar.parity.vrt.spec.ts`."}},layout:`centered`}},l={name:`React vs Vanilla HTML`,render:()=>(0,s.jsxs)(`div`,{className:`grid grid-cols-2 gap-12`,children:[(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`React`}),(0,s.jsxs)(o,{"aria-label":`React sample`,className:`w-56`,children:[(0,s.jsxs)(i,{label:`Settings`,children:[(0,s.jsx)(a,{children:(0,s.jsx)(r,{href:`#profile`,"aria-current":`page`,label:`Profile`})}),(0,s.jsx)(a,{children:(0,s.jsx)(r,{href:`#billing`,label:`Billing`,notificationCount:12})})]}),(0,s.jsx)(i,{children:(0,s.jsx)(a,{children:(0,s.jsx)(r,{href:`#help`,label:`Help`,hasDot:!0,dotLabel:`New articles`})})})]})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Vanilla HTML`}),(0,s.jsxs)(`nav`,{"aria-label":`Vanilla sample`,className:`st-sidebar w-56`,children:[(0,s.jsxs)(`div`,{className:`st-sidebar__group`,children:[(0,s.jsx)(`div`,{className:`st-sidebar__group-label`,id:`sidebar-parity-settings`,children:`Settings`}),(0,s.jsxs)(`ul`,{className:`st-sidebar__list`,"aria-labelledby":`sidebar-parity-settings`,children:[(0,s.jsx)(`li`,{className:`st-sidebar__item`,children:(0,s.jsx)(`a`,{className:`st-sidebar__link`,href:`#profile`,"aria-current":`page`,children:`Profile`})}),(0,s.jsx)(`li`,{className:`st-sidebar__item`,children:(0,s.jsxs)(`a`,{className:`st-sidebar__link`,href:`#billing`,children:[`Billing`,` `,(0,s.jsxs)(`span`,{className:`st-sidebar__trailing`,children:[`12 `,(0,s.jsx)(`span`,{className:`st-sidebar__count-label`,children:`unpaid`})]})]})})]})]}),(0,s.jsx)(`div`,{className:`st-sidebar__group`,children:(0,s.jsx)(`ul`,{className:`st-sidebar__list`,children:(0,s.jsx)(`li`,{className:`st-sidebar__item`,children:(0,s.jsxs)(`a`,{className:`st-sidebar__link`,href:`#help`,children:[`Help`,` `,(0,s.jsx)(`span`,{className:`st-sidebar__trailing`,children:(0,s.jsx)(`span`,{className:`st-sidebar__dot`,role:`img`,"aria-label":`New articles`})})]})})})})]})]})]})},u=[`Parity`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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