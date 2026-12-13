import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-ndFRl7Jb.js";import{n,t as r}from"./Badge-CoLLCz82.js";import{n as i,t as a}from"./Checkbox-DPu9ypuc.js";import{n as o,t as s}from"./Field-lOu6GVCJ.js";import{a as c,r as l}from"./Tooltip-BLT6xOs2.js";import{n as u,t as d}from"./Input-Bruz9Cac.js";import{n as f,r as p,t as m}from"./Radio-CgxLcOZq.js";import{c as h,i as g,l as _,n as v,s as y,t as b}from"./Select-snE21oul.js";import{n as x,t as S}from"./Switch-CroSwknv.js";import{n as C,t as w}from"./Textarea-BxsY1d-7.js";var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),i(),u(),p(),_(),x(),C(),c(),o(),T=t(),E={title:`Components/lv1/Field`,component:s,parameters:{layout:`centered`},tags:[`autodocs`],decorators:[e=>(0,T.jsx)(l,{delayDuration:100,children:(0,T.jsx)(e,{})})],argTypes:{label:{description:`Label text for the field.`,control:`text`,table:{type:{summary:`ReactNode`}}},description:{description:`Description text displayed above the input.`,control:`text`,table:{type:{summary:`ReactNode`}}},tooltip:{description:`Tooltip content displayed on hover of info icon next to label.`,control:`text`,table:{type:{summary:`ReactNode`}}},error:{description:`Error message to display.`,control:`text`,table:{type:{summary:`string`}}},isError:{description:`Explicitly set error state. If not provided, derived from error prop presence.`,control:`boolean`,table:{type:{summary:`boolean`}}},required:{description:`Show required indicator (*).`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{description:`Disable the field. Propagates to child components via context.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},flexGrow:{description:`Flex grow factor for layout within FieldSet.`,control:`select`,options:[void 0,0,1],table:{type:{summary:`0 | 1`}}},flexShrink:{description:`Flex shrink factor for layout within FieldSet.`,control:`select`,options:[void 0,0,1],table:{type:{summary:`0 | 1`}}},flexBasis:{description:`Flex basis for layout within FieldSet (CSS value).`,control:`text`,table:{type:{summary:`string`}}}}},D={name:`Playground`,args:{label:`Email`,description:`We'll never share your email.`},render:e=>(0,T.jsx)(s,{...e,children:(0,T.jsx)(d,{placeholder:`you@example.com`})})},O={name:`With Input`,render:()=>(0,T.jsxs)(`div`,{className:`flex flex-col gap-6 w-80`,children:[(0,T.jsx)(s,{label:`Username`,description:`Choose a unique username.`,children:(0,T.jsx)(d,{placeholder:`johndoe`})}),(0,T.jsx)(s,{label:`Email`,required:!0,children:(0,T.jsx)(d,{type:`email`,placeholder:`you@example.com`})})]})},k={name:`With Textarea`,render:()=>(0,T.jsx)(`div`,{className:`w-80`,children:(0,T.jsx)(s,{label:`Bio`,description:`Tell us about yourself.`,children:(0,T.jsx)(w,{placeholder:`Write something...`})})})},A={name:`With Select`,render:()=>(0,T.jsx)(`div`,{className:`w-80`,children:(0,T.jsx)(s,{label:`Country`,description:`Select your country.`,children:(0,T.jsxs)(b,{children:[(0,T.jsx)(y,{children:(0,T.jsx)(h,{placeholder:`Select a country`})}),(0,T.jsxs)(v,{children:[(0,T.jsx)(g,{value:`us`,children:`United States`}),(0,T.jsx)(g,{value:`uk`,children:`United Kingdom`}),(0,T.jsx)(g,{value:`jp`,children:`Japan`})]})]})})})},j={name:`With Checkbox`,render:()=>(0,T.jsx)(`div`,{className:`w-80`,children:(0,T.jsx)(s,{label:`Interests`,description:`Select your interests.`,children:(0,T.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,T.jsx)(a,{label:`Technology`}),(0,T.jsx)(a,{label:`Design`}),(0,T.jsx)(a,{label:`Business`})]})})})},M={name:`With Switch`,render:()=>(0,T.jsx)(`div`,{className:`w-80`,children:(0,T.jsx)(s,{label:`Notifications`,description:`Enable push notifications.`,children:(0,T.jsx)(S,{})})})},N={name:`With RadioGroup`,render:()=>(0,T.jsx)(`div`,{className:`w-80`,children:(0,T.jsx)(s,{label:`Plan`,description:`Choose your subscription plan.`,children:(0,T.jsxs)(f,{defaultValue:`free`,children:[(0,T.jsx)(m,{value:`free`,label:`Free`}),(0,T.jsx)(m,{value:`pro`,label:`Pro`}),(0,T.jsx)(m,{value:`enterprise`,label:`Enterprise`})]})})})},P={name:`With Tooltip`,render:()=>(0,T.jsxs)(`div`,{className:`flex flex-col gap-6 w-80`,children:[(0,T.jsx)(s,{label:`Email`,tooltip:`Used for account recovery and important notifications.`,children:(0,T.jsx)(d,{type:`email`,placeholder:`you@example.com`})}),(0,T.jsx)(s,{label:`Password`,description:`Must be at least 8 characters.`,tooltip:`Use a mix of letters, numbers, and symbols for better security.`,required:!0,children:(0,T.jsx)(d,{type:`password`,placeholder:`Enter password`})})]})},F={name:`Error`,render:()=>(0,T.jsxs)(`div`,{className:`flex flex-col gap-6 w-80`,children:[(0,T.jsx)(s,{label:`Email`,error:`Please enter a valid email address.`,children:(0,T.jsx)(d,{type:`email`,defaultValue:`invalid-email`})}),(0,T.jsx)(s,{label:`Password`,error:`Password must be at least 8 characters.`,required:!0,children:(0,T.jsx)(d,{type:`password`,defaultValue:`123`})})]})},I={name:`Disabled`,render:()=>(0,T.jsxs)(`div`,{className:`flex flex-col gap-6 w-80`,children:[(0,T.jsx)(s,{label:`Username`,description:`This field is disabled.`,disabled:!0,children:(0,T.jsx)(d,{placeholder:`johndoe`})}),(0,T.jsx)(s,{label:`Notifications`,disabled:!0,children:(0,T.jsx)(S,{})})]})},L={name:`Required`,render:()=>(0,T.jsxs)(`div`,{className:`flex flex-col gap-6 w-80`,children:[(0,T.jsx)(s,{label:`Full Name`,required:!0,children:(0,T.jsx)(d,{placeholder:`John Doe`})}),(0,T.jsx)(s,{label:`Email`,required:!0,description:`Required field.`,children:(0,T.jsx)(d,{type:`email`,placeholder:`you@example.com`})})]})},R={name:`Label Usage Patterns`,render:()=>(0,T.jsxs)(`div`,{className:`flex flex-col gap-8 w-96`,children:[(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`h3`,{className:`text-sm font-semibold text-foreground-muted mb-3`,children:`Checkbox Group: Field.label for group, Checkbox.label for options`}),(0,T.jsx)(s,{label:`Notification settings`,description:`Select all that apply.`,children:(0,T.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,T.jsx)(a,{label:`Email notifications`}),(0,T.jsx)(a,{label:`Push notifications`}),(0,T.jsx)(a,{label:`SMS notifications`})]})})]}),(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`h3`,{className:`text-sm font-semibold text-foreground-muted mb-3`,children:`RadioGroup: Field.label for group, Radio.label for options`}),(0,T.jsx)(s,{label:`Subscription plan`,description:`Choose one plan.`,children:(0,T.jsxs)(f,{defaultValue:`free`,children:[(0,T.jsx)(m,{value:`free`,label:`Free - Basic features`}),(0,T.jsx)(m,{value:`pro`,label:`Pro - Advanced features`}),(0,T.jsx)(m,{value:`enterprise`,label:`Enterprise - Custom solutions`})]})})]}),(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`h3`,{className:`text-sm font-semibold text-foreground-muted mb-3`,children:`Switch: Field.label only (single toggle)`}),(0,T.jsx)(s,{label:`Enable dark mode`,description:`Apply dark theme to the interface.`,children:(0,T.jsx)(S,{})})]}),(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`h3`,{className:`text-sm font-semibold text-foreground-muted mb-3`,children:`Checkbox: Field.label only (single option)`}),(0,T.jsx)(s,{label:`Accept the terms`,description:`Required to continue.`,children:(0,T.jsx)(a,{})})]}),(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`h3`,{className:`text-sm font-semibold text-foreground-muted mb-3`,children:`Standalone (without Field): Use component label`}),(0,T.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,T.jsx)(a,{label:`Remember me`}),(0,T.jsx)(S,{label:`Dark mode`})]})]})]})},z={parameters:{docs:{description:{story:"Use one convention per form: mark the required fields (`required` + `requiredLabel`) or the optional ones (`optionalLabel`), whichever are fewer. The wording comes from the caller, and the badges are `aria-hidden` (required is announced through `aria-required`)."}}},name:`Required Badge`,render:()=>(0,T.jsxs)(`div`,{className:`flex flex-col gap-8 w-96`,children:[(0,T.jsx)(s,{label:`Full Name`,required:!0,children:(0,T.jsx)(d,{placeholder:`Marker (*), default`})}),(0,T.jsxs)(`div`,{className:`st-field`,children:[(0,T.jsxs)(`div`,{className:`st-field__label-row`,children:[(0,T.jsx)(`span`,{className:`st-field__label`,children:`氏名 (previous gray version)`}),(0,T.jsx)(r,{size:`sm`,"aria-hidden":`true`,children:`必須`})]}),(0,T.jsx)(d,{placeholder:`neutral badge, for comparison`})]}),(0,T.jsx)(s,{label:`氏名`,required:!0,requiredLabel:`必須`,children:(0,T.jsx)(d,{placeholder:`requiredLabel=必須 (red)`})}),(0,T.jsx)(s,{label:`Full Name`,required:!0,requiredLabel:`Required`,children:(0,T.jsx)(d,{placeholder:`requiredLabel=Required`})}),(0,T.jsx)(s,{label:`Password`,description:`Must be at least 8 characters.`,tooltip:`Use a mix of letters, numbers, and symbols.`,required:!0,requiredLabel:`必須`,children:(0,T.jsx)(d,{type:`password`,placeholder:`Enter password`})}),(0,T.jsx)(s,{label:`Email`,error:`Please enter a valid email address.`,required:!0,requiredLabel:`必須`,children:(0,T.jsx)(d,{type:`email`,defaultValue:`invalid-email`})})]})},B={parameters:{docs:{description:{story:"Use one convention per form: mark the required fields (`required` + `requiredLabel`) or the optional ones (`optionalLabel`), whichever are fewer. The wording comes from the caller, and the badges are `aria-hidden` (required is announced through `aria-required`)."}}},name:`Required and Optional Badges`,render:()=>(0,T.jsxs)(`div`,{className:`flex flex-col gap-8 w-96`,children:[(0,T.jsx)(s,{label:`氏名`,required:!0,requiredLabel:`必須`,children:(0,T.jsx)(d,{placeholder:`required (red)`})}),(0,T.jsx)(s,{label:`電話番号`,optionalLabel:`任意`,children:(0,T.jsx)(d,{type:`tel`,placeholder:`optional (neutral)`})}),(0,T.jsx)(s,{label:`Full Name`,required:!0,requiredLabel:`Required`,children:(0,T.jsx)(d,{placeholder:`required (red)`})}),(0,T.jsx)(s,{label:`Phone`,optionalLabel:`Optional`,description:`We only call about your order.`,children:(0,T.jsx)(d,{type:`tel`,placeholder:`optional (neutral)`})})]})},V=[`Playground`,`WithInput`,`WithTextarea`,`WithSelect`,`WithCheckbox`,`WithSwitch`,`WithRadioGroup`,`WithTooltip`,`ErrorState`,`Disabled`,`Required`,`LabelUsagePatterns`,`RequiredBadge`,`RequiredAndOptionalBadges`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    label: 'Email',
    description: "We'll never share your email."
  },
  render: args => <Field {...args}>
      <Input placeholder="you@example.com" />
    </Field>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'With Input',
  render: () => <div className="flex flex-col gap-6 w-80">
      <Field label="Username" description="Choose a unique username.">
        <Input placeholder="johndoe" />
      </Field>
      <Field label="Email" required>
        <Input type="email" placeholder="you@example.com" />
      </Field>
    </div>
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'With Textarea',
  render: () => <div className="w-80">
      <Field label="Bio" description="Tell us about yourself.">
        <Textarea placeholder="Write something..." />
      </Field>
    </div>
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'With Select',
  render: () => <div className="w-80">
      <Field label="Country" description="Select your country.">
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select a country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="uk">United Kingdom</SelectItem>
            <SelectItem value="jp">Japan</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'With Checkbox',
  render: () => <div className="w-80">
      <Field label="Interests" description="Select your interests.">
        <div className="flex flex-col gap-2">
          <Checkbox label="Technology" />
          <Checkbox label="Design" />
          <Checkbox label="Business" />
        </div>
      </Field>
    </div>
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'With Switch',
  render: () => <div className="w-80">
      <Field label="Notifications" description="Enable push notifications.">
        <Switch />
      </Field>
    </div>
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'With RadioGroup',
  render: () => <div className="w-80">
      <Field label="Plan" description="Choose your subscription plan.">
        <RadioGroup defaultValue="free">
          <Radio value="free" label="Free" />
          <Radio value="pro" label="Pro" />
          <Radio value="enterprise" label="Enterprise" />
        </RadioGroup>
      </Field>
    </div>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'With Tooltip',
  render: () => <div className="flex flex-col gap-6 w-80">
      <Field label="Email" tooltip="Used for account recovery and important notifications.">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Field label="Password" description="Must be at least 8 characters." tooltip="Use a mix of letters, numbers, and symbols for better security." required>
        <Input type="password" placeholder="Enter password" />
      </Field>
    </div>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Error',
  render: () => <div className="flex flex-col gap-6 w-80">
      <Field label="Email" error="Please enter a valid email address.">
        <Input type="email" defaultValue="invalid-email" />
      </Field>
      <Field label="Password" error="Password must be at least 8 characters." required>
        <Input type="password" defaultValue="123" />
      </Field>
    </div>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => <div className="flex flex-col gap-6 w-80">
      <Field label="Username" description="This field is disabled." disabled>
        <Input placeholder="johndoe" />
      </Field>
      <Field label="Notifications" disabled>
        <Switch />
      </Field>
    </div>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Required',
  render: () => <div className="flex flex-col gap-6 w-80">
      <Field label="Full Name" required>
        <Input placeholder="John Doe" />
      </Field>
      <Field label="Email" required description="Required field.">
        <Input type="email" placeholder="you@example.com" />
      </Field>
    </div>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Label Usage Patterns',
  render: () => <div className="flex flex-col gap-8 w-96">
      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          Checkbox Group: Field.label for group, Checkbox.label for options
        </h3>
        <Field label="Notification settings" description="Select all that apply.">
          <div className="flex flex-col gap-2">
            <Checkbox label="Email notifications" />
            <Checkbox label="Push notifications" />
            <Checkbox label="SMS notifications" />
          </div>
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          RadioGroup: Field.label for group, Radio.label for options
        </h3>
        <Field label="Subscription plan" description="Choose one plan.">
          <RadioGroup defaultValue="free">
            <Radio value="free" label="Free - Basic features" />
            <Radio value="pro" label="Pro - Advanced features" />
            <Radio value="enterprise" label="Enterprise - Custom solutions" />
          </RadioGroup>
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          Switch: Field.label only (single toggle)
        </h3>
        <Field label="Enable dark mode" description="Apply dark theme to the interface.">
          <Switch />
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          Checkbox: Field.label only (single option)
        </h3>
        <Field label="Accept the terms" description="Required to continue.">
          <Checkbox />
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          Standalone (without Field): Use component label
        </h3>
        <div className="flex flex-col gap-2">
          <Checkbox label="Remember me" />
          <Switch label="Dark mode" />
        </div>
      </div>
    </div>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Use one convention per form: mark the required fields (\`required\` + \`requiredLabel\`) or the optional ones (\`optionalLabel\`), whichever are fewer. The wording comes from the caller, and the badges are \`aria-hidden\` (required is announced through \`aria-required\`).'
      }
    }
  },
  name: 'Required Badge',
  render: () => <div className="flex flex-col gap-8 w-96">
      <Field label="Full Name" required>
        <Input placeholder="Marker (*), default" />
      </Field>
      {/* Reference only: the earlier gray (neutral) badge, hand-built. */}
      <div className="st-field">
        <div className="st-field__label-row">
          <span className="st-field__label">氏名 (previous gray version)</span>
          <Badge size="sm" aria-hidden="true">
            必須
          </Badge>
        </div>
        <Input placeholder="neutral badge, for comparison" />
      </div>
      <Field label="氏名" required requiredLabel="必須">
        <Input placeholder="requiredLabel=必須 (red)" />
      </Field>
      <Field label="Full Name" required requiredLabel="Required">
        <Input placeholder="requiredLabel=Required" />
      </Field>
      <Field label="Password" description="Must be at least 8 characters." tooltip="Use a mix of letters, numbers, and symbols." required requiredLabel="必須">
        <Input type="password" placeholder="Enter password" />
      </Field>
      <Field label="Email" error="Please enter a valid email address." required requiredLabel="必須">
        <Input type="email" defaultValue="invalid-email" />
      </Field>
    </div>
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Use one convention per form: mark the required fields (\`required\` + \`requiredLabel\`) or the optional ones (\`optionalLabel\`), whichever are fewer. The wording comes from the caller, and the badges are \`aria-hidden\` (required is announced through \`aria-required\`).'
      }
    }
  },
  name: 'Required and Optional Badges',
  render: () => <div className="flex flex-col gap-8 w-96">
      <Field label="氏名" required requiredLabel="必須">
        <Input placeholder="required (red)" />
      </Field>
      <Field label="電話番号" optionalLabel="任意">
        <Input type="tel" placeholder="optional (neutral)" />
      </Field>
      <Field label="Full Name" required requiredLabel="Required">
        <Input placeholder="required (red)" />
      </Field>
      <Field label="Phone" optionalLabel="Optional" description="We only call about your order.">
        <Input type="tel" placeholder="optional (neutral)" />
      </Field>
    </div>
}`,...B.parameters?.docs?.source}}}})))()}H();export{I as Disabled,F as ErrorState,R as LabelUsagePatterns,D as Playground,L as Required,B as RequiredAndOptionalBadges,z as RequiredBadge,j as WithCheckbox,O as WithInput,N as WithRadioGroup,A as WithSelect,M as WithSwitch,k as WithTextarea,P as WithTooltip,V as __namedExportsOrder,E as default};