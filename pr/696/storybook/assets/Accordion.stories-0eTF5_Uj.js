import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-K8y5zrP-.js";import{a as n,i as r,n as i,r as a,t as o}from"./Accordion-huHwC83C.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),s=t(),c={title:`Components/lv1/Accordion`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{type:{description:"How many items can be open at once. `single` closes the open item when another opens; `multiple` lets items open independently.",control:`inline-radio`,options:[`single`,`multiple`],table:{type:{summary:`"single" | "multiple"`}}},collapsible:{description:'Lets the open item close when its trigger is pressed again. Only with `type="single"`.',control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{description:`Disables every item.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}}},l={name:`Playground`,args:{type:`single`,collapsible:!0,disabled:!1},render:e=>(0,s.jsxs)(o,{...e,style:{width:400},children:[(0,s.jsxs)(a,{value:`shipping`,children:[(0,s.jsx)(r,{children:`How long does shipping take?`}),(0,s.jsx)(i,{children:`Orders ship within two business days and arrive in three to five days.`})]}),(0,s.jsxs)(a,{value:`returns`,children:[(0,s.jsx)(r,{children:`Can I return an item?`}),(0,s.jsx)(i,{children:`You can return any unused item within 30 days for a full refund.`})]}),(0,s.jsxs)(a,{value:`support`,children:[(0,s.jsx)(r,{children:`How do I contact support?`}),(0,s.jsx)(i,{children:`Write to us from the Help page. We reply within one business day.`})]})]})},u={name:`Default`,render:()=>(0,s.jsxs)(o,{type:`single`,collapsible:!0,defaultValue:`shipping`,style:{width:400},children:[(0,s.jsxs)(a,{value:`shipping`,children:[(0,s.jsx)(r,{children:`How long does shipping take?`}),(0,s.jsx)(i,{children:`Orders ship within two business days and arrive in three to five days.`})]}),(0,s.jsxs)(a,{value:`returns`,children:[(0,s.jsx)(r,{children:`Can I return an item?`}),(0,s.jsx)(i,{children:`You can return any unused item within 30 days for a full refund.`})]}),(0,s.jsxs)(a,{value:`support`,children:[(0,s.jsx)(r,{children:`How do I contact support?`}),(0,s.jsx)(i,{children:`Write to us from the Help page. We reply within one business day.`})]})]})},d={name:`Multiple`,render:()=>(0,s.jsxs)(o,{type:`multiple`,defaultValue:[`shipping`,`support`],style:{width:400},children:[(0,s.jsxs)(a,{value:`shipping`,children:[(0,s.jsx)(r,{children:`How long does shipping take?`}),(0,s.jsx)(i,{children:`Orders ship within two business days and arrive in three to five days.`})]}),(0,s.jsxs)(a,{value:`returns`,children:[(0,s.jsx)(r,{children:`Can I return an item?`}),(0,s.jsx)(i,{children:`You can return any unused item within 30 days for a full refund.`})]}),(0,s.jsxs)(a,{value:`support`,children:[(0,s.jsx)(r,{children:`How do I contact support?`}),(0,s.jsx)(i,{children:`Write to us from the Help page. We reply within one business day.`})]})]})},f={name:`Disabled`,render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:32,width:400},children:[(0,s.jsxs)(o,{type:`single`,collapsible:!0,defaultValue:`shipping`,children:[(0,s.jsxs)(a,{value:`shipping`,children:[(0,s.jsx)(r,{children:`How long does shipping take?`}),(0,s.jsx)(i,{children:`Orders ship within two business days.`})]}),(0,s.jsxs)(a,{value:`returns`,disabled:!0,children:[(0,s.jsx)(r,{children:`Can I return an item? (disabled item)`}),(0,s.jsx)(i,{children:`You can return any unused item within 30 days.`})]})]}),(0,s.jsxs)(o,{type:`single`,collapsible:!0,disabled:!0,defaultValue:`shipping`,children:[(0,s.jsxs)(a,{value:`shipping`,children:[(0,s.jsx)(r,{children:`Disabled root, open item`}),(0,s.jsx)(i,{children:`The content stays readable while the root is disabled.`})]}),(0,s.jsxs)(a,{value:`returns`,children:[(0,s.jsx)(r,{children:`Disabled root, closed item`}),(0,s.jsx)(i,{children:`Hidden.`})]})]})]})},p=[`Playground`,`Default`,`Multiple`,`Disabled`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    type: 'single',
    collapsible: true,
    disabled: false,
  },
  render: (args) => (
    <Accordion {...args} style={{ width: 400 }}>
      <AccordionItem value="shipping">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Orders ship within two business days and arrive in three to five days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>
          You can return any unused item within 30 days for a full refund.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>How do I contact support?</AccordionTrigger>
        <AccordionContent>
          Write to us from the Help page. We reply within one business day.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  render: () => (
    <Accordion type="single" collapsible defaultValue="shipping" style={{ width: 400 }}>
      <AccordionItem value="shipping">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Orders ship within two business days and arrive in three to five days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>
          You can return any unused item within 30 days for a full refund.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>How do I contact support?</AccordionTrigger>
        <AccordionContent>
          Write to us from the Help page. We reply within one business day.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}`,...u.parameters?.docs?.source},description:{story:'`type="single"` with `collapsible`: one item is open at a time, and the open\nitem closes when its trigger is pressed again.',...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Multiple',
  render: () => (
    <Accordion type="multiple" defaultValue={['shipping', 'support']} style={{ width: 400 }}>
      <AccordionItem value="shipping">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Orders ship within two business days and arrive in three to five days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>
          You can return any unused item within 30 days for a full refund.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>How do I contact support?</AccordionTrigger>
        <AccordionContent>
          Write to us from the Help page. We reply within one business day.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}`,...d.parameters?.docs?.source},description:{story:'`type="multiple"`: items open and close independently, so several can be\nopen at once.',...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, width: 400 }}>
      <Accordion type="single" collapsible defaultValue="shipping">
        <AccordionItem value="shipping">
          <AccordionTrigger>How long does shipping take?</AccordionTrigger>
          <AccordionContent>Orders ship within two business days.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns" disabled>
          <AccordionTrigger>Can I return an item? (disabled item)</AccordionTrigger>
          <AccordionContent>You can return any unused item within 30 days.</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion type="single" collapsible disabled defaultValue="shipping">
        <AccordionItem value="shipping">
          <AccordionTrigger>Disabled root, open item</AccordionTrigger>
          <AccordionContent>
            The content stays readable while the root is disabled.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>Disabled root, closed item</AccordionTrigger>
          <AccordionContent>Hidden.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:"`disabled` on one item disables that item only; `disabled` on the root\ndisables every item.",...f.parameters?.docs?.description}}}})))()}m();export{u as Default,f as Disabled,d as Multiple,l as Playground,p as __namedExportsOrder,c as default};