import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-Dig7tm-6.js";import{n as r,t as i}from"./Button-PsEfelZy.js";import{n as a,t as o}from"./Text-DWF4XWh5.js";import{n as s,t as c}from"./Field-CpN1RQ2t.js";import{n as l,t as u}from"./TagsInput-D9My4KUY.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{d=t(),r(),s(),a(),l(),f=n(),p={title:`Components/lv1/TagsInput`,component:u,parameters:{docs:{description:{component:`TagsInput — one field that holds a list of tags and an input. Press Enter or
type a delimiter (\`,\` by default) to turn the typed word into a \`Tag\`. Remove a
tag with its × button, or with Backspace in an empty input. The value is a
\`string[]\`.

Every tag's remove button is in the Tab order. After a tag is removed, focus
returns to the input. Enter with an empty input does not stop the form from
submitting.

A word that is not added (a duplicate, over \`maxTags\`, refused by \`validate\`)
stays in the input.`}},layout:`centered`},tags:[`autodocs`],decorators:[e=>(0,f.jsx)(`div`,{style:{width:`24rem`},children:(0,f.jsx)(e,{})})],argTypes:{value:{description:`The tags (controlled).`,control:!1,table:{type:{summary:`string[]`}}},defaultValue:{description:`The initial tags (uncontrolled). A form reset returns to it.`,control:`object`,table:{type:{summary:`string[]`}}},onValueChange:{description:`Called with the new tags when a tag is added or removed.`,control:!1,table:{type:{summary:`(value: string[]) => void`}}},delimiters:{description:`Characters that turn the typed text into a tag as soon as they are typed. Enter always does. Pasted text is split on these, a newline and a tab. The first one joins the refused words that stay in the input.`,control:`object`,table:{type:{summary:`string[]`},defaultValue:{summary:`[',']`}}},maxTags:{description:`Maximum number of tags. A tag over the limit is not added and stays in the input.`,control:`number`,table:{type:{summary:`number`}}},allowDuplicates:{description:`Allow the same tag twice.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},validate:{description:`Return false to keep a tag out.`,control:!1,table:{type:{summary:`(tag: string) => boolean`}}},onReject:{description:`Called for each tag that is not added, with the reason. The refused text stays in the input.`,control:!1,table:{type:{summary:`(tag: string, reason: 'duplicate' | 'max' | 'invalid') => void`}}},addOnBlur:{description:`Turn the typed text into a tag when the input loses focus.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`true`}}},size:{description:`Size of the field.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},isError:{description:`Displays the field in an error state.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},labels:{description:`Overrides for the English wording read out by assistive technology.`,control:!1,table:{type:{summary:`Partial<TagsInputLabels>`}}},name:{description:`Name submitted with the form data, once per tag.`,control:`text`,table:{type:{summary:`string`}}},disabled:{description:`Disables the input and the remove buttons.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},readOnly:{description:`Shows the tags without remove buttons and ignores typing.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{description:`Sets aria-required and blocks form submission while there is no tag. The typed text is never submitted.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{description:`Placeholder of the input.`,control:`text`,table:{type:{summary:`string`}}}}},m=[`sm`,`md`,`lg`],h=[`Design systems`,`Accessibility`,`Typography`,`Color`,`Motion`,`Tokens`,`Storybook`,`Playwright`],g={name:`Playground`,args:{"aria-label":`Keywords`,placeholder:`Add a keyword`,defaultValue:[`design`,`a11y`],size:`md`}},_={name:`Sizes`,render:()=>(0,f.jsx)(`div`,{className:`flex flex-col gap-4`,children:m.map(e=>(0,f.jsx)(u,{size:e,"aria-label":`Keywords ${e}`,placeholder:`Add a keyword (${e})`,defaultValue:[`design`,`a11y`]},e))})},v={name:`Wrapping`,render:()=>(0,f.jsx)(u,{"aria-label":`Keywords`,placeholder:`Add a keyword`,defaultValue:h})},y={name:`Error`,render:()=>(0,f.jsx)(c,{label:`Keywords`,error:`Add at least one keyword.`,children:(0,f.jsx)(u,{placeholder:`Add a keyword`})})},b={name:`Disabled`,render:()=>(0,f.jsx)(u,{"aria-label":`Keywords`,disabled:!0,defaultValue:[`design`,`a11y`],placeholder:`Add`})},x={name:`Read Only`,render:()=>(0,f.jsx)(u,{"aria-label":`Keywords`,readOnly:!0,defaultValue:[`design`,`a11y`]})},S={name:`In Field`,render:()=>(0,f.jsx)(c,{label:`Keywords`,description:`Press Enter or comma to add.`,children:(0,f.jsx)(u,{placeholder:`Add a keyword`,defaultValue:[`design`],maxTags:10})})},C={name:`Validation`,render:()=>{let[e,t]=(0,d.useState)([`design`]),[n,r]=(0,d.useState)(``);return(0,f.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,f.jsx)(c,{label:`Keywords`,description:`Up to 3 tags, 11 letters each.`,children:(0,f.jsx)(u,{value:e,onValueChange:e=>{t(e),r(``)},maxTags:3,validate:e=>e.length<=11,onReject:(e,t)=>r(`Not added: "${e}" (${t})`)})}),(0,f.jsx)(o,{color:`muted`,children:n||`Value: ${JSON.stringify(e)}`})]})}},w={name:`In Form`,render:()=>{let[e,t]=(0,d.useState)(null);return(0,f.jsxs)(`form`,{className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault(),t(new FormData(e.currentTarget).getAll(`keywords`).map(String))},children:[(0,f.jsx)(c,{label:`Keywords`,children:(0,f.jsx)(u,{name:`keywords`,required:!0,defaultValue:[`design`]})}),(0,f.jsxs)(`div`,{className:`flex gap-2`,children:[(0,f.jsx)(i,{type:`submit`,children:`Submit`}),(0,f.jsx)(i,{type:`reset`,variant:`secondary`,children:`Reset`})]}),(0,f.jsx)(o,{color:`muted`,children:e?`Submitted: ${JSON.stringify(e)}`:``})]})}},T=[`Playground`,`Sizes`,`Wrapping`,`ErrorState`,`Disabled`,`ReadOnly`,`InField`,`Validation`,`InForm`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    'aria-label': 'Keywords',
    placeholder: 'Add a keyword',
    defaultValue: ['design', 'a11y'],
    size: 'md',
  },
}`,...g.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-4">
      {SIZES.map((size) => (
        <TagsInput
          key={size}
          size={size}
          aria-label={\`Keywords \${size}\`}
          placeholder={\`Add a keyword (\${size})\`}
          defaultValue={['design', 'a11y']}
        />
      ))}
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`All size options side by side.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Wrapping',
  render: () => <TagsInput aria-label="Keywords" placeholder="Add a keyword" defaultValue={MANY} />,
}`,...v.parameters?.docs?.source},description:{story:`Tags wrap onto further lines and the field grows; the input keeps the rest of the last line.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Error',
  render: () => (
    <Field label="Keywords" error="Add at least one keyword.">
      <TagsInput placeholder="Add a keyword" />
    </Field>
  ),
}`,...y.parameters?.docs?.source},description:{story:"Error state, from `isError` or from a `Field`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => (
    <TagsInput aria-label="Keywords" disabled defaultValue={['design', 'a11y']} placeholder="Add" />
  ),
}`,...b.parameters?.docs?.source},description:{story:`Disabled: the tags are dimmed and the remove buttons are off.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Read Only',
  render: () => <TagsInput aria-label="Keywords" readOnly defaultValue={['design', 'a11y']} />,
}`,...x.parameters?.docs?.source},description:{story:`Read-only: the tags are shown without remove buttons.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'In Field',
  render: () => (
    <Field label="Keywords" description="Press Enter or comma to add.">
      <TagsInput placeholder="Add a keyword" defaultValue={['design']} maxTags={10} />
    </Field>
  ),
}`,...S.parameters?.docs?.source},description:{story:"Inside a `Field`: the label names the input and the tag list, and the description is read with the input.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Validation',
  render: () => {
    const [value, setValue] = useState<string[]>(['design'])
    const [note, setNote] = useState('')
    return (
      <div className="flex flex-col gap-2">
        <Field label="Keywords" description="Up to 3 tags, 11 letters each.">
          <TagsInput
            value={value}
            onValueChange={(next) => {
              setValue(next)
              setNote('')
            }}
            maxTags={3}
            validate={(tag) => tag.length <= 11}
            onReject={(tag, reason) => setNote(\`Not added: "\${tag}" (\${reason})\`)}
          />
        </Field>
        <Text color="muted">{note || \`Value: \${JSON.stringify(value)}\`}</Text>
      </div>
    )
  },
}`,...C.parameters?.docs?.source},description:{story:"Controlled, with `maxTags`, `validate` and `onReject`. Try a duplicate, a 12-letter word, or a fourth\ntag: the refused word stays in the input.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'In Form',
  render: () => {
    const [submitted, setSubmitted] = useState<string[] | null>(null)
    return (
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(new FormData(event.currentTarget).getAll('keywords').map(String))
        }}
      >
        <Field label="Keywords">
          <TagsInput name="keywords" required defaultValue={['design']} />
        </Field>
        <div className="flex gap-2">
          <Button type="submit">Submit</Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </div>
        <Text color="muted">{submitted ? \`Submitted: \${JSON.stringify(submitted)}\` : ''}</Text>
      </form>
    )
  },
}`,...w.parameters?.docs?.source},description:{story:"In a form: each tag is submitted under the same name, and `required` blocks an empty submit.",...w.parameters?.docs?.description}}}})))()}E();export{b as Disabled,y as ErrorState,S as InField,w as InForm,g as Playground,x as ReadOnly,_ as Sizes,C as Validation,v as Wrapping,T as __namedExportsOrder,p as default};