import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-C05MRQ-O.js";import{n as r,t as i}from"./Button-xVM9DIkH.js";import{n as a,t as o}from"./Dialog-BNUOV7pu.js";import{n as s,t as c}from"./Field-DS_En2nH.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./MultiSelect-BunezeRj.js";function y(){let[e,t]=(0,b.useState)(!1);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(i,{onClick:()=>t(!0),children:`Edit basket`}),(0,x.jsx)(o,{isOpen:e,onOpenChange:t,title:`Edit basket`,actionButton:{label:`Save`,onClick:()=>t(!1)},cancelButton:{label:`Cancel`},children:(0,x.jsx)(c,{label:`Fruits`,children:(0,x.jsxs)(_,{children:[(0,x.jsx)(f,{placeholder:`Select fruits`,searchable:!0}),(0,x.jsx)(w,{})]})})})]})}var b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{b=t(),r(),a(),s(),v(),x=n(),S=[`Apple`,`Banana`,`Blueberry`,`Cherry`,`Grape`,`Mango`,`Orange`,`Peach`],C={title:`Components/lv1/MultiSelect`,component:f,parameters:{layout:`centered`,docs:{description:{component:"Pick several values from a list. The selected values are shown as `Tag`s in the field, and the panel stays open while you pick.\n\n**MultiSelect, Combobox or TagsInput?** `Combobox` picks one value. `MultiSelect` picks several from a given list. `TagsInput` takes words typed freely.\n\nName the field with a `<Field label>` or an `aria-label`.\n\nKeyboard: ArrowDown / ArrowUp open the panel and move the highlight, Enter selects or removes it, Esc closes, Tab closes and moves on, Backspace in an empty input removes the last value. The × buttons of the tags are not in the Tab order."}}},tags:[`autodocs`],argTypes:{size:{description:`Size of the field.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},isError:{description:`Displays the field in an error state.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{description:`Shown while nothing is selected.`,control:`text`,table:{type:{summary:`string`}}},searchable:{description:`Type in the field to narrow the options.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},clearable:{description:`Show a button that removes every value.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}},decorators:[e=>(0,x.jsx)(`div`,{className:`w-80`,children:(0,x.jsx)(e,{})})]},w=()=>(0,x.jsxs)(p,{children:[(0,x.jsx)(g,{children:S.map(e=>(0,x.jsx)(l,{value:e.toLowerCase(),children:e},e))}),(0,x.jsx)(h,{children:`No results`})]}),T={name:`Playground`,args:{size:`md`,isError:!1,placeholder:`Select fruits`,searchable:!0,clearable:!0,"aria-label":`Fruits`},render:e=>(0,x.jsxs)(_,{children:[(0,x.jsx)(f,{...e}),(0,x.jsx)(w,{})]})},E={name:`Sizes`,render:()=>(0,x.jsx)(`div`,{className:`flex flex-col gap-4`,children:[`sm`,`md`,`lg`].map(e=>(0,x.jsxs)(_,{defaultValue:[`apple`,`cherry`],children:[(0,x.jsx)(f,{size:e,clearable:!0,"aria-label":`${e} multi select`}),(0,x.jsx)(w,{})]},e))})},D={name:`States`,render:()=>(0,x.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,x.jsx)(c,{label:`Empty`,children:(0,x.jsxs)(_,{children:[(0,x.jsx)(f,{placeholder:`Select fruits`}),(0,x.jsx)(w,{})]})}),(0,x.jsx)(c,{label:`Error`,error:`Pick at least one fruit.`,children:(0,x.jsxs)(_,{defaultValue:[`apple`],children:[(0,x.jsx)(f,{}),(0,x.jsx)(w,{})]})}),(0,x.jsx)(c,{label:`Disabled`,disabled:!0,children:(0,x.jsxs)(_,{defaultValue:[`apple`,`banana`],children:[(0,x.jsx)(f,{clearable:!0}),(0,x.jsx)(w,{})]})})]})},O={name:`Wrapping`,render:()=>(0,x.jsx)(`div`,{className:`flex flex-col gap-4`,children:[`sm`,`md`].map(e=>(0,x.jsxs)(_,{defaultValue:S.map(e=>e.toLowerCase()),children:[(0,x.jsx)(f,{size:e,clearable:!0,"aria-label":`${e} wrapping`}),(0,x.jsx)(w,{})]},e))})},k={name:`Open Content`,render:()=>(0,x.jsxs)(_,{defaultOpen:!0,defaultValue:[`apple`,`cherry`],children:[(0,x.jsx)(f,{"aria-label":`Fruits`}),(0,x.jsxs)(p,{children:[(0,x.jsxs)(g,{children:[(0,x.jsxs)(d,{children:[(0,x.jsx)(m,{children:`Pome`}),(0,x.jsx)(l,{value:`apple`,children:`Apple`}),(0,x.jsx)(l,{value:`pear`,disabled:!0,children:`Pear`})]}),(0,x.jsx)(u,{}),(0,x.jsxs)(d,{children:[(0,x.jsx)(m,{children:`Stone`}),(0,x.jsx)(l,{value:`cherry`,children:`Cherry`}),(0,x.jsx)(l,{value:`peach`,children:`Peach`})]})]}),(0,x.jsx)(h,{children:`No results`})]})]})},A={name:`Searchable`,render:()=>(0,x.jsx)(c,{label:`Fruits`,description:`Pick up to three.`,children:(0,x.jsxs)(_,{max:3,children:[(0,x.jsx)(f,{placeholder:`Select fruits`,searchable:!0,clearable:!0}),(0,x.jsx)(w,{})]})})},j={name:`In Form`,render:()=>(0,x.jsxs)(`form`,{onSubmit:e=>{e.preventDefault();let t=new FormData(e.currentTarget),n=e.currentTarget.querySelector(`output`);n&&(n.textContent=`sent: ${t.getAll(`fruits`).join(`,`)}`)},children:[(0,x.jsx)(c,{label:`Fruits`,children:(0,x.jsxs)(_,{name:`fruits`,required:!0,children:[(0,x.jsx)(f,{placeholder:`Select fruits`}),(0,x.jsx)(w,{})]})}),(0,x.jsx)(i,{type:`submit`,children:`Submit`}),(0,x.jsx)(i,{type:`reset`,variant:`secondary`,children:`Reset`}),(0,x.jsx)(`output`,{})]})},M={name:`In Dialog`,render:()=>(0,x.jsx)(y,{})},N=[`Playground`,`Sizes`,`States`,`Wrapping`,`OpenContent`,`Searchable`,`InForm`,`InDialog`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:`All size options.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:"Empty, error and disabled, through `Field`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:`The field grows with its tags.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
          <MultiSelectSeparator />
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
}`,...k.parameters?.docs?.source},description:{story:`Open panel with groups, a separator, selected options and a disabled one.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Searchable',
  render: () => (
    <Field label="Fruits" description="Pick up to three.">
      <MultiSelect max={3}>
        <MultiSelectTrigger placeholder="Select fruits" searchable clearable />
        <Panel />
      </MultiSelect>
    </Field>
  ),
}`,...A.parameters?.docs?.source},description:{story:"Search, a limit and the clear button, inside a `Field`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'In Form',
  render: () => (
    <form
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
      <Button type="submit">Submit</Button>
      <Button type="reset" variant="secondary">
        Reset
      </Button>
      <output />
    </form>
  ),
}`,...j.parameters?.docs?.source},description:{story:"A `required` field in a form. Only for the interaction spec.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'In Dialog',
  render: () => <DialogDemo />,
}`,...M.parameters?.docs?.source},description:{story:"Inside a `Dialog`. Opened by the button, so the docs page does not stack a modal.",...M.parameters?.docs?.description}}}})))()}P();export{M as InDialog,j as InForm,k as OpenContent,T as Playground,A as Searchable,E as Sizes,D as States,O as Wrapping,N as __namedExportsOrder,C as default};