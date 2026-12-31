import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as i}from"./iframe-BQh3MoqW.js";import{n as e,r,t}from"./Radio-D3obXmD8.js";var a,o,s,c,l,u,d,f,p,m;function h(){return(h=n((()=>{r(),a=i(),o={title:`Components/lv1/Radio`,component:t,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{size:{description:`Size of the radio button.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},label:{description:`Label text displayed next to the radio. Automatically associates via id.`,control:`text`,table:{type:{summary:`ReactNode`}}},value:{description:`The value of the radio item.`,control:`text`,table:{type:{summary:`string`}}},isError:{description:`Displays the radio in an error state with error border and ring.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{description:`Disables the radio and applies disabled styling.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}}},s={name:`Playground`,args:{size:`md`,label:`Option A`,value:`a`},decorators:[n=>a.jsx(e,{defaultValue:`a`,children:a.jsx(n,{})})]},c={name:`Sizes`,render:()=>a.jsxs(`div`,{className:`flex flex-col gap-4`,children:[a.jsx(e,{defaultValue:`sm`,children:a.jsx(t,{size:`sm`,value:`sm`,label:`Small`})}),a.jsx(e,{defaultValue:`md`,children:a.jsx(t,{size:`md`,value:`md`,label:`Medium`})}),a.jsx(e,{defaultValue:`lg`,children:a.jsx(t,{size:`lg`,value:`lg`,label:`Large`})})]})},l={name:`With Labels`,render:()=>a.jsxs(e,{defaultValue:`comfortable`,children:[a.jsx(t,{value:`default`,label:`Default`}),a.jsx(t,{value:`comfortable`,label:`Comfortable`}),a.jsx(t,{value:`compact`,label:`Compact`})]})},u={name:`Horizontal`,render:()=>a.jsxs(e,{defaultValue:`option-1`,className:`flex flex-row gap-4`,children:[a.jsx(t,{value:`option-1`,label:`Option 1`}),a.jsx(t,{value:`option-2`,label:`Option 2`}),a.jsx(t,{value:`option-3`,label:`Option 3`})]})},d={name:`Error`,render:()=>a.jsxs(e,{defaultValue:`error-selected`,isError:!0,children:[a.jsx(t,{value:`error-unselected`,label:`Unselected error`}),a.jsx(t,{value:`error-selected`,label:`Selected error`})]})},f={name:`Disabled`,render:()=>a.jsxs(e,{defaultValue:`disabled-selected`,children:[a.jsx(t,{value:`disabled-unselected`,label:`Disabled unselected`,disabled:!0}),a.jsx(t,{value:`disabled-selected`,label:`Disabled selected`,disabled:!0})]})},p={name:`Disabled with error`,render:()=>a.jsxs(e,{defaultValue:`disabled-error-selected`,isError:!0,disabled:!0,children:[a.jsx(t,{value:`disabled-error-unselected`,label:`Disabled + error, unselected`}),a.jsx(t,{value:`disabled-error-selected`,label:`Disabled + error, selected`})]})},m=[`Playground`,`Sizes`,`WithLabels`,`Horizontal`,`ErrorState`,`Disabled`,`DisabledWithError`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    size: 'md',
    label: 'Option A',
    value: 'a',
  },
  decorators: [
    (Story) => (
      <RadioGroup defaultValue="a">
        <Story />
      </RadioGroup>
    ),
  ],
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-4">
      <RadioGroup defaultValue="sm">
        <Radio size="sm" value="sm" label="Small" />
      </RadioGroup>
      <RadioGroup defaultValue="md">
        <Radio size="md" value="md" label="Medium" />
      </RadioGroup>
      <RadioGroup defaultValue="lg">
        <Radio size="lg" value="lg" label="Large" />
      </RadioGroup>
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'With Labels',
  render: () => (
    <RadioGroup defaultValue="comfortable">
      <Radio value="default" label="Default" />
      <Radio value="comfortable" label="Comfortable" />
      <Radio value="compact" label="Compact" />
    </RadioGroup>
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Horizontal',
  render: () => (
    <RadioGroup defaultValue="option-1" className="flex flex-row gap-4">
      <Radio value="option-1" label="Option 1" />
      <Radio value="option-2" label="Option 2" />
      <Radio value="option-3" label="Option 3" />
    </RadioGroup>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Error',
  render: () => (
    <RadioGroup defaultValue="error-selected" isError>
      <Radio value="error-unselected" label="Unselected error" />
      <Radio value="error-selected" label="Selected error" />
    </RadioGroup>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => (
    <RadioGroup defaultValue="disabled-selected">
      <Radio value="disabled-unselected" label="Disabled unselected" disabled />
      <Radio value="disabled-selected" label="Disabled selected" disabled />
    </RadioGroup>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Disabled with error',
  render: () => (
    <RadioGroup defaultValue="disabled-error-selected" isError disabled>
      <Radio value="disabled-error-unselected" label="Disabled + error, unselected" />
      <Radio value="disabled-error-selected" label="Disabled + error, selected" />
    </RadioGroup>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Disabled,p as DisabledWithError,d as ErrorState,u as Horizontal,s as Playground,c as Sizes,l as WithLabels,m as __namedExportsOrder,o as default};