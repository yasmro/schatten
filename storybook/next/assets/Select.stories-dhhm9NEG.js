import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-BQ91BA96.js";import{n as r,t as i}from"./Button-DY0tSymw.js";import{n as a,t as o}from"./Field-DQqaAqWi.js";import{a as s,c,i as l,l as u,n as d,o as f,r as p,s as m,t as h}from"./Select-CskDMYKz.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{g=t(),r(),a(),u(),_=n(),v={title:`Components/lv1/Select`,component:m,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{size:{description:`Size of the select trigger.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},isError:{description:`Displays the select trigger in an error state with error border and ring.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{description:`Disables the select and applies disabled styling.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}},decorators:[e=>_.jsx(`div`,{className:`w-56`,children:_.jsx(e,{})})]},y={name:`Playground`,args:{size:`md`,isError:!1,disabled:!1},render:e=>_.jsxs(h,{children:[_.jsx(m,{...e,children:_.jsx(c,{placeholder:`Select a fruit`})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`}),_.jsx(l,{value:`cherry`,children:`Cherry`}),_.jsx(l,{value:`grape`,children:`Grape`}),_.jsx(l,{value:`orange`,children:`Orange`})]})]})},b={name:`Sizes`,render:()=>_.jsxs(`div`,{className:`flex flex-col gap-4`,children:[_.jsxs(h,{children:[_.jsx(m,{size:`sm`,"aria-label":`Small select`,children:_.jsx(c,{placeholder:`Small`})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`})]})]}),_.jsxs(h,{children:[_.jsx(m,{size:`md`,"aria-label":`Medium select`,children:_.jsx(c,{placeholder:`Medium`})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`})]})]}),_.jsxs(h,{children:[_.jsx(m,{size:`lg`,"aria-label":`Large select`,children:_.jsx(c,{placeholder:`Large`})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`})]})]})]})},x={name:`With Groups`,render:()=>_.jsxs(h,{children:[_.jsx(m,{"aria-label":`Food`,children:_.jsx(c,{placeholder:`Select a food`})}),_.jsxs(d,{children:[_.jsxs(p,{children:[_.jsx(s,{children:`Fruits`}),_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`}),_.jsx(l,{value:`cherry`,children:`Cherry`})]}),_.jsx(f,{}),_.jsxs(p,{children:[_.jsx(s,{children:`Vegetables`}),_.jsx(l,{value:`carrot`,children:`Carrot`}),_.jsx(l,{value:`broccoli`,children:`Broccoli`}),_.jsx(l,{value:`spinach`,children:`Spinach`})]})]})]})},S={name:`Error`,render:()=>_.jsxs(`div`,{className:`flex flex-col gap-4`,children:[_.jsxs(h,{children:[_.jsx(m,{isError:!0,"aria-label":`Error state`,children:_.jsx(c,{placeholder:`Error state`})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`})]})]}),_.jsxs(h,{defaultValue:`apple`,children:[_.jsx(m,{isError:!0,"aria-label":`Error state with value`,children:_.jsx(c,{})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`})]})]})]})},C={name:`Disabled`,render:()=>_.jsxs(`div`,{className:`flex flex-col gap-4`,children:[_.jsxs(h,{disabled:!0,children:[_.jsx(m,{"aria-label":`Disabled`,children:_.jsx(c,{placeholder:`Disabled`})}),_.jsx(d,{children:_.jsx(l,{value:`apple`,children:`Apple`})})]}),_.jsxs(h,{disabled:!0,defaultValue:`apple`,children:[_.jsx(m,{"aria-label":`Disabled with value`,children:_.jsx(c,{})}),_.jsx(d,{children:_.jsx(l,{value:`apple`,children:`Apple`})})]})]})},w={name:`Disabled with error`,render:()=>_.jsxs(`div`,{className:`flex flex-col gap-4`,children:[_.jsxs(h,{disabled:!0,children:[_.jsx(m,{isError:!0,"aria-label":`Disabled with error`,children:_.jsx(c,{placeholder:`Disabled + error`})}),_.jsx(d,{children:_.jsx(l,{value:`apple`,children:`Apple`})})]}),_.jsxs(h,{disabled:!0,defaultValue:`apple`,children:[_.jsx(m,{isError:!0,"aria-label":`Disabled error with value`,children:_.jsx(c,{})}),_.jsx(d,{children:_.jsx(l,{value:`apple`,children:`Apple`})})]})]})},T={name:`Many Items`,render:()=>{let e=Array.from({length:50},(e,t)=>`Item ${t+1}`);return _.jsxs(h,{children:[_.jsx(m,{"aria-label":`Items`,children:_.jsx(c,{placeholder:`50 items`})}),_.jsx(d,{children:e.map(e=>_.jsx(l,{value:e,children:e},e))})]})}},E={name:`Long Text`,render:()=>_.jsxs(h,{children:[_.jsx(m,{"aria-label":`Option`,children:_.jsx(c,{placeholder:`Select an option`})}),_.jsxs(d,{children:[_.jsx(l,{value:`short`,children:`Short`}),_.jsx(l,{value:`medium`,children:`A medium length option label`}),_.jsx(l,{value:`long`,children:`This is a very long option label that might cause layout issues in the dropdown`}),_.jsx(l,{value:`longer`,children:`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua`})]})]})},D={name:`Disabled Items`,render:()=>_.jsxs(h,{children:[_.jsx(m,{"aria-label":`Availability`,children:_.jsx(c,{placeholder:`Some items disabled`})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,disabled:!0,children:`Banana (sold out)`}),_.jsx(l,{value:`cherry`,children:`Cherry`}),_.jsx(l,{value:`grape`,disabled:!0,children:`Grape (sold out)`})]})]})},O={name:`Open Content (VRT)`,parameters:{layout:`padded`,docs:{disable:!0},a11y:{config:{rules:[{id:`aria-hidden-focus`,enabled:!1}]}}},render:()=>_.jsxs(h,{defaultOpen:!0,children:[_.jsx(m,{"aria-label":`Choose`,children:_.jsx(c,{placeholder:`Choose`})}),_.jsxs(d,{children:[_.jsxs(p,{children:[_.jsx(s,{children:`Fruits`}),_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`})]}),_.jsx(f,{}),_.jsxs(p,{children:[_.jsx(s,{children:`Vegetables`}),_.jsx(l,{value:`carrot`,children:`Carrot`}),_.jsx(l,{value:`broccoli`,disabled:!0,children:`Broccoli (sold out)`})]})]})]})},k={name:`Open Content Selected (VRT)`,parameters:{layout:`padded`,docs:{disable:!0},a11y:{config:{rules:[{id:`aria-hidden-focus`,enabled:!1}]}}},render:()=>_.jsxs(h,{defaultOpen:!0,defaultValue:`apple`,children:[_.jsx(m,{"aria-label":`Choose`,children:_.jsx(c,{placeholder:`Choose`})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`})]})]})},A={name:`Required In Form`,render:function(){let[e,t]=g.useState(0);return _.jsxs(`form`,{className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault(),t(e=>e+1)},children:[_.jsx(o,{label:`Fruit`,children:_.jsxs(h,{name:`fruit`,required:!0,children:[_.jsx(m,{children:_.jsx(c,{placeholder:`Select a fruit`})}),_.jsxs(d,{children:[_.jsx(l,{value:`apple`,children:`Apple`}),_.jsx(l,{value:`banana`,children:`Banana`})]})]})}),_.jsx(`div`,{className:`flex gap-2`,children:_.jsx(i,{type:`submit`,children:`Submit`})}),_.jsxs(`p`,{role:`status`,"aria-label":`Submit count`,children:[`submitted: `,e]})]})}},j=[`Playground`,`Sizes`,`WithGroups`,`ErrorState`,`Disabled`,`DisabledWithError`,`ManyItems`,`LongText`,`DisabledItems`,`OpenContent`,`OpenContentSelected`,`RequiredInForm`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    size: 'md',
    isError: false,
    disabled: false,
  },
  render: (args) => (
    <Select>
      <SelectTrigger {...args}>
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="cherry">Cherry</SelectItem>
        <SelectItem value="grape">Grape</SelectItem>
        <SelectItem value="orange">Orange</SelectItem>
      </SelectContent>
    </Select>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-4">
      {/* role="combobox" gets no accessible name from its content, so every
       * standalone trigger carries aria-label (the real-usage alternative is
       * a wrapping <Field label> — see SelectTriggerProps TSDoc) (#345). */}
      <Select>
        <SelectTrigger size="sm" aria-label="Small select">
          <SelectValue placeholder="Small" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger size="md" aria-label="Medium select">
          <SelectValue placeholder="Medium" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger size="lg" aria-label="Large select">
          <SelectValue placeholder="Large" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'With Groups',
  render: () => (
    <Select>
      <SelectTrigger aria-label="Food">
        <SelectValue placeholder="Select a food" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry">Cherry</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="broccoli">Broccoli</SelectItem>
          <SelectItem value="spinach">Spinach</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Error',
  render: () => (
    <div className="flex flex-col gap-4">
      <Select>
        <SelectTrigger isError aria-label="Error state">
          <SelectValue placeholder="Error state" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="apple">
        <SelectTrigger isError aria-label="Error state with value">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => (
    <div className="flex flex-col gap-4">
      <Select disabled>
        <SelectTrigger aria-label="Disabled">
          <SelectValue placeholder="Disabled" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled defaultValue="apple">
        <SelectTrigger aria-label="Disabled with value">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Disabled with error',
  render: () => (
    <div className="flex flex-col gap-4">
      <Select disabled>
        <SelectTrigger isError aria-label="Disabled with error">
          <SelectValue placeholder="Disabled + error" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled defaultValue="apple">
        <SelectTrigger isError aria-label="Disabled error with value">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Many Items',
  render: () => {
    const items = Array.from({ length: 50 }, (_, i) => \`Item \${i + 1}\`)
    return (
      <Select>
        <SelectTrigger aria-label="Items">
          <SelectValue placeholder="50 items" />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Long Text',
  render: () => (
    <Select>
      <SelectTrigger aria-label="Option">
        <SelectValue placeholder="Select an option" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="short">Short</SelectItem>
        <SelectItem value="medium">A medium length option label</SelectItem>
        <SelectItem value="long">
          This is a very long option label that might cause layout issues in the dropdown
        </SelectItem>
        <SelectItem value="longer">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua
        </SelectItem>
      </SelectContent>
    </Select>
  ),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Disabled Items',
  render: () => (
    <Select>
      <SelectTrigger aria-label="Availability">
        <SelectValue placeholder="Some items disabled" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana" disabled>
          Banana (sold out)
        </SelectItem>
        <SelectItem value="cherry">Cherry</SelectItem>
        <SelectItem value="grape" disabled>
          Grape (sold out)
        </SelectItem>
      </SelectContent>
    </Select>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Open Content (VRT)',
  parameters: {
    layout: 'padded',
    docs: { disable: true },
    // Known Radix behavior, not fixable from Schatten: while open, Radix
    // hides the rest of the page via aria-hidden but leaves the trigger
    // focusable (focus is trapped in the listbox, so there is no real
    // keyboard escape). Mirrors the same disable in Select.vrt.spec.ts.
    a11y: { config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] } },
  },
  render: () => (
    <Select defaultOpen>
      <SelectTrigger aria-label="Choose">
        <SelectValue placeholder="Choose" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="broccoli" disabled>
            Broccoli (sold out)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}`,...O.parameters?.docs?.source},description:{story:`Content sub-element coverage in one frame — pins \`defaultOpen\` so VRT
can capture the portaled content (label / item / separator / group /
disabled item / item-indicator) in a single screenshot.

The other stories above (Sizes / ErrorState / Disabled / …) keep
their trigger-only focus on purpose — each one verifies a specific
axis (size, error, disabled), and overloading them with content
would blur the visual diff.

Hidden from Docs (\`docs.disable: true\`) because Radix portals the
open content into \`document.body\`, which on the docs page floats
over the surrounding story descriptions and confuses readers. The
story is still mounted for the dedicated story URL — which is what
VRT targets — so this only suppresses the docs-tab rendering.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Open Content Selected (VRT)',
  parameters: {
    layout: 'padded',
    docs: { disable: true },
    // Same Radix behavior as 'Open Content (VRT)' above.
    a11y: { config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] } },
  },
  render: () => (
    <Select defaultOpen defaultValue="apple">
      <SelectTrigger aria-label="Choose">
        <SelectValue placeholder="Choose" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
      </SelectContent>
    </Select>
  ),
}`,...k.parameters?.docs?.source},description:{story:`Open panel with a selected item, so the check indicator is drawn. Pins the
check at 16px: a child selector once missed Radix's \`ItemIndicator\` span and
left it at lucide's 24px (#805).`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Required In Form',
  render: function RequiredInFormStory() {
    const [submitted, setSubmitted] = useState(0)
    return (
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted((count) => count + 1)
        }}
      >
        <Field label="Fruit">
          <Select name="fruit" required>
            <SelectTrigger>
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <div className="flex gap-2">
          <Button type="submit">Submit</Button>
        </div>
        <p role="status" aria-label="Submit count">
          submitted: {submitted}
        </p>
      </form>
    )
  },
}`,...A.parameters?.docs?.source},description:{story:`A \`required\` select in a form, left empty. Submitting shows what the browser
does with the hidden select Radix renders for form values. Not in the VRT
roster: the page is only for the interaction spec.`,...A.parameters?.docs?.description}}}})))()}M();export{C as Disabled,D as DisabledItems,w as DisabledWithError,S as ErrorState,E as LongText,T as ManyItems,O as OpenContent,k as OpenContentSelected,y as Playground,A as RequiredInForm,b as Sizes,x as WithGroups,j as __namedExportsOrder,v as default};