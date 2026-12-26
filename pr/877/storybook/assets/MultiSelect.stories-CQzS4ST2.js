import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-5LzNrgL1.js";import{a as r,c as i,i as a,l as o,n as s,o as c,r as l,s as u,t as d}from"./MultiSelect-CQFy1lqU.js";import{n as f,t as p}from"./Button-ITUi180p.js";import{n as m,t as h}from"./Dialog--K_d7oA5.js";import{n as g,t as _}from"./Field-D0i1MXUt.js";function v(){let[e,t]=y.useState(!1);return b.jsxs(b.Fragment,{children:[b.jsx(p,{onClick:()=>t(!0),children:`Edit basket`}),b.jsx(h,{isOpen:e,onOpenChange:t,title:`Edit basket`,actionButton:{label:`Save`,onClick:()=>t(!1)},cancelButton:{label:`Cancel`},children:b.jsx(_,{label:`Fruits`,children:b.jsxs(d,{children:[b.jsx(i,{placeholder:`Select fruits`,searchable:!0}),b.jsx(C,{})]})})})]})}var y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{y=t(),f(),m(),g(),o(),b=n(),x=[`Apple`,`Banana`,`Blueberry`,`Cherry`,`Grape`,`Mango`,`Orange`,`Peach`],S={title:`Components/lv1/MultiSelect`,component:i,parameters:{layout:`centered`,docs:{description:{component:"Pick several values from a list. The selected values are shown as `Tag`s in the field, and the panel stays open while you pick.\n\n**MultiSelect, Combobox or TagsInput?** `Combobox` picks one value. `MultiSelect` picks several from a given list. `TagsInput` takes words typed freely.\n\nName the field with a `<Field label>` or an `aria-label`.\n\nKeyboard: ArrowDown / ArrowUp open the panel and move the highlight, Enter selects or removes it, Esc closes, Tab closes and moves on, Backspace in an empty input removes the last value. The × buttons of the tags are not in the Tab order."}}},tags:[`autodocs`],argTypes:{size:{description:`Size of the field.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},isError:{description:`Displays the field in an error state.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{description:`Shown while nothing is selected.`,control:`text`,table:{type:{summary:`string`}}},searchable:{description:`Type in the field to narrow the options.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},clearable:{description:`Show a button that removes every value.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}},decorators:[e=>b.jsx(`div`,{className:`w-80`,children:b.jsx(e,{})})]},C=()=>b.jsxs(s,{children:[b.jsx(u,{children:x.map(e=>b.jsx(r,{value:e.toLowerCase(),children:e},e))}),b.jsx(l,{children:`No results`})]}),w={name:`Playground`,args:{size:`md`,isError:!1,placeholder:`Select fruits`,searchable:!0,clearable:!0,"aria-label":`Fruits`},render:e=>b.jsxs(d,{children:[b.jsx(i,{...e}),b.jsx(C,{})]})},T={name:`Sizes`,render:()=>b.jsx(`div`,{className:`flex flex-col gap-4`,children:[`sm`,`md`,`lg`].map(e=>b.jsxs(d,{defaultValue:[`apple`,`cherry`],children:[b.jsx(i,{size:e,clearable:!0,"aria-label":`${e} multi select`}),b.jsx(C,{})]},e))})},E={name:`States`,render:()=>b.jsxs(`div`,{className:`flex flex-col gap-4`,children:[b.jsx(_,{label:`Empty`,children:b.jsxs(d,{children:[b.jsx(i,{placeholder:`Select fruits`}),b.jsx(C,{})]})}),b.jsx(_,{label:`Error`,error:`Pick at least one fruit.`,children:b.jsxs(d,{defaultValue:[`apple`],children:[b.jsx(i,{}),b.jsx(C,{})]})}),b.jsx(_,{label:`Disabled`,disabled:!0,children:b.jsxs(d,{defaultValue:[`apple`,`banana`],children:[b.jsx(i,{clearable:!0}),b.jsx(C,{})]})})]})},D={name:`Wrapping`,render:()=>b.jsx(`div`,{className:`flex flex-col gap-4`,children:[`sm`,`md`].map(e=>b.jsxs(d,{defaultValue:x.map(e=>e.toLowerCase()),children:[b.jsx(i,{size:e,clearable:!0,"aria-label":`${e} wrapping`}),b.jsx(C,{})]},e))})},O={name:`Open Content`,render:()=>b.jsxs(d,{defaultOpen:!0,defaultValue:[`apple`,`cherry`],children:[b.jsx(i,{"aria-label":`Fruits`}),b.jsxs(s,{children:[b.jsxs(u,{children:[b.jsxs(a,{children:[b.jsx(c,{children:`Pome`}),b.jsx(r,{value:`apple`,children:`Apple`}),b.jsx(r,{value:`pear`,disabled:!0,children:`Pear`})]}),b.jsxs(a,{children:[b.jsx(c,{children:`Stone`}),b.jsx(r,{value:`cherry`,children:`Cherry`}),b.jsx(r,{value:`peach`,children:`Peach`})]})]}),b.jsx(l,{children:`No results`})]})]})},k={name:`Searchable`,render:()=>b.jsx(_,{label:`Fruits`,description:`Pick up to three.`,children:b.jsxs(d,{max:3,children:[b.jsx(i,{placeholder:`Select fruits`,searchable:!0,clearable:!0}),b.jsx(C,{})]})})},A={name:`In Form`,render:()=>b.jsxs(`form`,{className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault();let t=new FormData(e.currentTarget),n=e.currentTarget.querySelector(`output`);n&&(n.textContent=`sent: ${t.getAll(`fruits`).join(`,`)}`)},children:[b.jsx(_,{label:`Fruits`,children:b.jsxs(d,{name:`fruits`,required:!0,children:[b.jsx(i,{placeholder:`Select fruits`}),b.jsx(C,{})]})}),b.jsxs(`div`,{className:`flex gap-2`,children:[b.jsx(p,{type:`submit`,children:`Submit`}),b.jsx(p,{type:`reset`,variant:`secondary`,children:`Reset`})]}),b.jsx(`output`,{})]})},j={name:`In Dialog`,render:()=>b.jsx(v,{})},M=[`Playground`,`Sizes`,`States`,`Wrapping`,`OpenContent`,`Searchable`,`InForm`,`InDialog`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    size: 'md',
    isError: false,
    placeholder: 'Select fruits',
    searchable: true,
    clearable: true,
    'aria-label': 'Fruits',
  },
  render: (args) => (
    <MultiSelect>
      <MultiSelectTrigger {...args} />
      <Panel />
    </MultiSelect>
  ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <MultiSelect key={size} defaultValue={['apple', 'cherry']}>
          <MultiSelectTrigger size={size} clearable aria-label={\`\${size} multi select\`} />
          <Panel />
        </MultiSelect>
      ))}
    </div>
  ),
}`,...T.parameters?.docs?.source},description:{story:`All size options.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'States',
  render: () => (
    <div className="flex flex-col gap-4">
      <Field label="Empty">
        <MultiSelect>
          <MultiSelectTrigger placeholder="Select fruits" />
          <Panel />
        </MultiSelect>
      </Field>
      <Field label="Error" error="Pick at least one fruit.">
        <MultiSelect defaultValue={['apple']}>
          <MultiSelectTrigger />
          <Panel />
        </MultiSelect>
      </Field>
      <Field label="Disabled" disabled>
        <MultiSelect defaultValue={['apple', 'banana']}>
          <MultiSelectTrigger clearable />
          <Panel />
        </MultiSelect>
      </Field>
    </div>
  ),
}`,...E.parameters?.docs?.source},description:{story:"Empty, error and disabled, through `Field`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Wrapping',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md'] as const).map((size) => (
        <MultiSelect key={size} defaultValue={FRUITS.map((fruit) => fruit.toLowerCase())}>
          <MultiSelectTrigger size={size} clearable aria-label={\`\${size} wrapping\`} />
          <Panel />
        </MultiSelect>
      ))}
    </div>
  ),
}`,...D.parameters?.docs?.source},description:{story:`The field grows with its tags.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Open Content',
  render: () => (
    <MultiSelect defaultOpen defaultValue={['apple', 'cherry']}>
      <MultiSelectTrigger aria-label="Fruits" />
      <MultiSelectContent>
        <MultiSelectList>
          <MultiSelectGroup>
            <MultiSelectLabel>Pome</MultiSelectLabel>
            <MultiSelectItem value="apple">Apple</MultiSelectItem>
            <MultiSelectItem value="pear" disabled>
              Pear
            </MultiSelectItem>
          </MultiSelectGroup>
          <MultiSelectGroup>
            <MultiSelectLabel>Stone</MultiSelectLabel>
            <MultiSelectItem value="cherry">Cherry</MultiSelectItem>
            <MultiSelectItem value="peach">Peach</MultiSelectItem>
          </MultiSelectGroup>
        </MultiSelectList>
        <MultiSelectEmpty>No results</MultiSelectEmpty>
      </MultiSelectContent>
    </MultiSelect>
  ),
}`,...O.parameters?.docs?.source},description:{story:"Open panel with labelled groups, selected options and a disabled one. The labels and the\nspacing already divide the groups, so there is no `MultiSelectSeparator` between them.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Searchable',
  render: () => (
    <Field label="Fruits" description="Pick up to three.">
      <MultiSelect max={3}>
        <MultiSelectTrigger placeholder="Select fruits" searchable clearable />
        <Panel />
      </MultiSelect>
    </Field>
  ),
}`,...k.parameters?.docs?.source},description:{story:"Search, a limit and the clear button, inside a `Field`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'In Form',
  render: () => (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const output = event.currentTarget.querySelector('output')
        if (output) output.textContent = \`sent: \${data.getAll('fruits').join(',')}\`
      }}
    >
      <Field label="Fruits">
        <MultiSelect name="fruits" required>
          <MultiSelectTrigger placeholder="Select fruits" />
          <Panel />
        </MultiSelect>
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Submit</Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
      <output />
    </form>
  ),
}`,...A.parameters?.docs?.source},description:{story:"A `required` field in a form. Only for the interaction spec.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'In Dialog',
  render: () => <DialogDemo />,
}`,...j.parameters?.docs?.source},description:{story:"Inside a `Dialog`. Opened by the button, so the docs page does not stack a modal.",...j.parameters?.docs?.description}}}})))()}N();export{j as InDialog,A as InForm,O as OpenContent,w as Playground,k as Searchable,T as Sizes,E as States,D as Wrapping,M as __namedExportsOrder,S as default};