import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-D1lfEWiY.js";import{n as r,t as i}from"./Button-CjqIG2kA.js";import{n as a,t as o}from"./Checkbox-BMfg26Vg.js";import{n as s,t as c}from"./Field-D5y5oA_S.js";import{n as l,t as u}from"./Input-TdE1lmeD.js";import{n as d,r as f,t as p}from"./Radio-CnnBGuFt.js";import{c as m,i as h,l as g,n as _,s as v,t as y}from"./Select-CwUz9Adz.js";import{n as b,t as x}from"./Switch-BmcAbzSP.js";import{n as S,t as C}from"./FieldSet-_ZQrg3O-.js";import{i as w,l as T,s as E}from"./docs-ui-DmT_lyy1.js";var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{D=t(),r(),a(),s(),S(),l(),f(),g(),b(),T(),O=n(),k={title:`Patterns/Form Composition`,parameters:{layout:`fullscreen`}},A={name:`1. Field basics`,render:()=>(0,O.jsxs)(`div`,{className:`mx-auto mt-12 flex w-96 flex-col gap-4`,children:[(0,O.jsx)(E,{path:`guides/form-composition/`,children:`Form composition`}),(0,O.jsxs)(w,{children:[`The label, the description and `,(0,O.jsx)(`code`,{className:`text-xs`,children:`aria-required`}),` on the input all come from the Field.`]}),(0,O.jsx)(c,{label:`Email`,description:`Used when you sign in`,required:!0,children:(0,O.jsx)(u,{type:`email`,placeholder:`you@example.com`})})]})},j={name:`2. Error state`,render:()=>(0,O.jsxs)(`div`,{className:`mx-auto mt-12 flex w-96 flex-col gap-4`,children:[(0,O.jsxs)(w,{children:[(0,O.jsx)(`code`,{className:`text-xs`,children:`error`}),` on the Field sets`,` `,(0,O.jsx)(`code`,{className:`text-xs`,children:`aria-invalid="true"`}),` and`,` `,(0,O.jsx)(`code`,{className:`text-xs`,children:`aria-describedby`}),` on the input.`,` `,(0,O.jsxs)(`code`,{className:`text-xs`,children:[`isError=`,`{false}`]}),` on the input does not clear it.`]}),(0,O.jsx)(c,{label:`Email`,error:`Enter a valid email address`,required:!0,children:(0,O.jsx)(u,{type:`email`,defaultValue:`invalid-email`})})]})},M={name:`3. Grouping with FieldSet`,render:()=>(0,O.jsxs)(`div`,{className:`mx-auto mt-12 w-96`,children:[(0,O.jsxs)(w,{children:[`A FieldSet with a nested `,(0,O.jsx)(`code`,{className:`text-xs`,children:`direction="row"`}),` FieldSet that lays two fields side by side.`]}),(0,O.jsxs)(C,{legend:`Shipping address`,description:`Where we deliver`,children:[(0,O.jsx)(c,{label:`Street`,required:!0,children:(0,O.jsx)(u,{placeholder:`1-2-3 Minato`})}),(0,O.jsxs)(C,{direction:`row`,children:[(0,O.jsx)(c,{label:`City`,required:!0,flexGrow:1,children:(0,O.jsx)(u,{placeholder:`Minato`})}),(0,O.jsx)(c,{label:`Postal code`,required:!0,flexShrink:0,children:(0,O.jsx)(u,{placeholder:`100-0001`,className:`w-32`})})]}),(0,O.jsx)(c,{label:`Country`,children:(0,O.jsxs)(y,{defaultValue:`jp`,children:[(0,O.jsx)(v,{children:(0,O.jsx)(m,{})}),(0,O.jsxs)(_,{children:[(0,O.jsx)(h,{value:`jp`,children:`Japan`}),(0,O.jsx)(h,{value:`us`,children:`United States`})]})]})})]})]})},N={name:`4. Checkbox / Radio / Switch`,render:()=>(0,O.jsxs)(`div`,{className:`mx-auto mt-12 w-96`,children:[(0,O.jsx)(w,{children:`Several Checkboxes or Switches sit directly under a FieldSet, because each has its own label. A RadioGroup sits in one Field, which names the group.`}),(0,O.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[(0,O.jsxs)(C,{legend:`Notifications`,description:`Choose any`,children:[(0,O.jsx)(o,{label:`Email`,defaultChecked:!0}),(0,O.jsx)(o,{label:`SMS`}),(0,O.jsx)(o,{label:`Push`,defaultChecked:!0})]}),(0,O.jsx)(c,{label:`Plan`,required:!0,children:(0,O.jsxs)(d,{defaultValue:`pro`,children:[(0,O.jsx)(p,{value:`free`,label:`Free`}),(0,O.jsx)(p,{value:`pro`,label:`Pro`}),(0,O.jsx)(p,{value:`enterprise`,label:`Enterprise`})]})}),(0,O.jsxs)(C,{legend:`Display`,children:[(0,O.jsx)(x,{label:`Dark mode`}),(0,O.jsx)(x,{label:`High contrast`})]})]})]})},P={name:`5. Complete sign-up form`,render:()=>{let[e,t]=(0,D.useState)(!1),[n,r]=(0,D.useState)({});return(0,O.jsxs)(`div`,{className:`mx-auto mt-12 w-96`,children:[(0,O.jsx)(w,{children:`Submit it empty to see the errors, then filled in to see the disabled and loading states while a simulated request runs.`}),(0,O.jsxs)(`form`,{onSubmit:e=>{e.preventDefault();let n=new FormData(e.currentTarget),i=n.get(`password`),a={};n.get(`email`)||(a.email=`Email is required`),i?i!==n.get(`passwordConfirm`)&&(a.passwordConfirm=`Passwords do not match`):a.password=`Password is required`,r(a),Object.keys(a).length===0&&(t(!0),setTimeout(()=>t(!1),1200))},className:`flex flex-col gap-4`,children:[(0,O.jsx)(c,{label:`Email`,required:!0,error:n.email,children:(0,O.jsx)(u,{type:`email`,name:`email`,disabled:e})}),(0,O.jsx)(c,{label:`Password`,required:!0,error:n.password,children:(0,O.jsx)(u,{type:`password`,name:`password`,disabled:e})}),(0,O.jsx)(c,{label:`Password (confirm)`,required:!0,error:n.passwordConfirm,children:(0,O.jsx)(u,{type:`password`,name:`passwordConfirm`,disabled:e})}),(0,O.jsx)(o,{label:`I agree to the terms`,name:`agree`,disabled:e}),(0,O.jsx)(i,{type:`submit`,isLoading:e,className:`self-start`,children:`Sign up`})]})]})}},F=[`BasicField`,`FieldWithError`,`FieldSetGrouping`,`CheckboxRadioSwitch`,`CompleteSignUpForm`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: '1. Field basics',
  render: () => (
    <div className="mx-auto mt-12 flex w-96 flex-col gap-4">
      <SiteLink path="guides/form-composition/">Form composition</SiteLink>
      <Note>
        The label, the description and <code className="text-xs">aria-required</code> on the input
        all come from the Field.
      </Note>
      <Field label="Email" description="Used when you sign in" required>
        <Input type="email" placeholder="you@example.com" />
      </Field>
    </div>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '2. Error state',
  render: () => (
    <div className="mx-auto mt-12 flex w-96 flex-col gap-4">
      <Note>
        <code className="text-xs">error</code> on the Field sets{' '}
        <code className="text-xs">aria-invalid="true"</code> and{' '}
        <code className="text-xs">aria-describedby</code> on the input.{' '}
        <code className="text-xs">isError={'{false}'}</code> on the input does not clear it.
      </Note>
      <Field label="Email" error="Enter a valid email address" required>
        <Input type="email" defaultValue="invalid-email" />
      </Field>
    </div>
  ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '3. Grouping with FieldSet',
  render: () => (
    <div className="mx-auto mt-12 w-96">
      <Note>
        A FieldSet with a nested <code className="text-xs">direction="row"</code> FieldSet that lays
        two fields side by side.
      </Note>
      <FieldSet legend="Shipping address" description="Where we deliver">
        <Field label="Street" required>
          <Input placeholder="1-2-3 Minato" />
        </Field>
        <FieldSet direction="row">
          <Field label="City" required flexGrow={1}>
            <Input placeholder="Minato" />
          </Field>
          <Field label="Postal code" required flexShrink={0}>
            <Input placeholder="100-0001" className="w-32" />
          </Field>
        </FieldSet>
        <Field label="Country">
          <Select defaultValue="jp">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="jp">Japan</SelectItem>
              <SelectItem value="us">United States</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </FieldSet>
    </div>
  ),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: '4. Checkbox / Radio / Switch',
  render: () => (
    <div className="mx-auto mt-12 w-96">
      <Note>
        Several Checkboxes or Switches sit directly under a FieldSet, because each has its own
        label. A RadioGroup sits in one Field, which names the group.
      </Note>
      <div className="flex flex-col gap-8">
        {/* Checkbox owns its label — place under FieldSet, not Field */}
        <FieldSet legend="Notifications" description="Choose any">
          <Checkbox label="Email" defaultChecked />
          <Checkbox label="SMS" />
          <Checkbox label="Push" defaultChecked />
        </FieldSet>

        {/* Radio is wrapped in RadioGroup, then Field gives the group a label */}
        <Field label="Plan" required>
          <RadioGroup defaultValue="pro">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
            <Radio value="enterprise" label="Enterprise" />
          </RadioGroup>
        </Field>

        {/* Switch owns its label too */}
        <FieldSet legend="Display">
          <Switch label="Dark mode" />
          <Switch label="High contrast" />
        </FieldSet>
      </div>
    </div>
  ),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '5. Complete sign-up form',
  render: () => {
    const [submitting, setSubmitting] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      const password = data.get('password')
      const next: Record<string, string> = {}
      if (!data.get('email')) next.email = 'Email is required'
      if (!password) next.password = 'Password is required'
      else if (password !== data.get('passwordConfirm'))
        next.passwordConfirm = 'Passwords do not match'
      setErrors(next)
      if (Object.keys(next).length === 0) {
        setSubmitting(true)
        // Simulate an async request so the loading / disabled state is visible.
        setTimeout(() => setSubmitting(false), 1200)
      }
    }

    return (
      <div className="mx-auto mt-12 w-96">
        <Note>
          Submit it empty to see the errors, then filled in to see the disabled and loading states
          while a simulated request runs.
        </Note>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Email" required error={errors.email}>
            <Input type="email" name="email" disabled={submitting} />
          </Field>
          <Field label="Password" required error={errors.password}>
            <Input type="password" name="password" disabled={submitting} />
          </Field>
          <Field label="Password (confirm)" required error={errors.passwordConfirm}>
            <Input type="password" name="passwordConfirm" disabled={submitting} />
          </Field>
          <Checkbox label="I agree to the terms" name="agree" disabled={submitting} />
          <Button type="submit" isLoading={submitting} className="self-start">
            Sign up
          </Button>
        </form>
      </div>
    )
  },
}`,...P.parameters?.docs?.source}}}})))()}I();export{A as BasicField,N as CheckboxRadioSwitch,P as CompleteSignUpForm,M as FieldSetGrouping,j as FieldWithError,F as __namedExportsOrder,k as default};