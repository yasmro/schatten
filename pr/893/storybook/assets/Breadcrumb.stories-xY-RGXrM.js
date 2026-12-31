import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as s}from"./iframe-BpQCy1FK.js";import{a,i,n as e,o,r,t}from"./Breadcrumb-BZ33fRHY.js";var c,l,u,d,f,p,m;function h(){return(h=n((()=>{o(),c=s(),l={title:`Components/lv1/Breadcrumb`,component:t,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{"aria-label":{description:`Accessible name of the navigation landmark.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`Breadcrumb`}}}}},u={args:{"aria-label":`Breadcrumb`},render:n=>c.jsx(t,{...n,children:c.jsxs(i,{children:[c.jsx(e,{children:c.jsx(r,{href:`#home`,children:`Home`})}),c.jsx(e,{children:c.jsx(r,{href:`#projects`,children:`Projects`})}),c.jsx(e,{children:c.jsx(a,{children:`Settings`})})]})})},d={render:()=>c.jsxs(`div`,{className:`flex flex-col gap-6`,children:[c.jsx(t,{"aria-label":`One level`,children:c.jsx(i,{children:c.jsx(e,{children:c.jsx(a,{children:`Home`})})})}),c.jsx(t,{"aria-label":`Two levels`,children:c.jsxs(i,{children:[c.jsx(e,{children:c.jsx(r,{href:`#home`,children:`Home`})}),c.jsx(e,{children:c.jsx(a,{children:`Projects`})})]})}),c.jsx(t,{"aria-label":`Four levels`,children:c.jsxs(i,{children:[c.jsx(e,{children:c.jsx(r,{href:`#home`,children:`Home`})}),c.jsx(e,{children:c.jsx(r,{href:`#projects`,children:`Projects`})}),c.jsx(e,{children:c.jsx(r,{href:`#schatten`,children:`Schatten`})}),c.jsx(e,{children:c.jsx(a,{children:`Settings`})})]})}),c.jsx(t,{"aria-label":`Japanese`,children:c.jsxs(i,{children:[c.jsx(e,{children:c.jsx(r,{href:`#home`,children:`ホーム`})}),c.jsx(e,{children:c.jsx(r,{href:`#works`,children:`作品`})}),c.jsx(e,{children:c.jsx(a,{children:`書`})})]})})]})},f={render:()=>c.jsx(`div`,{className:`w-64`,children:c.jsx(t,{children:c.jsxs(i,{children:[c.jsx(e,{children:c.jsx(r,{href:`#home`,children:`Home`})}),c.jsx(e,{children:c.jsx(r,{href:`#documentation`,children:`Documentation`})}),c.jsx(e,{children:c.jsx(r,{href:`#components`,children:`Components`})}),c.jsx(e,{children:c.jsx(a,{children:`Accessibility considerations for navigation`})})]})})})},p={name:`Current As Link`,render:()=>c.jsx(t,{children:c.jsxs(i,{children:[c.jsx(e,{children:c.jsx(r,{href:`#home`,children:`Home`})}),c.jsx(e,{children:c.jsx(r,{href:`#settings`,"aria-current":`page`,children:`Settings`})})]})})},m=[`Playground`,`Levels`,`Wrapping`,`CurrentAsLink`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Breadcrumb' },
  render: (args) => (
    <Breadcrumb {...args}>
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
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-6">
      <Breadcrumb aria-label="One level">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage>Home</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Breadcrumb aria-label="Two levels">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Projects</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Breadcrumb aria-label="Four levels">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink href="#schatten">Schatten</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Breadcrumb aria-label="Japanese">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home">ホーム</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink href="#works">作品</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>書</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="w-64">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink href="#documentation">Documentation</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink href="#components">Components</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Accessibility considerations for navigation</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Current As Link',
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#settings" aria-current="page">
            Settings
          </BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as CurrentAsLink,d as Levels,u as Playground,f as Wrapping,m as __namedExportsOrder,l as default};