import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-ChVQ6cSs.js";import{a as n,i as r,n as i,o as a,r as o,t as s}from"./Breadcrumb-Cygz-zL5.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{a(),c=t(),l={title:`Components/lv1/Breadcrumb`,component:s,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{"aria-label":{description:`Accessible name of the navigation landmark.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`Breadcrumb`}}}}},u={args:{"aria-label":`Breadcrumb`},render:e=>(0,c.jsx)(s,{...e,children:(0,c.jsxs)(r,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#home`,children:`Home`})}),(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#projects`,children:`Projects`})}),(0,c.jsx)(i,{children:(0,c.jsx)(n,{children:`Settings`})})]})})},d={render:()=>(0,c.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,c.jsx)(s,{"aria-label":`One level`,children:(0,c.jsx)(r,{children:(0,c.jsx)(i,{children:(0,c.jsx)(n,{children:`Home`})})})}),(0,c.jsx)(s,{"aria-label":`Two levels`,children:(0,c.jsxs)(r,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#home`,children:`Home`})}),(0,c.jsx)(i,{children:(0,c.jsx)(n,{children:`Projects`})})]})}),(0,c.jsx)(s,{"aria-label":`Four levels`,children:(0,c.jsxs)(r,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#home`,children:`Home`})}),(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#projects`,children:`Projects`})}),(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#schatten`,children:`Schatten`})}),(0,c.jsx)(i,{children:(0,c.jsx)(n,{children:`Settings`})})]})}),(0,c.jsx)(s,{"aria-label":`Japanese`,children:(0,c.jsxs)(r,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#home`,children:`ホーム`})}),(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#works`,children:`作品`})}),(0,c.jsx)(i,{children:(0,c.jsx)(n,{children:`書`})})]})})]})},f={render:()=>(0,c.jsx)(`div`,{className:`w-64`,children:(0,c.jsx)(s,{children:(0,c.jsxs)(r,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#home`,children:`Home`})}),(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#documentation`,children:`Documentation`})}),(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#components`,children:`Components`})}),(0,c.jsx)(i,{children:(0,c.jsx)(n,{children:`Accessibility considerations for navigation`})})]})})})},p={name:`Current As Link`,render:()=>(0,c.jsx)(s,{children:(0,c.jsxs)(r,{children:[(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#home`,children:`Home`})}),(0,c.jsx)(i,{children:(0,c.jsx)(o,{href:`#settings`,"aria-current":`page`,children:`Settings`})})]})})},m=[`Playground`,`Levels`,`Wrapping`,`CurrentAsLink`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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