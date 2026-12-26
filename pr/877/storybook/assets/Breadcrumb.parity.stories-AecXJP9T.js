import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-5LzNrgL1.js";import{a as n,i as r,n as i,o as a,r as o,t as s}from"./Breadcrumb-7_o2S7Ww.js";var c,l,u,d;function f(){return(f=e((()=>{a(),c=t(),l={title:`Components/lv1/Breadcrumb`,component:s,parameters:{docs:{description:{component:"Parity stories — verifies that the React `<Breadcrumb>` and hand-written\nvanilla HTML with the same `.st-breadcrumb__*` classes produce\npixel-identical output. Backs the VRT in `Breadcrumb.parity.vrt.spec.ts`."}},layout:`centered`}},u={name:`React vs Vanilla HTML`,render:()=>c.jsxs(`div`,{className:`grid grid-cols-2 gap-12`,children:[c.jsxs(`div`,{className:`w-72`,children:[c.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`React`}),c.jsx(s,{"aria-label":`Breadcrumb (React)`,children:c.jsxs(r,{children:[c.jsx(i,{children:c.jsx(o,{href:`#home`,children:`Home`})}),c.jsx(i,{children:c.jsx(o,{href:`#projects`,children:`Projects`})}),c.jsx(i,{children:c.jsx(n,{children:`Settings`})})]})})]}),c.jsxs(`div`,{className:`w-72`,children:[c.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`Vanilla HTML`}),c.jsx(`nav`,{className:`st-breadcrumb`,"aria-label":`Breadcrumb (vanilla)`,children:c.jsxs(`ol`,{className:`st-breadcrumb__list`,children:[c.jsx(`li`,{className:`st-breadcrumb__item`,children:c.jsx(`a`,{className:`st-breadcrumb__link`,href:`#home`,children:`Home`})}),c.jsx(`li`,{className:`st-breadcrumb__item`,children:c.jsx(`a`,{className:`st-breadcrumb__link`,href:`#projects`,children:`Projects`})}),c.jsx(`li`,{className:`st-breadcrumb__item`,children:c.jsx(`span`,{className:`st-breadcrumb__page`,"aria-current":`page`,children:`Settings`})})]})})]})]})},d=[`Parity`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="w-72">
        <p className="text-xs mb-2 text-foreground-muted">React</p>
        <Breadcrumb aria-label="Breadcrumb (React)">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#home">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="w-72">
        <p className="text-xs mb-2 text-foreground-muted">Vanilla HTML</p>
        <nav className="st-breadcrumb" aria-label="Breadcrumb (vanilla)">
          <ol className="st-breadcrumb__list">
            <li className="st-breadcrumb__item">
              <a className="st-breadcrumb__link" href="#home">
                Home
              </a>
            </li>
            <li className="st-breadcrumb__item">
              <a className="st-breadcrumb__link" href="#projects">
                Projects
              </a>
            </li>
            <li className="st-breadcrumb__item">
              <span className="st-breadcrumb__page" aria-current="page">
                Settings
              </span>
            </li>
          </ol>
        </nav>
      </div>
    </div>
  ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Parity,d as __namedExportsOrder,l as default};