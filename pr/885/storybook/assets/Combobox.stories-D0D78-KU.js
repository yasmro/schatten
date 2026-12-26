import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-BMIjwbQn.js";import{n as r,t as i}from"./Button-JYG7Dpz9.js";import{n as a,t as o}from"./Dialog-BQrfPS6H.js";import{n as s,t as c}from"./Field-BBPqXOJm.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,r as _,s as v,t as y,u as b}from"./Combobox-B2OXa2Db.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{x=t(),r(),a(),s(),f(),S=n(),C=[`Apple`,`Banana`,`Blueberry`,`Cherry`,`Grape`,`Mango`,`Orange`,`Peach`],w=[`Argentina`,`Australia`,`Austria`,`Belgium`,`Brazil`,`Canada`,`Chile`,`Denmark`,`Finland`,`France`,`Germany`,`Greece`,`India`,`Ireland`,`Italy`,`Japan`,`Mexico`,`Netherlands`,`Norway`,`Portugal`,`Spain`,`Sweden`,`Switzerland`,`United Kingdom`,`United States`],T={title:`Components/lv1/Combobox`,component:b,parameters:{layout:`centered`,docs:{description:{component:'Single-select dropdown with a search field inside the panel.\n\n**Combobox or Select?** Use `Select` when the options are few enough to scan at a glance. Use `Combobox` when there are too many to scan and the user needs to search them — countries, people, products.\n\nName the trigger with a `<Field label>` or an `aria-label`: `role="combobox"` does not take its name from the selected text. The panel and the listbox take the same name.\n\nKeyboard: ArrowDown / ArrowUp open the panel from the trigger. In the panel, ArrowDown / ArrowUp move the highlight, Enter selects, Esc closes, and Tab closes and returns to the trigger.'}}},tags:[`autodocs`],argTypes:{size:{description:`Size of the combobox trigger.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},isError:{description:`Displays the combobox trigger in an error state with error border and ring.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{description:`Disables the combobox and applies disabled styling.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}},decorators:[e=>S.jsx(`div`,{className:`w-56`,children:S.jsx(e,{})})]},E=()=>S.jsxs(h,{children:[S.jsx(l,{placeholder:`Search fruit`}),S.jsx(u,{children:C.map(e=>S.jsx(g,{value:e.toLowerCase(),children:e},e))}),S.jsx(_,{children:`No results`})]}),D={name:`Playground`,args:{size:`md`,isError:!1,disabled:!1,"aria-label":`Fruit`},render:e=>S.jsxs(y,{children:[S.jsx(b,{...e,children:S.jsx(d,{placeholder:`Select a fruit`})}),S.jsxs(h,{children:[S.jsx(l,{placeholder:`Search fruit`}),S.jsx(u,{children:C.map(e=>S.jsx(g,{value:e.toLowerCase(),children:e},e))}),S.jsx(_,{children:`No results`})]})]})},O={name:`Sizes`,render:()=>S.jsx(`div`,{className:`flex flex-col gap-4`,children:[`sm`,`md`,`lg`].map(e=>S.jsxs(y,{defaultValue:`apple`,children:[S.jsx(b,{size:e,"aria-label":`${e} combobox`,children:S.jsx(d,{placeholder:`Select a fruit`})}),S.jsx(E,{})]},e))})},k={name:`States`,render:()=>S.jsxs(`div`,{className:`flex flex-col gap-4`,children:[S.jsx(c,{label:`Error`,error:`Pick a fruit.`,children:S.jsxs(y,{children:[S.jsx(b,{children:S.jsx(d,{placeholder:`Select a fruit`})}),S.jsx(E,{})]})}),S.jsx(c,{label:`Disabled`,disabled:!0,children:S.jsxs(y,{defaultValue:`apple`,children:[S.jsx(b,{children:S.jsx(d,{placeholder:`Select a fruit`})}),S.jsx(E,{})]})})]})},A={name:`Open Content`,render:()=>S.jsxs(y,{defaultOpen:!0,defaultValue:`apple`,children:[S.jsx(b,{"aria-label":`Fruit`,children:S.jsx(d,{placeholder:`Select a fruit`})}),S.jsxs(h,{children:[S.jsx(l,{placeholder:`Search fruit`}),S.jsxs(u,{children:[S.jsxs(p,{children:[S.jsx(v,{children:`Pome`}),S.jsx(g,{value:`apple`,children:`Apple`}),S.jsx(g,{value:`pear`,disabled:!0,children:`Pear`})]}),S.jsx(m,{}),S.jsxs(p,{children:[S.jsx(v,{children:`Stone`}),S.jsx(g,{value:`cherry`,children:`Cherry`}),S.jsx(g,{value:`peach`,children:`Peach`})]})]}),S.jsx(_,{children:`No results`})]})]})},j={name:`Server Search`,render:function(){let[e,t]=x.useState(``),n=C.filter(t=>t.toLowerCase().startsWith(e.toLowerCase()));return S.jsxs(y,{filter:!1,onSearchChange:t,children:[S.jsx(b,{"aria-label":`Fruit`,children:S.jsx(d,{placeholder:`Select a fruit`})}),S.jsxs(h,{children:[S.jsx(l,{placeholder:`Starts with…`}),S.jsx(u,{children:n.map(e=>S.jsx(g,{value:e.toLowerCase(),children:e},e))}),S.jsx(_,{children:`No results`})]})]})}},M={name:`In Dialog`,render:function(){let[e,t]=x.useState(!1);return S.jsxs(S.Fragment,{children:[S.jsx(i,{onClick:()=>t(!0),children:`Edit address`}),S.jsx(o,{isOpen:e,onOpenChange:t,title:`Edit address`,actionButton:{label:`Save`,onClick:()=>t(!1)},cancelButton:{label:`Cancel`},children:S.jsx(c,{label:`Country`,children:S.jsxs(y,{children:[S.jsx(b,{children:S.jsx(d,{placeholder:`Select a country`})}),S.jsxs(h,{children:[S.jsx(l,{placeholder:`Search country`}),S.jsx(u,{children:w.map(e=>S.jsx(g,{value:e,children:e},e))}),S.jsx(_,{children:`No results`})]})]})})})]})}},N={name:`Required In Form`,render:function(){let[e,t]=x.useState(0);return S.jsxs(`form`,{className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault(),t(e=>e+1)},children:[S.jsx(c,{label:`Fruit`,children:S.jsxs(y,{name:`fruit`,required:!0,children:[S.jsx(b,{children:S.jsx(d,{placeholder:`Select a fruit`})}),S.jsx(E,{})]})}),S.jsx(`div`,{className:`flex gap-2`,children:S.jsx(i,{type:`submit`,children:`Submit`})}),S.jsxs(`p`,{role:`status`,"aria-label":`Submit count`,children:[`submitted: `,e]})]})}},P=[`Playground`,`Sizes`,`States`,`OpenContent`,`ServerSearch`,`InDialog`,`RequiredInForm`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    size: 'md',
    isError: false,
    disabled: false,
    'aria-label': 'Fruit',
  },
  render: (args) => (
    <Combobox>
      <ComboboxTrigger {...args}>
        <ComboboxValue placeholder="Select a fruit" />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder="Search fruit" />
        <ComboboxList>
          {FRUITS.map((fruit) => (
            <ComboboxItem key={fruit} value={fruit.toLowerCase()}>
              {fruit}
            </ComboboxItem>
          ))}
        </ComboboxList>
        <ComboboxEmpty>No results</ComboboxEmpty>
      </ComboboxContent>
    </Combobox>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Combobox key={size} defaultValue="apple">
          <ComboboxTrigger size={size} aria-label={\`\${size} combobox\`}>
            <ComboboxValue placeholder="Select a fruit" />
          </ComboboxTrigger>
          <Panel />
        </Combobox>
      ))}
    </div>
  ),
}`,...O.parameters?.docs?.source},description:{story:`All size options, with one selected value.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'States',
  render: () => (
    <div className="flex flex-col gap-4">
      <Field label="Error" error="Pick a fruit.">
        <Combobox>
          <ComboboxTrigger>
            <ComboboxValue placeholder="Select a fruit" />
          </ComboboxTrigger>
          <Panel />
        </Combobox>
      </Field>
      <Field label="Disabled" disabled>
        <Combobox defaultValue="apple">
          <ComboboxTrigger>
            <ComboboxValue placeholder="Select a fruit" />
          </ComboboxTrigger>
          <Panel />
        </Combobox>
      </Field>
    </div>
  ),
}`,...k.parameters?.docs?.source},description:{story:"Error and disabled, standalone and through `Field`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Open Content',
  render: () => (
    <Combobox defaultOpen defaultValue="apple">
      <ComboboxTrigger aria-label="Fruit">
        <ComboboxValue placeholder="Select a fruit" />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder="Search fruit" />
        <ComboboxList>
          <ComboboxGroup>
            <ComboboxLabel>Pome</ComboboxLabel>
            <ComboboxItem value="apple">Apple</ComboboxItem>
            <ComboboxItem value="pear" disabled>
              Pear
            </ComboboxItem>
          </ComboboxGroup>
          <ComboboxSeparator />
          <ComboboxGroup>
            <ComboboxLabel>Stone</ComboboxLabel>
            <ComboboxItem value="cherry">Cherry</ComboboxItem>
            <ComboboxItem value="peach">Peach</ComboboxItem>
          </ComboboxGroup>
        </ComboboxList>
        <ComboboxEmpty>No results</ComboboxEmpty>
      </ComboboxContent>
    </Combobox>
  ),
}`,...A.parameters?.docs?.source},description:{story:`Open panel with groups, a separator, a selected and a disabled option.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Server Search',
  render: function ServerSearchStory() {
    const [search, setSearch] = useState('')
    const results = FRUITS.filter((fruit) => fruit.toLowerCase().startsWith(search.toLowerCase()))
    return (
      <Combobox filter={false} onSearchChange={setSearch}>
        <ComboboxTrigger aria-label="Fruit">
          <ComboboxValue placeholder="Select a fruit" />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder="Starts with…" />
          <ComboboxList>
            {results.map((fruit) => (
              <ComboboxItem key={fruit} value={fruit.toLowerCase()}>
                {fruit}
              </ComboboxItem>
            ))}
          </ComboboxList>
          <ComboboxEmpty>No results</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
    )
  },
}`,...j.parameters?.docs?.source},description:{story:"Options fetched elsewhere: `filter={false}` plus `onSearchChange`.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'In Dialog',
  render: function InDialogStory() {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Edit address</Button>
        <Dialog
          isOpen={open}
          onOpenChange={setOpen}
          title="Edit address"
          actionButton={{ label: 'Save', onClick: () => setOpen(false) }}
          cancelButton={{ label: 'Cancel' }}
        >
          <Field label="Country">
            <Combobox>
              <ComboboxTrigger>
                <ComboboxValue placeholder="Select a country" />
              </ComboboxTrigger>
              <ComboboxContent>
                <ComboboxInput placeholder="Search country" />
                <ComboboxList>
                  {COUNTRIES.map((country) => (
                    <ComboboxItem key={country} value={country}>
                      {country}
                    </ComboboxItem>
                  ))}
                </ComboboxList>
                <ComboboxEmpty>No results</ComboboxEmpty>
              </ComboboxContent>
            </Combobox>
          </Field>
        </Dialog>
      </>
    )
  },
}`,...M.parameters?.docs?.source},description:{story:`Inside a \`Dialog\`: Esc closes the panel only, the list scrolls with the
wheel, and focus stays in the search field. Opened by the button, so the
docs page does not stack a modal on load.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
          <Combobox name="fruit" required>
            <ComboboxTrigger>
              <ComboboxValue placeholder="Select a fruit" />
            </ComboboxTrigger>
            <Panel />
          </Combobox>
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
}`,...N.parameters?.docs?.source},description:{story:`A \`required\` combobox in a form, left empty. Submitting shows what the
browser does with the hidden input: it is the control that fails
validation, and it is not focusable. Not in the VRT roster: the page is
only for the interaction spec.`,...N.parameters?.docs?.description}}}})))()}F();export{M as InDialog,A as OpenContent,D as Playground,N as RequiredInForm,j as ServerSearch,O as Sizes,k as States,P as __namedExportsOrder,T as default};