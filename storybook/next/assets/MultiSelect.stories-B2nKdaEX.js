import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-DQguamch.js";import{a as r,c as i,i as a,l as o,n as s,o as c,r as l,s as u,t as d}from"./MultiSelect-Dys1v6g5.js";import{n as f,t as p}from"./Button-D7JcduQb.js";import{n as m,t as h}from"./Dialog-DpnFwmeO.js";import{n as g,t as _}from"./Field-DspU6Dg0.js";function v(){let[e,t]=(0,y.useState)(!1);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(p,{onClick:()=>t(!0),children:`Edit basket`}),(0,b.jsx)(h,{isOpen:e,onOpenChange:t,title:`Edit basket`,actionButton:{label:`Save`,onClick:()=>t(!1)},cancelButton:{label:`Cancel`},children:(0,b.jsx)(_,{label:`Fruits`,children:(0,b.jsxs)(d,{children:[(0,b.jsx)(i,{placeholder:`Select fruits`,searchable:!0}),(0,b.jsx)(C,{})]})})})]})}var y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{y=t(),f(),m(),g(),o(),b=n(),x=[`Apple`,`Banana`,`Blueberry`,`Cherry`,`Grape`,`Mango`,`Orange`,`Peach`],S={title:`Components/lv1/MultiSelect`,component:i,parameters:{layout:`centered`,docs:{description:{component:"Pick several values from a list. The selected values are shown as `Tag`s in the field, and the panel stays open while you pick.\n\n**MultiSelect, Combobox or TagsInput?** `Combobox` picks one value. `MultiSelect` picks several from a given list. `TagsInput` takes words typed freely.\n\nName the field with a `<Field label>` or an `aria-label`.\n\nKeyboard: ArrowDown / ArrowUp open the panel and move the highlight, Enter selects or removes it, Esc closes, Tab closes and moves on, Backspace in an empty input removes the last value. The × buttons of the tags are not in the Tab order."}}},tags:[`autodocs`],argTypes:{size:{description:`Size of the field.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},isError:{description:`Displays the field in an error state.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{description:`Shown while nothing is selected.`,control:`text`,table:{type:{summary:`string`}}},searchable:{description:`Type in the field to narrow the options.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},clearable:{description:`Show a button that removes every value.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}},decorators:[e=>(0,b.jsx)(`div`,{className:`w-80`,children:(0,b.jsx)(e,{})})]},C=()=>(0,b.jsxs)(s,{children:[(0,b.jsx)(u,{children:x.map(e=>(0,b.jsx)(r,{value:e.toLowerCase(),children:e},e))}),(0,b.jsx)(l,{children:`No results`})]}),w={name:`Playground`,args:{size:`md`,isError:!1,placeholder:`Select fruits`,searchable:!0,clearable:!0,"aria-label":`Fruits`},render:e=>(0,b.jsxs)(d,{children:[(0,b.jsx)(i,{...e}),(0,b.jsx)(C,{})]})},T={name:`Sizes`,render:()=>(0,b.jsx)(`div`,{className:`flex flex-col gap-4`,children:[`sm`,`md`,`lg`].map(e=>(0,b.jsxs)(d,{defaultValue:[`apple`,`cherry`],children:[(0,b.jsx)(i,{size:e,clearable:!0,"aria-label":`${e} multi select`}),(0,b.jsx)(C,{})]},e))})},E={name:`States`,render:()=>(0,b.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,b.jsx)(_,{label:`Empty`,children:(0,b.jsxs)(d,{children:[(0,b.jsx)(i,{placeholder:`Select fruits`}),(0,b.jsx)(C,{})]})}),(0,b.jsx)(_,{label:`Error`,error:`Pick at least one fruit.`,children:(0,b.jsxs)(d,{defaultValue:[`apple`],children:[(0,b.jsx)(i,{}),(0,b.jsx)(C,{})]})}),(0,b.jsx)(_,{label:`Disabled`,disabled:!0,children:(0,b.jsxs)(d,{defaultValue:[`apple`,`banana`],children:[(0,b.jsx)(i,{clearable:!0}),(0,b.jsx)(C,{})]})})]})},D={name:`Wrapping`,render:()=>(0,b.jsx)(`div`,{className:`flex flex-col gap-4`,children:[`sm`,`md`].map(e=>(0,b.jsxs)(d,{defaultValue:x.map(e=>e.toLowerCase()),children:[(0,b.jsx)(i,{size:e,clearable:!0,"aria-label":`${e} wrapping`}),(0,b.jsx)(C,{})]},e))})},O={name:`Open Content`,render:()=>(0,b.jsxs)(d,{defaultOpen:!0,defaultValue:[`apple`,`cherry`],children:[(0,b.jsx)(i,{"aria-label":`Fruits`}),(0,b.jsxs)(s,{children:[(0,b.jsxs)(u,{children:[(0,b.jsxs)(a,{children:[(0,b.jsx)(c,{children:`Pome`}),(0,b.jsx)(r,{value:`apple`,children:`Apple`}),(0,b.jsx)(r,{value:`pear`,disabled:!0,children:`Pear`})]}),(0,b.jsxs)(a,{children:[(0,b.jsx)(c,{children:`Stone`}),(0,b.jsx)(r,{value:`cherry`,children:`Cherry`}),(0,b.jsx)(r,{value:`peach`,children:`Peach`})]})]}),(0,b.jsx)(l,{children:`No results`})]})]})},k={name:`Searchable`,render:()=>(0,b.jsx)(_,{label:`Fruits`,description:`Pick up to three.`,children:(0,b.jsxs)(d,{max:3,children:[(0,b.jsx)(i,{placeholder:`Select fruits`,searchable:!0,clearable:!0}),(0,b.jsx)(C,{})]})})},A={name:`In Form`,render:()=>(0,b.jsxs)(`form`,{className:`flex flex-col gap-3`,onSubmit:e=>{e.preventDefault();let t=new FormData(e.currentTarget),n=e.currentTarget.querySelector(`output`);n&&(n.textContent=`sent: ${t.getAll(`fruits`).join(`,`)}`)},children:[(0,b.jsx)(_,{label:`Fruits`,children:(0,b.jsxs)(d,{name:`fruits`,required:!0,children:[(0,b.jsx)(i,{placeholder:`Select fruits`}),(0,b.jsx)(C,{})]})}),(0,b.jsxs)(`div`,{className:`flex gap-2`,children:[(0,b.jsx)(p,{type:`submit`,children:`Submit`}),(0,b.jsx)(p,{type:`reset`,variant:`secondary`,children:`Reset`})]}),(0,b.jsx)(`output`,{})]})},j={name:`In Dialog`,render:()=>(0,b.jsx)(v,{})},M=[`Playground`,`Sizes`,`States`,`Wrapping`,`OpenContent`,`Searchable`,`InForm`,`InDialog`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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