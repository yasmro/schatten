import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-CUg3R0C9.js";import{n as r,t as i}from"./Button-WmTrqHev.js";import{n as a,t as o}from"./Dialog-JZicLmkh.js";var s,c,l;function u(){return(u=e((()=>{s=t(),a(),c=n(),l=({isOpen:e,onOpenChange:t,title:n,description:r,confirmLabel:i=`OK`,cancelLabel:a=`Cancel`,variant:l=`primary`,onConfirm:u,onError:d})=>{let[f,p]=(0,s.useState)(!1),m=(0,s.useRef)(!1);return(0,s.useEffect)(()=>{},[e,l,i]),(0,c.jsx)(o,{isOpen:e,onOpenChange:t,title:n,description:r,initialFocus:`cancel`,actionButton:{label:i,variant:l,isLoading:f,onClick:async()=>{if(!m.current){m.current=!0,p(!0);try{await u()}catch(e){d?d(e):console.error(e);return}finally{m.current=!1,p(!1)}t(!1)}}},cancelButton:{label:a}})},l.displayName=`ConfirmDialog`})))()}function d({openLabel:e=`Open dialog`,...t}){let[n,r]=(0,f.useState)(!1);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(i,{onClick:()=>r(!0),children:e}),(0,p.jsx)(l,{...t,isOpen:n,onOpenChange:r})]})}var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{f=t(),r(),u(),p=n(),m={title:`Components/lv2/ConfirmDialog`,component:l,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`The confirmation pattern in one component. Open state is controlled, like
\`Dialog\`; any button can open it.

\`\`\`tsx
<ConfirmDialog
  isOpen={isOpen}
  onOpenChange={setIsOpen}
  title="Delete project?"
  description="This cannot be undone."
  confirmLabel="Delete project"
  variant="destructive"
  onConfirm={() => deleteProject(id)}
/>
\`\`\`

What it decides for you: focus starts on Cancel, a returned promise drives
the spinner and the close, and a rejection keeps the dialog open.`}}},argTypes:{isOpen:{description:`Controlled open state.`,control:`boolean`,table:{type:{summary:`boolean`}}},onOpenChange:{description:"Called when the dialog should open or close, including `false` after `onConfirm` finishes.",control:!1,table:{type:{summary:`(isOpen: boolean) => void`}}},title:{description:`Dialog heading. It is the accessible name of the dialog.`,control:`text`,table:{type:{summary:`string`}}},description:{description:`Supporting text below the title.`,control:`text`,table:{type:{summary:`string`}}},confirmLabel:{description:`Text of the confirm button.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`OK`}}},cancelLabel:{description:`Text of the cancel button.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`Cancel`}}},variant:{description:"Role of the confirm button: `destructive` for delete / remove.",control:`select`,options:[`primary`,`destructive`],table:{type:{summary:`"primary" | "destructive"`},defaultValue:{summary:`primary`}}},onConfirm:{description:`Runs on confirm. The dialog closes when it returns or its promise resolves; a throw or rejection keeps it open.`,control:!1,table:{type:{summary:`() => void | Promise<void>`}}},onError:{description:"Called with the error when `onConfirm` throws or rejects.",control:!1,table:{type:{summary:`(error: unknown) => void`}}}}},h=e=>new Promise(t=>setTimeout(t,e)),g={name:`Playground`,args:{title:`Delete project?`,description:`This cannot be undone.`,confirmLabel:`Delete project`,cancelLabel:`Cancel`,variant:`destructive`},render:e=>{let[t,n]=(0,f.useState)(!1);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(i,{onClick:()=>n(!0),children:`Open dialog`}),(0,p.jsx)(l,{...e,isOpen:t,onOpenChange:n,onConfirm:()=>{}})]})}},_={name:`Primary`,render:()=>(0,p.jsx)(d,{title:`Publish changes?`,description:`Everyone with the link will see the new version.`,confirmLabel:`Publish`,onConfirm:()=>{}})},v={name:`Destructive`,render:()=>(0,p.jsx)(d,{title:`Delete project?`,description:`All files in this project will be removed. This cannot be undone.`,confirmLabel:`Delete project`,variant:`destructive`,onConfirm:()=>{}})},y={name:`Async`,render:()=>(0,p.jsx)(d,{title:`Delete project?`,description:`The request takes about two seconds.`,confirmLabel:`Delete project`,variant:`destructive`,onConfirm:()=>h(2e3)})},b={name:`Async (fails)`,render:()=>{let[e,t]=(0,f.useState)();return(0,p.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,p.jsx)(d,{title:`Delete project?`,description:`This request always fails, so the dialog stays open.`,confirmLabel:`Delete project`,variant:`destructive`,onConfirm:async()=>{throw await h(800),Error(`Network down`)},onError:e=>t(e instanceof Error?e.message:`Failed`)}),e&&(0,p.jsx)(`p`,{role:`status`,children:`Last error: ${e}`})]})}},x=[`Playground`,`Primary`,`Destructive`,`Async`,`AsyncError`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    title: 'Delete project?',
    description: 'This cannot be undone.',
    confirmLabel: 'Delete project',
    cancelLabel: 'Cancel',
    variant: 'destructive',
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
        <ConfirmDialog {...args} isOpen={isOpen} onOpenChange={setIsOpen} onConfirm={() => {}} />
      </>
    )
  },
}`,...g.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Primary',
  render: () => (
    <Demo
      title="Publish changes?"
      description="Everyone with the link will see the new version."
      confirmLabel="Publish"
      onConfirm={() => {}}
    />
  ),
}`,..._.parameters?.docs?.source},description:{story:`An ordinary confirmation. Focus starts on Cancel.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Destructive',
  render: () => (
    <Demo
      title="Delete project?"
      description="All files in this project will be removed. This cannot be undone."
      confirmLabel="Delete project"
      variant="destructive"
      onConfirm={() => {}}
    />
  ),
}`,...v.parameters?.docs?.source},description:{story:'`variant="destructive"` for delete / remove.',...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Async',
  render: () => (
    <Demo
      title="Delete project?"
      description="The request takes about two seconds."
      confirmLabel="Delete project"
      variant="destructive"
      onConfirm={() => wait(2000)}
    />
  ),
}`,...y.parameters?.docs?.source},description:{story:"A promise from `onConfirm` shows the spinner, blocks dismissal, then closes.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Async (fails)',
  render: () => {
    const [message, setMessage] = useState<string>()
    return (
      <div className="flex flex-col items-center gap-3">
        <Demo
          title="Delete project?"
          description="This request always fails, so the dialog stays open."
          confirmLabel="Delete project"
          variant="destructive"
          onConfirm={async () => {
            await wait(800)
            throw new Error('Network down')
          }}
          onError={(error) => setMessage(error instanceof Error ? error.message : 'Failed')}
        />
        {message && <p role="status">{\`Last error: \${message}\`}</p>}
      </div>
    )
  },
}`,...b.parameters?.docs?.source},description:{story:"A rejection keeps the dialog open and goes to `onError`, so the user can retry.",...b.parameters?.docs?.description}}}})))()}S();export{y as Async,b as AsyncError,v as Destructive,g as Playground,_ as Primary,x as __namedExportsOrder,m as default};