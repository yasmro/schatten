import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-5VMqKMlV.js";import{n as r,t as i}from"./Button-CbsD-eHF.js";import{n as a,t as o}from"./Dialog-CPdkEwe2.js";import{n as s,t as c}from"./Text-D7PKfujF.js";var l,u,d;function f(){return(f=e((()=>{l=t(),a(),s(),u=n(),d=({isOpen:e,onOpenChange:t,title:n,description:r,confirmLabel:i=`OK`,cancelLabel:a=`Cancel`,variant:s=`primary`,onConfirm:d,onError:f,errorMessage:p})=>{let[m,h]=(0,l.useState)(!1),[g,_]=(0,l.useState)(!1),v=(0,l.useRef)(!1);(0,l.useEffect)(()=>{},[e,s,i]);let y=(0,l.useRef)(0),b=(0,l.useRef)(!1),x=(0,l.useRef)(null);return(0,l.useEffect)(()=>()=>{y.current+=1},[]),(0,l.useEffect)(()=>{e||(y.current+=1,v.current=!1,b.current=!1,x.current=null,h(!1),_(!1))},[e]),(0,l.useEffect)(()=>{let e=x.current;if(m){e?.focus();return}let t=e?.querySelector(`.st-dialog__cancel`);b.current&&(b.current=!1,t?.focus())},[m]),(0,u.jsx)(o,{isOpen:e,onOpenChange:t,title:n,description:r,initialFocus:`cancel`,actionButton:{label:i,variant:s,isLoading:m,onClick:async e=>{if(v.current)return;let n=e?.currentTarget;x.current=n instanceof Element?n.closest(`[role="dialog"]`):null;let r=++y.current,i=()=>r===y.current;v.current=!0,h(!0),_(!1);try{await d()}catch(e){if(!i())return;_(!0),b.current=!0,f?f(e):console.error(e);return}finally{i()&&(v.current=!1,h(!1))}i()&&t(!1)}},cancelButton:{label:a},children:g&&p&&(0,u.jsx)(c,{role:`alert`,size:`sm`,color:`error`,children:p})})},d.displayName=`ConfirmDialog`})))()}function p({openLabel:e=`Open dialog`,...t}){let[n,r]=(0,m.useState)(!1);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(i,{onClick:()=>r(!0),children:e}),(0,h.jsx)(d,{...t,isOpen:n,onOpenChange:r})]})}var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{m=t(),r(),f(),h=n(),g={title:`Components/lv2/ConfirmDialog`,component:d,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`The confirmation pattern in one component. Open state is controlled, like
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
the spinner and the close, and a rejection keeps the dialog open.`}}},argTypes:{isOpen:{description:`Controlled open state.`,control:`boolean`,table:{type:{summary:`boolean`}}},onOpenChange:{description:"Called when the dialog should open or close, including `false` after `onConfirm` finishes.",control:!1,table:{type:{summary:`(isOpen: boolean) => void`}}},title:{description:`Dialog heading. It is the accessible name of the dialog.`,control:`text`,table:{type:{summary:`string`}}},description:{description:`Supporting text below the title.`,control:`text`,table:{type:{summary:`string`}}},confirmLabel:{description:`Text of the confirm button.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`OK`}}},cancelLabel:{description:`Text of the cancel button.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`Cancel`}}},variant:{description:"Role of the confirm button: `destructive` for delete / remove.",control:`select`,options:[`primary`,`destructive`],table:{type:{summary:`"primary" | "destructive"`},defaultValue:{summary:`primary`}}},onConfirm:{description:`Runs on confirm. The dialog closes when it returns or its promise resolves; a throw or rejection keeps it open.`,control:!1,table:{type:{summary:`() => void | Promise<void>`}}},errorMessage:{description:"Shown inside the dialog as an alert when `onConfirm` fails; cleared on retry, success or close.",control:`text`,table:{type:{summary:`string`}}},onError:{description:"Called with the error when `onConfirm` throws or rejects.",control:!1,table:{type:{summary:`(error: unknown) => void`}}}}},_=e=>new Promise(t=>setTimeout(t,e)),v={name:`Playground`,args:{title:`Delete project?`,description:`This cannot be undone.`,confirmLabel:`Delete project`,cancelLabel:`Cancel`,variant:`destructive`},render:e=>{let[t,n]=(0,m.useState)(!1);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(i,{onClick:()=>n(!0),children:`Open dialog`}),(0,h.jsx)(d,{...e,isOpen:t,onOpenChange:n,onConfirm:()=>{}})]})}},y={name:`Primary`,render:()=>(0,h.jsx)(p,{title:`Publish changes?`,description:`Everyone with the link will see the new version.`,confirmLabel:`Publish`,onConfirm:()=>{}})},b={name:`Destructive`,render:()=>(0,h.jsx)(p,{title:`Delete project?`,description:`All files in this project will be removed. This cannot be undone.`,confirmLabel:`Delete project`,variant:`destructive`,onConfirm:()=>{}})},x={name:`Async`,render:()=>(0,h.jsx)(p,{title:`Delete project?`,description:`The request takes about two seconds.`,confirmLabel:`Delete project`,variant:`destructive`,onConfirm:()=>_(2e3)})},S={name:`Async (fails)`,render:()=>{let[e,t]=(0,m.useState)();return(0,h.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,h.jsx)(p,{title:`Delete project?`,description:`This request always fails, so the dialog stays open.`,confirmLabel:`Delete project`,variant:`destructive`,onConfirm:async()=>{throw await _(800),Error(`Network down`)},errorMessage:`Could not delete the project. Check your connection and try again.`,onError:e=>t(e instanceof Error?e.message:`Failed`)}),e&&(0,h.jsx)(`p`,{role:`status`,children:`Last error: ${e}`})]})}},C=[`Playground`,`Primary`,`Destructive`,`Async`,`AsyncError`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Primary',
  render: () => (
    <Demo
      title="Publish changes?"
      description="Everyone with the link will see the new version."
      confirmLabel="Publish"
      onConfirm={() => {}}
    />
  ),
}`,...y.parameters?.docs?.source},description:{story:`An ordinary confirmation. Focus starts on Cancel.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:'`variant="destructive"` for delete / remove.',...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:"A promise from `onConfirm` shows the spinner, blocks dismissal, then closes.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
          errorMessage="Could not delete the project. Check your connection and try again."
          onError={(error) => setMessage(error instanceof Error ? error.message : 'Failed')}
        />
        {message && <p role="status">{\`Last error: \${message}\`}</p>}
      </div>
    )
  },
}`,...S.parameters?.docs?.source},description:{story:"A rejection keeps the dialog open, shows `errorMessage` inside it as an alert and\ncalls `onError`, so the user can retry.",...S.parameters?.docs?.description}}}})))()}w();export{x as Async,S as AsyncError,b as Destructive,v as Playground,y as Primary,C as __namedExportsOrder,g as default};