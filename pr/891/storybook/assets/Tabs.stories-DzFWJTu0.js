import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as d}from"./iframe-D8Lem46Y.js";import{n as e,t}from"./lock-BAEgOGTw.js";import{n as l,t as c}from"./user-DkZh1x8I.js";import{n as o,t as s}from"./users-CX2aSxkm.js";import{a,i,n as u,r,t as f}from"./Tabs-IpaJ84PO.js";var p,m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{e(),l(),o(),a(),p=d(),m={title:`Components/lv1/Tabs`,component:f,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{orientation:{description:`Orientation of the tabs. Affects arrow-key direction and layout.`,control:`inline-radio`,options:[`horizontal`,`vertical`],table:{type:{summary:`"horizontal" | "vertical"`},defaultValue:{summary:`horizontal`}}},activationMode:{description:`Whether a tab activates on focus (automatic) or on Enter/Space (manual).`,control:`inline-radio`,options:[`automatic`,`manual`],table:{type:{summary:`"automatic" | "manual"`},defaultValue:{summary:`automatic`}}}}},h={name:`Playground`,args:{orientation:`horizontal`,activationMode:`automatic`},render:n=>p.jsxs(f,{defaultValue:`account`,...n,style:{width:360},children:[p.jsxs(r,{children:[p.jsx(i,{value:`account`,children:`Account`}),p.jsx(i,{value:`password`,children:`Password`}),p.jsx(i,{value:`team`,children:`Team`})]}),p.jsx(u,{value:`account`,children:`Manage your account details and email.`}),p.jsx(u,{value:`password`,children:`Change your password here.`}),p.jsx(u,{value:`team`,children:`Invite and manage team members.`})]})},g={name:`Default`,render:()=>p.jsxs(f,{defaultValue:`account`,style:{width:360},children:[p.jsxs(r,{children:[p.jsx(i,{value:`account`,children:`Account`}),p.jsx(i,{value:`password`,children:`Password`}),p.jsx(i,{value:`team`,children:`Team`})]}),p.jsx(u,{value:`account`,children:`Manage your account details and email.`}),p.jsx(u,{value:`password`,children:`Change your password here.`}),p.jsx(u,{value:`team`,children:`Invite and manage team members.`})]})},_={name:`With Icons`,render:()=>p.jsxs(f,{defaultValue:`account`,style:{width:400},children:[p.jsxs(r,{children:[p.jsx(i,{value:`account`,icon:c,children:`Account`}),p.jsx(i,{value:`password`,icon:t,children:`Password`}),p.jsx(i,{value:`team`,icon:s,children:`Team`})]}),p.jsx(u,{value:`account`,children:`Manage your account details and email.`}),p.jsx(u,{value:`password`,children:`Change your password here.`}),p.jsx(u,{value:`team`,children:`Invite and manage team members.`})]})},v={name:`Vertical`,render:()=>p.jsxs(f,{defaultValue:`account`,orientation:`vertical`,style:{width:420},children:[p.jsxs(r,{children:[p.jsx(i,{value:`account`,children:`Account`}),p.jsx(i,{value:`password`,children:`Password`}),p.jsx(i,{value:`team`,children:`Team`})]}),p.jsx(u,{value:`account`,children:`Manage your account details and email.`}),p.jsx(u,{value:`password`,children:`Change your password here.`}),p.jsx(u,{value:`team`,children:`Invite and manage team members.`})]})},y={name:`Many Tabs (scroll)`,render:()=>p.jsxs(f,{defaultValue:`tab-1`,style:{width:320},children:[p.jsx(r,{children:Array.from({length:12},(n,d)=>`tab-${d+1}`).map((n,d)=>p.jsxs(i,{value:n,children:[`Section `,d+1]},n))}),Array.from({length:12},(n,d)=>`tab-${d+1}`).map((n,d)=>p.jsxs(u,{value:n,children:[`Content for section `,d+1,`.`]},n))]})},b={name:`Disabled Tab`,render:()=>p.jsxs(f,{defaultValue:`account`,style:{width:360},children:[p.jsxs(r,{children:[p.jsx(i,{value:`account`,children:`Account`}),p.jsx(i,{value:`password`,disabled:!0,children:`Password`}),p.jsx(i,{value:`team`,children:`Team`})]}),p.jsx(u,{value:`account`,children:`Manage your account details and email.`}),p.jsx(u,{value:`password`,children:`Change your password here.`}),p.jsx(u,{value:`team`,children:`Invite and manage team members.`})]})},x=[`Playground`,`Default`,`WithIcons`,`Vertical`,`ManyTabs`,`DisabledTab`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    orientation: 'horizontal',
    activationMode: 'automatic',
  },
  render: (args) => (
    <Tabs defaultValue="account" {...args} style={{ width: 360 }}>
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your account details and email.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="team">Invite and manage team members.</TabsContent>
    </Tabs>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  render: () => (
    <Tabs defaultValue="account" style={{ width: 360 }}>
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your account details and email.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="team">Invite and manage team members.</TabsContent>
    </Tabs>
  ),
}`,...g.parameters?.docs?.source},description:{story:`The default horizontal "line" treatment — the active tab is underlined with
the foreground color, inactive tabs sit muted.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'With Icons',
  render: () => (
    <Tabs defaultValue="account" style={{ width: 400 }}>
      <TabsList>
        <TabsTrigger value="account" icon={User}>
          Account
        </TabsTrigger>
        <TabsTrigger value="password" icon={Lock}>
          Password
        </TabsTrigger>
        <TabsTrigger value="team" icon={Users}>
          Team
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your account details and email.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="team">Invite and manage team members.</TabsContent>
    </Tabs>
  ),
}`,..._.parameters?.docs?.source},description:{story:"A leading icon can be injected into each tab via the `icon` prop (a Lucide\ncomponent). The icon is `aria-hidden`, so the tab's accessible name stays the\nlabel text.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Vertical',
  render: () => (
    <Tabs defaultValue="account" orientation="vertical" style={{ width: 420 }}>
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your account details and email.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="team">Invite and manage team members.</TabsContent>
    </Tabs>
  ),
}`,...v.parameters?.docs?.source},description:{story:`Vertical orientation places the tablist beside the panels; arrow keys move
Up/Down. The active indicator shifts to the trailing edge of the list.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Many Tabs (scroll)',
  render: () => (
    <Tabs defaultValue="tab-1" style={{ width: 320 }}>
      <TabsList>
        {Array.from({ length: 12 }, (_, i) => \`tab-\${i + 1}\`).map((value, i) => (
          <TabsTrigger key={value} value={value}>
            Section {i + 1}
          </TabsTrigger>
        ))}
      </TabsList>
      {Array.from({ length: 12 }, (_, i) => \`tab-\${i + 1}\`).map((value, i) => (
        <TabsContent key={value} value={value}>
          Content for section {i + 1}.
        </TabsContent>
      ))}
    </Tabs>
  ),
}`,...y.parameters?.docs?.source},description:{story:`When the tabs exceed the container width they scroll horizontally (the
scrollbar is hidden — scroll via trackpad / touch / Shift+wheel). Selecting a
tab that is off-screen scrolls it into view. The active indicator tracks the
selected tab as the list scrolls.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Disabled Tab',
  render: () => (
    <Tabs defaultValue="account" style={{ width: 360 }}>
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password" disabled>
          Password
        </TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your account details and email.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="team">Invite and manage team members.</TabsContent>
    </Tabs>
  ),
}`,...b.parameters?.docs?.source},description:{story:`A disabled tab is skipped by keyboard navigation and cannot be activated.`,...b.parameters?.docs?.description}}}})))()}S();export{g as Default,b as DisabledTab,y as ManyTabs,h as Playground,v as Vertical,_ as WithIcons,x as __namedExportsOrder,m as default};