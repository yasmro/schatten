import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N,n as e}from"./iframe-CfM39X1m.js";import{n as i,r,t}from"./DatePicker-C8vwE8AL.js";import{n as o,t as s}from"./Button-D8sd8w07.js";import{n as c,t as l}from"./Dialog-H8wQEi3U.js";import{n as u,t as d}from"./Field-BIgevk_1.js";import{n as f,r as p,t as m}from"./day-info.fixture-BmBVM9dp.js";function h({isTimed:n=!1}){let[N,e]=_.useState(!1);return v.jsxs(v.Fragment,{children:[v.jsx(s,{onClick:()=>e(!0),children:`Open dialog`}),v.jsx(l,{isOpen:N,onOpenChange:e,title:`Schedule`,actionButton:{label:`Save`,onClick:()=>e(!1)},children:v.jsx(d,{label:`Date`,children:n?v.jsx(t,{granularity:`minute`,defaultValue:`2026-10-24T13:30`,today:`2026-10-20`}):v.jsx(t,{defaultValue:`2026-10-24`,today:`2026-10-20`})})})]})}function g({children:n}){let N=_.useRef(null);return _.useEffect(()=>{N.current?.querySelector(`[aria-haspopup="dialog"]`)?.click()},[]),v.jsx(`div`,{ref:N,className:`w-72`,children:n})}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,a,P,F,I,L,R,z,B;function V(){return(V=n((()=>{_=N(),o(),p(),c(),u(),r(),v=e(),y={title:`Components/lv2/DatePicker`,component:t,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{granularity:{description:"What the value holds: a date (`YYYY-MM-DD`), or a local date and time (`YYYY-MM-DDTHH:mm`).",control:`inline-radio`,options:[`day`,`minute`],table:{type:{summary:`"day" | "minute"`},defaultValue:{summary:`day`}}},value:{description:'The selected value (controlled), in the format of `granularity`. `""` is none.',control:`text`,table:{type:{summary:`DateValue | "", or DateTimeValue | "" at minute`}}},defaultValue:{description:"The initial value (uncontrolled), in the format of `granularity`.",control:`text`,table:{type:{summary:`DateValue | "", or DateTimeValue | "" at minute`}}},getDayInfo:{description:"Adds a description, content under the number and `data-*` attributes to single days. For larger cells, set `--st-date-calendar-cell-size` on `:root` or `.st-date-picker-panel`.",table:{type:{summary:`(date: DateValue) => DateCalendarDayInfo | undefined`}}},onVisibleMonthsChange:{description:`Fired with the months the panel shows, each time it opens and on change.`,table:{type:{summary:`(months: DateValue[]) => void`}}},onValueChange:{description:'Fired when the value changes. `""` while the inputs hold no valid value.',table:{type:{summary:`(value: DateValue | "") => void, or DateTimeValue | "" at minute`}}},name:{description:`Submits the selected value under this name.`,control:`text`,table:{type:{summary:`string`}}},size:{description:`Size of the control.`,control:`inline-radio`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},min:{description:"The earliest selectable value, in the format of `value`.",control:`text`,table:{type:{summary:`DateValue, or DateTimeValue at minute`}}},max:{description:"The latest selectable value, in the format of `value`.",control:`text`,table:{type:{summary:`DateValue, or DateTimeValue at minute`}}},isDateDisabled:{description:`Marks individual dates unavailable.`,control:!1,table:{type:{summary:`(date: DateValue) => boolean`}}},locale:{description:"BCP 47 language tag for the calendar. Typed dates stay `YYYY-MM-DD`.",control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`en-US`}}},weekStartsOn:{description:"The first column of the calendar: `0` is Sunday, `1` is Monday.",control:`select`,options:[0,1,2,3,4,5,6],table:{type:{summary:`0 | 1 | 2 | 3 | 4 | 5 | 6`},defaultValue:{summary:`0`}}},today:{description:`The date the calendar marks as today. Defaults to the local date.`,control:`text`,table:{type:{summary:`DateValue`}}},placeholder:{description:`Text shown while the input is empty.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`YYYY-MM-DD, or YYYY-MM-DD HH:mm at minute`}}},labels:{description:`Overrides for the English default labels.`,control:!1,table:{type:{summary:`DatePickerLabels`}}},inputRef:{description:`Ref to the input, e.g. to focus it after a failed validation.`,control:!1,table:{type:{summary:`Ref<HTMLInputElement>`}}},isError:{description:`Displays the error state. A Field takes precedence.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{description:`Disables the input and the calendar button.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},readOnly:{description:`Shows the value without allowing edits.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},required:{description:`Native required validation on the input.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}}},b={args:{"aria-label":`Date`,defaultValue:`2026-10-24`},render:n=>v.jsx(`div`,{className:`w-72`,children:v.jsx(t,{...n})})},x={render:()=>v.jsxs(`div`,{className:`flex w-72 flex-col gap-4`,children:[v.jsx(t,{size:`sm`,defaultValue:`2026-10-24`,"aria-label":`Small`}),v.jsx(t,{size:`md`,defaultValue:`2026-10-24`,"aria-label":`Medium`}),v.jsx(t,{size:`lg`,defaultValue:`2026-10-24`,"aria-label":`Large`}),v.jsx(i,{size:`sm`,defaultValue:{from:`2026-10-20`,to:`2026-10-24`},"aria-label":`Small range`}),v.jsx(i,{size:`md`,defaultValue:{from:`2026-10-20`,to:`2026-10-24`},"aria-label":`Medium range`}),v.jsx(i,{size:`lg`,defaultValue:{from:`2026-10-20`,to:`2026-10-24`},"aria-label":`Large range`})]})},S={render:()=>v.jsxs(`div`,{className:`grid w-[40rem] grid-cols-2 gap-4`,children:[v.jsx(t,{"aria-label":`Empty`}),v.jsx(i,{"aria-label":`Empty range`}),v.jsx(t,{isError:!0,defaultValue:`2026-10-24`,"aria-label":`Error`}),v.jsx(i,{isError:!0,defaultValue:{from:`2026-10-20`,to:`2026-10-24`},"aria-label":`Error range`}),v.jsx(t,{readOnly:!0,defaultValue:`2026-10-24`,"aria-label":`Read-only`}),v.jsx(i,{readOnly:!0,defaultValue:{from:`2026-10-20`,to:`2026-10-24`},"aria-label":`Read-only range`}),v.jsx(t,{disabled:!0,defaultValue:`2026-10-24`,"aria-label":`Disabled`}),v.jsx(i,{disabled:!0,defaultValue:{from:`2026-10-20`,to:`2026-10-24`},"aria-label":`Disabled range`})]})},C={name:`In Field`,render:()=>v.jsxs(`div`,{className:`flex w-72 flex-col gap-4`,children:[v.jsx(d,{label:`Departure`,description:`Pick a weekday.`,required:!0,children:v.jsx(t,{defaultValue:`2026-10-24`})}),v.jsx(d,{label:`Stay`,error:`Choose both dates.`,children:v.jsx(i,{defaultValue:{from:`2026-10-20`}})})]})},w={name:`In Form`,render:()=>v.jsxs(`form`,{className:`flex w-72 flex-col gap-4`,children:[v.jsx(t,{name:`date`,defaultValue:`2026-10-24`,"aria-label":`Date`}),v.jsx(i,{startName:`start`,endName:`end`,defaultValue:{from:`2026-10-20`,to:`2026-10-24`},"aria-label":`Stay`}),v.jsx(`button`,{type:`reset`,children:`Reset`})]})},T={from:`2026-10-24T09:00`,to:`2026-10-26T18:00`},E={name:`With Time`,render:()=>v.jsxs(`div`,{className:`flex w-72 flex-col gap-4`,children:[v.jsx(t,{granularity:`minute`,size:`sm`,defaultValue:`2026-10-24T13:30`,"aria-label":`Small`}),v.jsx(t,{granularity:`minute`,size:`md`,defaultValue:`2026-10-24T13:30`,"aria-label":`Medium`}),v.jsx(t,{granularity:`minute`,size:`lg`,defaultValue:`2026-10-24T13:30`,"aria-label":`Large`}),v.jsx(i,{granularity:`minute`,size:`sm`,defaultValue:T,"aria-label":`Small range`}),v.jsx(i,{granularity:`minute`,size:`md`,defaultValue:T,"aria-label":`Medium range`}),v.jsx(i,{granularity:`minute`,size:`lg`,defaultValue:T,"aria-label":`Large range`})]})},D={name:`With Time States`,render:()=>v.jsxs(`div`,{className:`grid w-[40rem] grid-cols-2 items-start gap-4`,children:[v.jsx(t,{granularity:`minute`,"aria-label":`Empty`}),v.jsx(i,{granularity:`minute`,"aria-label":`Empty range`}),v.jsx(t,{granularity:`minute`,isError:!0,defaultValue:`2026-10-24T13:30`,"aria-label":`Error`}),v.jsx(i,{granularity:`minute`,isError:!0,defaultValue:T,"aria-label":`Error range`}),v.jsx(t,{granularity:`minute`,readOnly:!0,defaultValue:`2026-10-24T13:30`,"aria-label":`Read-only`}),v.jsx(i,{granularity:`minute`,readOnly:!0,defaultValue:T,"aria-label":`Read-only range`}),v.jsx(t,{granularity:`minute`,disabled:!0,defaultValue:`2026-10-24T13:30`,"aria-label":`Disabled`}),v.jsx(i,{granularity:`minute`,disabled:!0,defaultValue:T,"aria-label":`Disabled range`}),v.jsx(d,{label:`Departure`,description:`Pick a weekday.`,required:!0,children:v.jsx(t,{granularity:`minute`,defaultValue:`2026-10-24T13:30`})}),v.jsx(d,{label:`Stay`,error:`Choose both times.`,required:!0,children:v.jsx(i,{granularity:`minute`,defaultValue:{from:`2026-10-24T09:00`}})})]})},O={name:`With Time In Form`,render:()=>v.jsxs(`form`,{className:`flex w-72 flex-col gap-4`,children:[v.jsx(t,{granularity:`minute`,name:`date`,defaultValue:`2026-10-24T13:30`,"aria-label":`Departure`}),v.jsx(i,{granularity:`minute`,startName:`start`,endName:`end`,defaultValue:{from:`2026-10-24T09:00`,to:`2026-10-24T18:00`},"aria-label":`Stay`}),v.jsx(`button`,{type:`reset`,children:`Reset`}),v.jsx(`button`,{type:`submit`,children:`Submit`})]})},k={name:`In Dialog`,render:()=>v.jsx(h,{})},A={name:`With Time In Dialog`,render:()=>v.jsx(h,{isTimed:!0})},j={layout:`padded`},M={parameters:j,render:()=>v.jsx(`div`,{className:`h-96`,children:v.jsx(g,{children:v.jsx(t,{defaultValue:`2026-10-24`,today:`2026-10-20`,"aria-label":`Date`})})})},a={name:`Open Range`,parameters:j,render:()=>v.jsx(`div`,{className:`h-96`,children:v.jsx(g,{children:v.jsx(i,{defaultValue:{from:`2026-10-20`,to:`2026-10-24`},today:`2026-10-20`,"aria-label":`Stay`})})})},P={name:`Open With Time`,parameters:j,render:()=>v.jsx(`div`,{className:`h-[28rem]`,children:v.jsx(g,{children:v.jsx(t,{granularity:`minute`,defaultValue:`2026-10-24T13:30`,today:`2026-10-20`,"aria-label":`Departure`})})})},F={name:`Open Range With Time`,parameters:j,render:()=>v.jsx(`div`,{className:`h-[28rem]`,children:v.jsx(g,{children:v.jsx(i,{granularity:`minute`,defaultValue:{from:`2026-10-24T09:00`},today:`2026-10-20`,"aria-label":`Stay`})})})},I=n=>({description:[m[n],`¥${(8e3+Number(n.slice(8))*150).toLocaleString(`en-US`)}`].filter(Boolean).join(`, `),content:`¥${(8e3+Number(n.slice(8))*150).toLocaleString(`en-US`)}`,attributes:{"data-holiday":n in m,"data-price":!0}}),L=`${f}
  .st-date-picker-panel:has([data-price]) {
    --st-date-calendar-cell-size: min(2.75rem, (100vw - 2rem - 2px) / 7);
  }
`,R={name:`Open With Day Info`,parameters:j,render:()=>v.jsxs(`div`,{className:`h-[28rem]`,children:[v.jsx(`style`,{children:L}),v.jsx(g,{children:v.jsx(t,{defaultValue:`2026-10-12`,today:`2026-10-24`,"aria-label":`Date`,getDayInfo:I})})]})},z={name:`Open Range With Day Info`,parameters:j,render:()=>v.jsxs(`div`,{className:`h-[28rem]`,children:[v.jsx(`style`,{children:L}),v.jsx(g,{children:v.jsx(i,{defaultValue:{from:`2026-10-12`,to:`2026-10-24`},today:`2026-10-24`,"aria-label":`Stay`,getDayInfo:I})})]})},B=[`Playground`,`Sizes`,`States`,`InField`,`InForm`,`WithTime`,`WithTimeStates`,`WithTimeInForm`,`InDialog`,`WithTimeInDialog`,`Open`,`OpenRange`,`OpenWithTime`,`OpenRangeWithTime`,`OpenWithDayInfo`,`OpenRangeWithDayInfo`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Date',
    defaultValue: '2026-10-24',
  },
  render: (args) => (
    <div className="w-72">
      <DatePicker {...args} />
    </div>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <DatePicker size="sm" defaultValue="2026-10-24" aria-label="Small" />
      <DatePicker size="md" defaultValue="2026-10-24" aria-label="Medium" />
      <DatePicker size="lg" defaultValue="2026-10-24" aria-label="Large" />
      <DateRangePicker
        size="sm"
        defaultValue={{ from: '2026-10-20', to: '2026-10-24' }}
        aria-label="Small range"
      />
      <DateRangePicker
        size="md"
        defaultValue={{ from: '2026-10-20', to: '2026-10-24' }}
        aria-label="Medium range"
      />
      <DateRangePicker
        size="lg"
        defaultValue={{ from: '2026-10-20', to: '2026-10-24' }}
        aria-label="Large range"
      />
    </div>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="grid w-[40rem] grid-cols-2 gap-4">
      <DatePicker aria-label="Empty" />
      <DateRangePicker aria-label="Empty range" />
      <DatePicker isError defaultValue="2026-10-24" aria-label="Error" />
      <DateRangePicker
        isError
        defaultValue={{ from: '2026-10-20', to: '2026-10-24' }}
        aria-label="Error range"
      />
      <DatePicker readOnly defaultValue="2026-10-24" aria-label="Read-only" />
      <DateRangePicker
        readOnly
        defaultValue={{ from: '2026-10-20', to: '2026-10-24' }}
        aria-label="Read-only range"
      />
      <DatePicker disabled defaultValue="2026-10-24" aria-label="Disabled" />
      <DateRangePicker
        disabled
        defaultValue={{ from: '2026-10-20', to: '2026-10-24' }}
        aria-label="Disabled range"
      />
    </div>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'In Field',
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <Field label="Departure" description="Pick a weekday." required>
        <DatePicker defaultValue="2026-10-24" />
      </Field>
      <Field label="Stay" error="Choose both dates.">
        <DateRangePicker defaultValue={{ from: '2026-10-20' }} />
      </Field>
    </div>
  ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'In Form',
  render: () => (
    <form className="flex w-72 flex-col gap-4">
      <DatePicker name="date" defaultValue="2026-10-24" aria-label="Date" />
      <DateRangePicker
        startName="start"
        endName="end"
        defaultValue={{ from: '2026-10-20', to: '2026-10-24' }}
        aria-label="Stay"
      />
      <button type="reset">Reset</button>
    </form>
  ),
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'With Time',
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <DatePicker
        granularity="minute"
        size="sm"
        defaultValue="2026-10-24T13:30"
        aria-label="Small"
      />
      <DatePicker
        granularity="minute"
        size="md"
        defaultValue="2026-10-24T13:30"
        aria-label="Medium"
      />
      <DatePicker
        granularity="minute"
        size="lg"
        defaultValue="2026-10-24T13:30"
        aria-label="Large"
      />
      <DateRangePicker
        granularity="minute"
        size="sm"
        defaultValue={timedRange}
        aria-label="Small range"
      />
      <DateRangePicker
        granularity="minute"
        size="md"
        defaultValue={timedRange}
        aria-label="Medium range"
      />
      <DateRangePicker
        granularity="minute"
        size="lg"
        defaultValue={timedRange}
        aria-label="Large range"
      />
    </div>
  ),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'With Time States',
  render: () => (
    <div className="grid w-[40rem] grid-cols-2 items-start gap-4">
      <DatePicker granularity="minute" aria-label="Empty" />
      <DateRangePicker granularity="minute" aria-label="Empty range" />
      <DatePicker granularity="minute" isError defaultValue="2026-10-24T13:30" aria-label="Error" />
      <DateRangePicker
        granularity="minute"
        isError
        defaultValue={timedRange}
        aria-label="Error range"
      />
      <DatePicker
        granularity="minute"
        readOnly
        defaultValue="2026-10-24T13:30"
        aria-label="Read-only"
      />
      <DateRangePicker
        granularity="minute"
        readOnly
        defaultValue={timedRange}
        aria-label="Read-only range"
      />
      <DatePicker
        granularity="minute"
        disabled
        defaultValue="2026-10-24T13:30"
        aria-label="Disabled"
      />
      <DateRangePicker
        granularity="minute"
        disabled
        defaultValue={timedRange}
        aria-label="Disabled range"
      />
      <Field label="Departure" description="Pick a weekday." required>
        <DatePicker granularity="minute" defaultValue="2026-10-24T13:30" />
      </Field>
      <Field label="Stay" error="Choose both times." required>
        <DateRangePicker granularity="minute" defaultValue={{ from: '2026-10-24T09:00' }} />
      </Field>
    </div>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'With Time In Form',
  render: () => (
    <form className="flex w-72 flex-col gap-4">
      <DatePicker
        granularity="minute"
        name="date"
        defaultValue="2026-10-24T13:30"
        aria-label="Departure"
      />
      <DateRangePicker
        granularity="minute"
        startName="start"
        endName="end"
        defaultValue={{ from: '2026-10-24T09:00', to: '2026-10-24T18:00' }}
        aria-label="Stay"
      />
      <button type="reset">Reset</button>
      <button type="submit">Submit</button>
    </form>
  ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'In Dialog',
  render: () => <InDialogDemo />,
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'With Time In Dialog',
  render: () => <InDialogDemo isTimed />,
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: openLayout,
  render: () => (
    <div className="h-96">
      <OpenOnMount>
        <DatePicker defaultValue="2026-10-24" today="2026-10-20" aria-label="Date" />
      </OpenOnMount>
    </div>
  ),
}`,...M.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Open Range',
  parameters: openLayout,
  render: () => (
    <div className="h-96">
      <OpenOnMount>
        <DateRangePicker
          defaultValue={{ from: '2026-10-20', to: '2026-10-24' }}
          today="2026-10-20"
          aria-label="Stay"
        />
      </OpenOnMount>
    </div>
  ),
}`,...a.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Open With Time',
  parameters: openLayout,
  render: () => (
    <div className="h-[28rem]">
      <OpenOnMount>
        <DatePicker
          granularity="minute"
          defaultValue="2026-10-24T13:30"
          today="2026-10-20"
          aria-label="Departure"
        />
      </OpenOnMount>
    </div>
  ),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Open Range With Time',
  parameters: openLayout,
  render: () => (
    <div className="h-[28rem]">
      <OpenOnMount>
        <DateRangePicker
          granularity="minute"
          defaultValue={{ from: '2026-10-24T09:00' }}
          today="2026-10-20"
          aria-label="Stay"
        />
      </OpenOnMount>
    </div>
  ),
}`,...F.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Open With Day Info',
  parameters: openLayout,
  render: () => (
    <div className="h-[28rem]">
      <style>{priceRecipe}</style>
      <OpenOnMount>
        <DatePicker
          defaultValue="2026-10-12"
          today="2026-10-24"
          aria-label="Date"
          getDayInfo={priceInfo}
        />
      </OpenOnMount>
    </div>
  ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Open Range With Day Info',
  parameters: openLayout,
  render: () => (
    <div className="h-[28rem]">
      <style>{priceRecipe}</style>
      <OpenOnMount>
        <DateRangePicker
          defaultValue={{ from: '2026-10-12', to: '2026-10-24' }}
          today="2026-10-24"
          aria-label="Stay"
          getDayInfo={priceInfo}
        />
      </OpenOnMount>
    </div>
  ),
}`,...z.parameters?.docs?.source}}}})))()}V();export{k as InDialog,C as InField,w as InForm,M as Open,a as OpenRange,z as OpenRangeWithDayInfo,F as OpenRangeWithTime,R as OpenWithDayInfo,P as OpenWithTime,b as Playground,x as Sizes,S as States,E as WithTime,A as WithTimeInDialog,O as WithTimeInForm,D as WithTimeStates,B as __namedExportsOrder,y as default};