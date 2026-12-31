import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N,n}from"./iframe-B7ydbUMT.js";import{n as o,t}from"./Field-HWP8I0n1.js";import{n as a,r,t as s}from"./DateCalendar-BNIUxQtT.js";import{n as c,r as l,t as u}from"./day-info.fixture-BmBVM9dp.js";function d(){let[e,N]=p.useState(``),[n,o]=p.useState({});return m.jsxs(`div`,{className:`flex flex-col gap-6`,children:[m.jsx(s,{"aria-label":`Single`,defaultMonth:`2026-09-01`,value:e,onValueChange:N}),m.jsx(`output`,{"data-testid":`value`,children:e}),m.jsx(a,{"aria-label":`Range`,defaultMonth:`2026-09-01`,value:n,onValueChange:o}),m.jsx(`output`,{"data-testid":`range`,children:JSON.stringify(n)})]})}function f(){let[e,N]=p.useState({});return m.jsx(s,{today:h,onVisibleMonthsChange:async e=>{for(let n of e){let e=await I(n);N(N=>({...N,...e}))}},getDayInfo:N=>({description:e[N]??``,content:e[N]??``})})}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,i,P,F,I,L,R,z;function B(){return(B=e((()=>{p=N(),o(),r(),l(),m=n(),h=`2026-10-24`,g={title:`Components/lv1/DateCalendar`,component:s,subcomponents:{DateRangeCalendar:a},parameters:{docs:{description:{component:"Always-visible month grid for picking a date (`DateCalendar`) or a range\n(`DateRangeCalendar`). Values are ISO `YYYY-MM-DD` strings, typed `DateValue`, so\na time zone can never shift a date by one day."}},layout:`centered`},tags:[`autodocs`],argTypes:{value:{description:"The selected date as `YYYY-MM-DD` (controlled).",control:`text`,table:{type:{summary:`DateValue | ""`}}},defaultValue:{description:"The initially selected date as `YYYY-MM-DD` (uncontrolled).",control:`text`,table:{type:{summary:`DateValue | ""`}}},onValueChange:{description:"Fired with the selected date as `YYYY-MM-DD`.",table:{type:{summary:`(value: DateValue) => void`}}},month:{description:`The displayed month (controlled), as any date in that month.`,control:`text`,table:{type:{summary:`DateValue`}}},defaultMonth:{description:`The month displayed first (uncontrolled).`,control:`text`,table:{type:{summary:`DateValue`}}},onMonthChange:{description:`Fired when the displayed month changes, with its first day.`,table:{type:{summary:`(month: DateValue) => void`}}},getDayInfo:{description:"Adds a description, content under the number and `data-*` attributes to single days. For larger cells, set `--st-date-calendar-cell-size` on the calendar or an ancestor.",table:{type:{summary:`(date: DateValue) => DateCalendarDayInfo | undefined`}}},onVisibleMonthsChange:{description:`Fired with the first day of every month on screen, on mount and on change.`,table:{type:{summary:`(months: DateValue[]) => void`}}},min:{description:`The earliest selectable date.`,control:`text`,table:{type:{summary:`DateValue`}}},max:{description:`The latest selectable date.`,control:`text`,table:{type:{summary:`DateValue`}}},isDateDisabled:{description:`Marks individual dates unavailable.`,table:{type:{summary:`(date: DateValue) => boolean`}}},locale:{description:"BCP 47 language tag passed to `Intl.DateTimeFormat`.",control:`text`,table:{type:{summary:`DateCalendarLocale`},defaultValue:{summary:`en-US`}}},weekStartsOn:{description:"The first column of the grid: `0` is Sunday, `1` is Monday.",control:`select`,options:[0,1,2,3,4,5,6],table:{type:{summary:`WeekDay`},defaultValue:{summary:`0`}}},today:{description:`The date marked as today. Defaults to the local date.`,control:`text`,table:{type:{summary:`DateValue`}}},captionLayout:{description:`How the month heading is presented.`,control:`select`,options:[`label`,`dropdown`],table:{type:{summary:`"label" | "dropdown"`},defaultValue:{summary:`label`}}},showWeekNumber:{description:`Shows ISO-8601 week numbers in a leading column.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},labels:{description:`Overrides for the English default labels.`,table:{type:{summary:`DateCalendarLabels`}}},isError:{description:`Displays the error state.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{description:`Disables the whole calendar.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},readOnly:{description:`Keeps the calendar navigable but blocks selection.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},numberOfMonths:{description:`Number of months shown side by side.`,control:!1,table:{category:`DateRangeCalendar only`,type:{summary:`number`},defaultValue:{summary:`1`}}},minDays:{description:`Shortest allowed range in days, counting both ends.`,control:!1,table:{category:`DateRangeCalendar only`,type:{summary:`number`}}},maxDays:{description:`Longest allowed range in days, counting both ends.`,control:!1,table:{category:`DateRangeCalendar only`,type:{summary:`number`}}},allowDisabledInRange:{description:"Allows a range to span days marked by `isDateDisabled`.",control:!1,table:{category:`DateRangeCalendar only`,type:{summary:`boolean`},defaultValue:{summary:`false`}}}}},_={name:`Playground`,args:{today:h,defaultValue:`2026-10-20`}},v={name:`Single date`,render:()=>m.jsx(s,{today:h,defaultValue:`2026-10-20`})},y={name:`Date range`,render:()=>m.jsx(a,{today:h,defaultValue:{from:`2026-10-13`,to:`2026-10-22`}})},b={name:`min, max and disabled dates`,render:()=>m.jsx(s,{today:h,min:`2026-10-05`,max:`2026-10-28`,isDateDisabled:e=>[6,0].includes(new Date(e).getUTCDay())})},x={name:`Range: 2–7 days, no weekends inside`,render:()=>m.jsx(a,{today:h,defaultValue:{from:`2026-10-20`},minDays:2,maxDays:7,isDateDisabled:e=>[6,0].includes(new Date(e).getUTCDay())})},S={name:`Two months`,render:()=>m.jsx(a,{today:h,numberOfMonths:2,defaultValue:{from:`2026-10-26`,to:`2026-11-05`}})},C={name:`Week numbers`,render:()=>m.jsx(s,{today:h,showWeekNumber:!0,weekStartsOn:1})},w={name:`Month and year dropdowns`,render:()=>m.jsx(s,{today:h,captionLayout:`dropdown`})},T={name:`Right-to-left`,render:()=>m.jsx(`div`,{dir:`rtl`,children:m.jsx(a,{today:h,locale:`ar-EG`,weekStartsOn:6,defaultValue:{from:`2026-10-13`,to:`2026-10-22`},labels:{previousMonth:`الشهر السابق`,nextMonth:`الشهر التالي`}})})},E={name:`Japanese locale`,render:()=>m.jsx(s,{today:h,locale:`ja-JP`,defaultValue:`2026-10-20`,labels:{previousMonth:`前の月`,nextMonth:`次の月`}})},D={name:`States`,render:()=>m.jsxs(`div`,{className:`flex flex-wrap items-start gap-10`,children:[m.jsx(s,{today:h,defaultValue:`2026-10-20`,"aria-label":`Error`,isError:!0}),m.jsx(s,{today:h,defaultValue:`2026-10-20`,"aria-label":`Disabled`,disabled:!0}),m.jsx(s,{today:h,defaultValue:`2026-10-20`,"aria-label":`Read-only`,readOnly:!0})]})},O={name:`Inside Field`,render:()=>m.jsx(t,{label:`Check-in`,description:`Earliest is today.`,error:`Pick a date`,children:m.jsx(s,{today:h,min:h})})},k=e=>u[e]?{description:u[e],attributes:{"data-holiday":!0}}:void 0,A=e=>N=>{let n=e(Number(N.slice(8)));return{description:[u[N],n].filter(Boolean).join(`, `),content:n,attributes:{"data-holiday":N in u}}},j=A(e=>`${(8+e%7).toFixed(1)}k`),M=A(e=>`¥${(8e3+e*150).toLocaleString(`en-US`)}`),i=e=>e===`2026-10-28`,P={name:`Holidays: color and dot`,render:()=>m.jsxs(`div`,{className:`flex flex-wrap items-start gap-8`,children:[m.jsx(`style`,{children:c}),m.jsx(s,{today:h,getDayInfo:k,isDateDisabled:i}),m.jsx(s,{today:h,getDayInfo:k,defaultValue:`2026-10-12`}),m.jsx(a,{today:h,getDayInfo:k,defaultValue:{from:`2026-10-08`,to:`2026-10-26`}})]})},F={name:`Content under the number`,render:()=>m.jsxs(`div`,{className:`flex flex-wrap items-start gap-8`,children:[m.jsx(`style`,{children:c}),m.jsx(s,{today:h,getDayInfo:j,isDateDisabled:i}),m.jsx(s,{today:h,getDayInfo:j,defaultValue:`2026-10-12`}),m.jsx(`div`,{style:{"--st-date-calendar-cell-size":`2.75rem`},children:m.jsx(a,{today:h,getDayInfo:M,isDateDisabled:i,allowDisabledInRange:!0,defaultValue:{from:`2026-10-12`,to:`2026-10-30`}})})]})},I=e=>new Promise(N=>{let n=Object.fromEntries(Array.from({length:31},(N,n)=>[`${e.slice(0,7)}-${String(n+1).padStart(2,`0`)}`,`${(8+n%7).toFixed(1)}k`]));setTimeout(N,300,n)}),L={name:`Content fetched per month`,render:()=>m.jsx(f,{})},R={name:`Returned value`,render:()=>m.jsx(d,{})},z=[`Playground`,`Single`,`Range`,`DisabledDates`,`RangeConstraints`,`TwoMonths`,`WeekNumbers`,`Dropdown`,`Rtl`,`LocaleJa`,`States`,`InField`,`Holidays`,`DayContent`,`FetchedDayContent`,`ReturnedValue`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    today: TODAY,
    defaultValue: '2026-10-20',
  },
}`,..._.parameters?.docs?.source},description:{story:`Interactive single instance — always the first export (storybook-guideline.md).`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Single date',
  render: () => <DateCalendar today={TODAY} defaultValue="2026-10-20" />,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Date range',
  render: () => (
    <DateRangeCalendar today={TODAY} defaultValue={{ from: '2026-10-13', to: '2026-10-22' }} />
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'min, max and disabled dates',
  render: () => (
    <DateCalendar
      today={TODAY}
      min="2026-10-05"
      max="2026-10-28"
      isDateDisabled={(date) => [6, 0].includes(new Date(date).getUTCDay())}
    />
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Range: 2–7 days, no weekends inside',
  render: () => (
    <DateRangeCalendar
      today={TODAY}
      defaultValue={{ from: '2026-10-20' }}
      minDays={2}
      maxDays={7}
      isDateDisabled={(date) => [6, 0].includes(new Date(date).getUTCDay())}
    />
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Two months',
  render: () => (
    <DateRangeCalendar
      today={TODAY}
      numberOfMonths={2}
      defaultValue={{ from: '2026-10-26', to: '2026-11-05' }}
    />
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Week numbers',
  render: () => <DateCalendar today={TODAY} showWeekNumber weekStartsOn={1} />,
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Month and year dropdowns',
  render: () => <DateCalendar today={TODAY} captionLayout="dropdown" />,
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Right-to-left',
  render: () => (
    <div dir="rtl">
      <DateRangeCalendar
        today={TODAY}
        locale="ar-EG"
        weekStartsOn={6}
        defaultValue={{ from: '2026-10-13', to: '2026-10-22' }}
        labels={{ previousMonth: 'الشهر السابق', nextMonth: 'الشهر التالي' }}
      />
    </div>
  ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Japanese locale',
  render: () => (
    <DateCalendar
      today={TODAY}
      locale="ja-JP"
      defaultValue="2026-10-20"
      labels={{ previousMonth: '前の月', nextMonth: '次の月' }}
    />
  ),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'States',
  render: () => (
    <div className="flex flex-wrap items-start gap-10">
      <DateCalendar today={TODAY} defaultValue="2026-10-20" aria-label="Error" isError />
      <DateCalendar today={TODAY} defaultValue="2026-10-20" aria-label="Disabled" disabled />
      <DateCalendar today={TODAY} defaultValue="2026-10-20" aria-label="Read-only" readOnly />
    </div>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Inside Field',
  render: () => (
    <Field label="Check-in" description="Earliest is today." error="Pick a date">
      <DateCalendar today={TODAY} min={TODAY} />
    </Field>
  ),
}`,...O.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Holidays: color and dot',
  render: () => (
    <div className="flex flex-wrap items-start gap-8">
      <style>{holidayRecipe}</style>
      <DateCalendar today={TODAY} getDayInfo={holidayInfo} isDateDisabled={isSoldOut} />
      <DateCalendar today={TODAY} getDayInfo={holidayInfo} defaultValue="2026-10-12" />
      <DateRangeCalendar
        today={TODAY}
        getDayInfo={holidayInfo}
        defaultValue={{ from: '2026-10-08', to: '2026-10-26' }}
      />
    </div>
  ),
}`,...P.parameters?.docs?.source},description:{story:"Holidays as a color and a dot. `getDayInfo` sets `data-holiday` on the cell and\nnames the holiday for screen readers; the look is your CSS. The dark color here\nfollows the `.dark` class.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Content under the number',
  render: () => (
    <div className="flex flex-wrap items-start gap-8">
      <style>{holidayRecipe}</style>
      <DateCalendar today={TODAY} getDayInfo={shortPrice} isDateDisabled={isSoldOut} />
      <DateCalendar today={TODAY} getDayInfo={shortPrice} defaultValue="2026-10-12" />
      <div style={{ '--st-date-calendar-cell-size': '2.75rem' } as CSSProperties}>
        <DateRangeCalendar
          today={TODAY}
          getDayInfo={fullPrice}
          isDateDisabled={isSoldOut}
          allowDisabledInRange
          defaultValue={{ from: '2026-10-12', to: '2026-10-30' }}
        />
      </div>
    </div>
  ),
}`,...F.parameters?.docs?.source},description:{story:`Content under the number. The default 2.25rem cell holds a few characters;
a longer price needs \`--st-date-calendar-cell-size\`. The dot moves to the
upper right of the number.`,...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Content fetched per month',
  render: () => <FetchedPrices />,
}`,...L.parameters?.docs?.source},description:{story:"Data fetched after the month is shown. `onVisibleMonthsChange` reports the\nmonths on screen, the first one included.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Returned value',
  render: () => <ValueReadout />,
}`,...R.parameters?.docs?.source},description:{story:"Prints what `onValueChange` returns, for the time zone interaction tests.",...R.parameters?.docs?.description}}}})))()}B();export{F as DayContent,b as DisabledDates,w as Dropdown,L as FetchedDayContent,P as Holidays,O as InField,E as LocaleJa,_ as Playground,y as Range,x as RangeConstraints,R as ReturnedValue,T as Rtl,v as Single,D as States,S as TwoMonths,C as WeekNumbers,z as __namedExportsOrder,g as default};