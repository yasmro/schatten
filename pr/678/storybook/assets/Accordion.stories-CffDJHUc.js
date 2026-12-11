import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CwMUrJ1a.js";import{a as n,i as r,n as i,r as a,t as o}from"./Accordion-CeFJNxx1.js";function s(){return u.map(e=>(0,c.jsxs)(a,{value:e.value,children:[(0,c.jsx)(r,{children:e.question}),(0,c.jsx)(i,{children:e.answer})]},e.value))}var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),c=t(),l={title:`Components/lv1/Accordion`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{type:{description:"How many items can be open at once. `single` closes the open item when another opens; `multiple` lets items open independently.",control:`inline-radio`,options:[`single`,`multiple`],table:{type:{summary:`"single" | "multiple"`}}},collapsible:{description:'Lets the open item close when its trigger is pressed again. Only with `type="single"`.',control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{description:`Disables every item.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}}},u=[{value:`shipping`,question:`How long does shipping take?`,answer:`Orders ship within two business days and arrive in three to five days.`},{value:`returns`,question:`Can I return an item?`,answer:`You can return any unused item within 30 days for a full refund.`},{value:`support`,question:`How do I contact support?`,answer:`Write to us from the Help page. We reply within one business day.`}],d={name:`Playground`,args:{type:`single`,collapsible:!0,disabled:!1},render:e=>(0,c.jsx)(o,{...e,style:{width:400},children:(0,c.jsx)(s,{})})},f={name:`Default`,render:()=>(0,c.jsx)(o,{type:`single`,collapsible:!0,defaultValue:`shipping`,style:{width:400},children:(0,c.jsx)(s,{})})},p={name:`Multiple`,render:()=>(0,c.jsx)(o,{type:`multiple`,defaultValue:[`shipping`,`support`],style:{width:400},children:(0,c.jsx)(s,{})})},m={name:`Disabled`,render:()=>(0,c.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:32,width:400},children:[(0,c.jsxs)(o,{type:`single`,collapsible:!0,defaultValue:`shipping`,children:[(0,c.jsxs)(a,{value:`shipping`,children:[(0,c.jsx)(r,{children:`How long does shipping take?`}),(0,c.jsx)(i,{children:`Orders ship within two business days.`})]}),(0,c.jsxs)(a,{value:`returns`,disabled:!0,children:[(0,c.jsx)(r,{children:`Can I return an item? (disabled item)`}),(0,c.jsx)(i,{children:`You can return any unused item within 30 days.`})]})]}),(0,c.jsxs)(o,{type:`single`,collapsible:!0,disabled:!0,defaultValue:`shipping`,children:[(0,c.jsxs)(a,{value:`shipping`,children:[(0,c.jsx)(r,{children:`Disabled root, open item`}),(0,c.jsx)(i,{children:`The content stays readable while the root is disabled.`})]}),(0,c.jsxs)(a,{value:`returns`,children:[(0,c.jsx)(r,{children:`Disabled root, closed item`}),(0,c.jsx)(i,{children:`Hidden.`})]})]})]})},h=[`Playground`,`Default`,`Multiple`,`Disabled`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    type: 'single',
    collapsible: true,
    disabled: false
  },
  render: args => <Accordion {...args} style={{
    width: 400
  }}>
      <FaqItems />
    </Accordion>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  render: () => <Accordion type="single" collapsible defaultValue="shipping" style={{
    width: 400
  }}>
      <FaqItems />
    </Accordion>
}`,...f.parameters?.docs?.source},description:{story:'`type="single"` with `collapsible`: one item is open at a time, and the open\nitem closes when its trigger is pressed again.',...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Multiple',
  render: () => <Accordion type="multiple" defaultValue={['shipping', 'support']} style={{
    width: 400
  }}>
      <FaqItems />
    </Accordion>
}`,...p.parameters?.docs?.source},description:{story:'`type="multiple"`: items open and close independently, so several can be\nopen at once.',...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 32,
    width: 400
  }}>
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
}`,...m.parameters?.docs?.source},description:{story:"`disabled` on one item disables that item only; `disabled` on the root\ndisables every item.",...m.parameters?.docs?.description}}}})))()}g();export{f as Default,m as Disabled,p as Multiple,d as Playground,h as __namedExportsOrder,l as default};