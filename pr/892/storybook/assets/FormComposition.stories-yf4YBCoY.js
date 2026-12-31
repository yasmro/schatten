import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N,n as e}from"./iframe-BQh3MoqW.js";import{n as f,t}from"./Button-t4bN2tae.js";import{n as a,t as o}from"./Checkbox-D01PeuCw.js";import{n as v,t as m}from"./Field-VrpldG5l.js";import{n as g,t as E}from"./Input-BM_Ld6tH.js";import{n as d,r,t as p}from"./Radio-D3obXmD8.js";import{c,i,l,n as _,s,t as y}from"./Select-DNGN0c2R.js";import{n as b,t as x}from"./Switch-B0kgqV90.js";import{n as S,t as C}from"./FieldSet-WfTLy8Su.js";import{c as w,i as T,u}from"./docs-ui-ZiYG2nsV.js";var D,O,k,A,j,M,h,P,F;function I(){return(I=n((()=>{D=N(),f(),a(),v(),S(),g(),r(),l(),b(),u(),O=e(),k={title:`Patterns/Form Composition`,parameters:{layout:`fullscreen`}},A={name:`1. Field basics`,render:()=>O.jsxs(`div`,{className:`mx-auto mt-12 flex w-96 flex-col gap-4`,children:[O.jsx(w,{path:`guides/form-composition/`,children:`Form composition`}),O.jsxs(T,{children:[`The label, the description and `,O.jsx(`code`,{className:`text-xs`,children:`aria-required`}),` on the input all come from the Field.`]}),O.jsx(m,{label:`Email`,description:`Used when you sign in`,required:!0,children:O.jsx(E,{type:`email`,placeholder:`you@example.com`})})]})},j={name:`2. Error state`,render:()=>O.jsxs(`div`,{className:`mx-auto mt-12 flex w-96 flex-col gap-4`,children:[O.jsxs(T,{children:[O.jsx(`code`,{className:`text-xs`,children:`error`}),` on the Field sets`,` `,O.jsx(`code`,{className:`text-xs`,children:`aria-invalid="true"`}),` and`,` `,O.jsx(`code`,{className:`text-xs`,children:`aria-describedby`}),` on the input.`,` `,O.jsxs(`code`,{className:`text-xs`,children:[`isError=`,`{false}`]}),` on the input does not clear it.`]}),O.jsx(m,{label:`Email`,error:`Enter a valid email address`,required:!0,children:O.jsx(E,{type:`email`,defaultValue:`invalid-email`})})]})},M={name:`3. Grouping with FieldSet`,render:()=>O.jsxs(`div`,{className:`mx-auto mt-12 w-96`,children:[O.jsxs(T,{children:[`A FieldSet with a nested `,O.jsx(`code`,{className:`text-xs`,children:`direction="row"`}),` FieldSet that lays two fields side by side.`]}),O.jsxs(C,{legend:`Shipping address`,description:`Where we deliver`,children:[O.jsx(m,{label:`Street`,required:!0,children:O.jsx(E,{placeholder:`1-2-3 Minato`})}),O.jsxs(C,{direction:`row`,children:[O.jsx(m,{label:`City`,required:!0,flexGrow:1,children:O.jsx(E,{placeholder:`Minato`})}),O.jsx(m,{label:`Postal code`,required:!0,flexShrink:0,children:O.jsx(E,{placeholder:`100-0001`,className:`w-32`})})]}),O.jsx(m,{label:`Country`,children:O.jsxs(y,{defaultValue:`jp`,children:[O.jsx(s,{children:O.jsx(c,{})}),O.jsxs(_,{children:[O.jsx(i,{value:`jp`,children:`Japan`}),O.jsx(i,{value:`us`,children:`United States`})]})]})})]})]})},h={name:`4. Checkbox / Radio / Switch`,render:()=>O.jsxs(`div`,{className:`mx-auto mt-12 w-96`,children:[O.jsx(T,{children:`Several Checkboxes or Switches sit directly under a FieldSet, because each has its own label. A RadioGroup sits in one Field, which names the group.`}),O.jsxs(`div`,{className:`flex flex-col gap-8`,children:[O.jsxs(C,{legend:`Notifications`,description:`Choose any`,children:[O.jsx(o,{label:`Email`,defaultChecked:!0}),O.jsx(o,{label:`SMS`}),O.jsx(o,{label:`Push`,defaultChecked:!0})]}),O.jsx(m,{label:`Plan`,required:!0,children:O.jsxs(d,{defaultValue:`pro`,children:[O.jsx(p,{value:`free`,label:`Free`}),O.jsx(p,{value:`pro`,label:`Pro`}),O.jsx(p,{value:`enterprise`,label:`Enterprise`})]})}),O.jsxs(C,{legend:`Display`,children:[O.jsx(x,{label:`Dark mode`}),O.jsx(x,{label:`High contrast`})]})]})]})},P={name:`5. Complete sign-up form`,render:()=>{let[n,N]=D.useState(!1),[e,f]=D.useState({});return O.jsxs(`div`,{className:`mx-auto mt-12 w-96`,children:[O.jsx(T,{children:`Submit it empty to see the errors, then filled in to see the disabled and loading states while a simulated request runs.`}),O.jsxs(`form`,{onSubmit:n=>{n.preventDefault();let e=new FormData(n.currentTarget),t=e.get(`password`),a={};e.get(`email`)||(a.email=`Email is required`),t?t!==e.get(`passwordConfirm`)&&(a.passwordConfirm=`Passwords do not match`):a.password=`Password is required`,f(a),Object.keys(a).length===0&&(N(!0),setTimeout(()=>N(!1),1200))},className:`flex flex-col gap-4`,children:[O.jsx(m,{label:`Email`,required:!0,error:e.email,children:O.jsx(E,{type:`email`,name:`email`,disabled:n})}),O.jsx(m,{label:`Password`,required:!0,error:e.password,children:O.jsx(E,{type:`password`,name:`password`,disabled:n})}),O.jsx(m,{label:`Password (confirm)`,required:!0,error:e.passwordConfirm,children:O.jsx(E,{type:`password`,name:`passwordConfirm`,disabled:n})}),O.jsx(o,{label:`I agree to the terms`,name:`agree`,disabled:n}),O.jsx(t,{type:`submit`,isLoading:n,className:`self-start`,children:`Sign up`})]})]})}},F=[`BasicField`,`FieldWithError`,`FieldSetGrouping`,`CheckboxRadioSwitch`,`CompleteSignUpForm`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}}})))()}I();export{A as BasicField,h as CheckboxRadioSwitch,P as CompleteSignUpForm,M as FieldSetGrouping,j as FieldWithError,F as __namedExportsOrder,k as default};