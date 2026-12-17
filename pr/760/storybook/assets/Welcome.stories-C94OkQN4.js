import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-BS1CzacX.js";import{a as n,i as r,n as i,r as a,t as o}from"./Accordion-D9IdqtZi.js";import{r as ee,t as te}from"./DatePicker-DwnJh0Ii.js";import{i as ne,r as re}from"./triangle-alert-D860n1x6.js";import{i as ie,n as ae,r as oe,t as se}from"./EmptyState-yF84yGIN.js";import{n as ce,t as s}from"./search-uw2QHcdj.js";import{n as le,t as c}from"./Avatar-Cp12HzKT.js";import{n as ue,t as l}from"./Badge-ChBNUE9X.js";import{a as de,i as fe,n as u,o as pe,r as me,t as d}from"./Breadcrumb-DywmKl2V.js";import{n as f,t as p}from"./Button-Da9W6_CF.js";import{n as he,t as ge}from"./Spinner-BWSJp50T.js";import{n as _e,t as ve}from"./Callout-mg8rIXPc.js";import{a as ye,o as be,r as xe,s as Se,t as Ce}from"./Card-Do7ELP_R.js";import{n as we,t as m}from"./Checkbox-DtvFyKvO.js";import{n as Te,t as Ee}from"./Separator-t-WAy0xT.js";import{n as h,t as g}from"./Field-B8Un0EAW.js";import{a as _,i as v,n as y,r as b,t as x}from"./Tooltip-DBzzIvwm.js";import{a as S,c as C,d as w,f as T,n as E,o as D,t as De,u as Oe}from"./Combobox-MNtujfTY.js";import{n as ke,t as O}from"./Input-4JrF6iOi.js";import{n as Ae,r as je,t as k}from"./Radio-C1csNtKb.js";import{c as Me,i as A,l as Ne,n as Pe,s as j,t as Fe}from"./Select-bTbFwOGg.js";import{n as Ie,t as Le}from"./Switch-DCbMEA4j.js";import{n as Re,t as ze}from"./Textarea--BAd9t2x.js";import{n as Be,t as Ve}from"./FieldSet-q2J8qc0R.js";import{n as He,t as M}from"./Icon-kUvLYyWn.js";import{n as Ue,t as We}from"./Text-UDlaefaG.js";import{n as Ge,t as N}from"./Skeleton-DVKrEgBU.js";import{a as P,c as Ke,i as F,n as qe,o as Je,s as I,t as Ye}from"./Table-DOJ0elw0.js";import{a as Xe,i as L,n as Ze,r as Qe,t as $e}from"./Tabs-Ce0eZKiF.js";var R;function z(){return(z=e((()=>{R=[{slug:`css-api-overview`,suffix:`reference`,viewMode:`story`,section:`engineering`,title:`Framework-agnostic CSS API`,description:`Components ship a .st-* BEM class API and a prebuilt stylesheet, so they render with plain HTML — no React, no Tailwind, no build step required on the consumer side.`},{slug:`theming-theme-audit`,suffix:`overview`,viewMode:`story`,section:`engineering`,title:`Mode × Special theming`,description:`Two independent theme axes — light/dark Mode × an exclusive seasonal Special — compose at runtime through CSS variables. See all 16 combinations verified side by side.`},{slug:`theming-seasonal-showcase`,suffix:`eight-seasons`,viewMode:`story`,section:`engineering`,title:`Seasonal showcase`,description:`Eight palettes based on the 24 solar terms re-tint every solid surface at runtime — see all eight seasons worn by buttons, badges, and a full dashboard mockup.`},{slug:`patterns-accessibility`,suffix:`overview`,viewMode:`story`,section:`engineering`,title:`Accessibility contract`,description:`Every primitive guarantees a role, an accessible name, keyboard support, and aria-* wiring — asserted with axe-core in CI alongside the visual regression suite.`},{slug:`tokens-color`,suffix:`colors`,viewMode:`story`,section:`tokens`,title:`Color`,description:`Color tokens and scales.`},{slug:`tokens-typography`,suffix:`typography`,viewMode:`story`,section:`tokens`,title:`Typography`,description:`Font scales and text styles.`},{slug:`patterns-accessibility`,suffix:`overview`,viewMode:`story`,section:`patterns`,title:`Accessibility`,description:`Focus visibility, ARIA conventions, contrast, and keyboard support — the contract every primitive satisfies.`},{slug:`patterns-composition-with-aschild`,suffix:`button-as-link`,viewMode:`story`,section:`patterns`,title:`Composition with asChild`,description:`Rendering Button as a link, buttonVariants() on your own element, and Text polymorphism.`},{slug:`patterns-data-table`,suffix:`overview`,viewMode:`story`,section:`patterns`,title:`Data Table`,description:`Compose lv1 Table with a headless logic layer (TanStack Table) to add sorting, filtering, and pagination — Schatten ships the chrome, you bring the logic.`},{slug:`patterns-form-composition`,suffix:`basic-field`,viewMode:`story`,section:`patterns`,title:`Form Composition`,description:`Wiring Field and FieldSet: labels, descriptions, and error messages.`},{slug:`patterns-form-states`,suffix:`audit`,viewMode:`story`,section:`patterns`,title:`Form States`,description:`disabled / readOnly / error across every form control, audited side by side.`},{slug:`patterns-layout`,suffix:`flex-recipes`,viewMode:`story`,section:`patterns`,title:`Layout`,description:`Flex and grid recipes for arranging primitives on the page.`},{slug:`patterns-testing`,suffix:`overview`,viewMode:`story`,section:`patterns`,title:`Testing`,description:`data-testid pass-through and role-first queries for consumer test suites.`}]})))()}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),ie(),ce(),n(),le(),ue(),pe(),f(),_e(),Se(),we(),T(),h(),Be(),He(),ke(),je(),Ne(),Te(),Ge(),he(),Ie(),Ke(),Xe(),Ue(),Re(),_(),ee(),ae(),z(),B=t(),V={title:`Welcome`,parameters:{layout:`fullscreen`}},H=(e,t,n=`docs`,r=`docs`)=>{e.preventDefault();let i=`/${r}/${t}--${n}`,a=window.parent===window?window:window.parent,o=new URL(a.location.href);o.searchParams.set(`path`,i),a.location.href=o.toString()},U=e=>({href:`/${e.viewMode}/${e.slug}--${e.suffix}`,onClick:t=>H(t,e.slug,e.suffix,e.viewMode)}),W=({name:e,description:t,children:n,storyPath:r})=>(0,B.jsxs)(`a`,{href:`/docs/${r}--docs`,onClick:e=>H(e,r),className:`group block border border-border rounded-xl overflow-hidden no-underline transition-shadow duration-200 hover:shadow-md`,children:[(0,B.jsx)(`div`,{className:`flex items-center justify-center h-40 bg-surface`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:n}),(0,B.jsxs)(`div`,{className:`px-4 py-3 border-t border-border`,children:[(0,B.jsx)(`p`,{className:`text-sm font-semibold text-vermillion group-hover:underline`,children:e}),(0,B.jsx)(`p`,{className:`text-xs text-foreground-muted mt-0.5`,children:t})]})]}),G=({title:e,description:t,href:n,onClick:r,external:i=!1})=>(0,B.jsxs)(`a`,{href:n,onClick:r,...i?{target:`_blank`,rel:`noopener noreferrer`}:{},className:`group block h-full border border-border rounded-xl p-5 no-underline transition-shadow duration-200 hover:shadow-md`,children:[(0,B.jsxs)(`p`,{className:`text-sm font-semibold text-vermillion group-hover:underline`,children:[e,i&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`span`,{"aria-hidden":!0,className:`ml-1 text-foreground-muted`,children:`↗`}),(0,B.jsx)(`span`,{className:`sr-only`,children:` (opens in a new tab)`})]})]}),(0,B.jsx)(`p`,{className:`text-xs text-foreground-muted mt-1.5 leading-relaxed`,children:t})]}),K={"tokens-color":(0,B.jsx)(`div`,{className:`flex gap-1`,children:[`bg-solid`,`bg-foreground-muted`,`bg-vermillion`,`bg-destructive`].map(e=>(0,B.jsx)(`div`,{className:`w-8 h-8 rounded-lg ${e}`},e))}),"tokens-typography":(0,B.jsxs)(`div`,{className:`flex flex-col items-center gap-1`,children:[(0,B.jsx)(`span`,{className:`text-2xl font-bold text-foreground`,children:`Aa`}),(0,B.jsx)(`span`,{className:`text-xs text-foreground-muted`,children:`Hanken Grotesk`})]})},q=({link:e})=>(0,B.jsxs)(`a`,{...U(e),className:`group block border border-border rounded-xl overflow-hidden no-underline transition-shadow duration-200 hover:shadow-md`,children:[(0,B.jsx)(`div`,{className:`flex items-center justify-center h-40 bg-surface`,children:K[e.slug]}),(0,B.jsxs)(`div`,{className:`px-4 py-3 border-t border-border`,children:[(0,B.jsx)(`p`,{className:`text-sm font-semibold text-vermillion group-hover:underline`,children:e.title}),(0,B.jsx)(`p`,{className:`text-xs text-foreground-muted mt-0.5`,children:e.description})]})]}),J=R.filter(e=>e.section===`engineering`),Y=R.filter(e=>e.section===`tokens`),X=R.filter(e=>e.section===`patterns`),Z={name:`Overview`,render:()=>(0,B.jsxs)(`div`,{className:`max-w-4xl mx-auto px-8 py-16`,children:[(0,B.jsxs)(`div`,{className:`mb-16`,children:[(0,B.jsx)(`h1`,{className:`text-5xl font-bold text-foreground mb-3 tracking-tight`,children:`Schatten`}),(0,B.jsxs)(`p`,{className:`text-lg text-foreground-muted leading-relaxed`,children:[`A design system inspired by Japanese calligraphy — ink on paper.`,(0,B.jsx)(`br`,{}),`Built with React, Radix UI, and class-variance-authority — Tailwind-free on the consumer side.`]})]}),(0,B.jsxs)(`div`,{className:`mb-16`,children:[(0,B.jsx)(`h2`,{className:`text-xl font-bold text-foreground mb-4`,children:`What is Schatten?`}),(0,B.jsxs)(`p`,{className:`text-sm text-foreground-muted leading-relaxed`,children:[`Schatten is a React component library built on the conventions of`,` `,(0,B.jsx)(`a`,{href:`https://ui.shadcn.com/`,target:`_blank`,rel:`noopener noreferrer`,className:`text-info underline`,children:`shadcn/ui`}),` `,`(Radix UI primitives + class-variance-authority + a `,(0,B.jsx)(`code`,{children:`cn`}),` utility), restyled around a Japanese visual language — `,(0,B.jsx)(`em`,{children:`sumi`}),` ink, `,(0,B.jsx)(`em`,{children:`washi`}),` paper, and a vermillion seal — with a runtime seasonal theme system based on the twenty-four solar terms (`,(0,B.jsx)(`span`,{className:`font-serif`,children:`二十四節気`}),`).`]}),(0,B.jsxs)(`p`,{className:`text-sm text-foreground-muted leading-relaxed mt-3`,children:[`It is a portfolio and learning project. As much as a set of components, it is an exhibit of `,(0,B.jsx)(`em`,{children:`how`}),` a design system is operated — the rules, the contracts, and the tests that keep it honest.`]})]}),(0,B.jsxs)(`div`,{className:`mb-16`,children:[(0,B.jsx)(`h2`,{className:`text-xl font-bold text-foreground mb-6`,children:`Concept`}),(0,B.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h3`,{className:`text-base font-semibold text-foreground mb-2`,children:`Schatten — the beauty in shadows`}),(0,B.jsxs)(`p`,{className:`text-sm text-foreground-muted leading-relaxed`,children:[`"Schatten" is the German word for "shadow." Inspired by Jun'ichiro Tanizaki's`,` `,(0,B.jsx)(`em`,{children:`In Praise of Shadows`}),` (`,(0,B.jsx)(`span`,{className:`font-serif`,children:`陰翳礼讃`}),`), the system finds beauty in restraint rather than bold decoration — letting content stand forward through whitespace and muted tones.`]})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h3`,{className:`text-base font-semibold text-foreground mb-2`,children:`Ink & Paper — the foundation`}),(0,B.jsxs)(`p`,{className:`text-sm text-foreground-muted leading-relaxed`,children:[`The color system is built on the metaphor of `,(0,B.jsx)(`em`,{children:`sumi`}),` (ink) on `,(0,B.jsx)(`em`,{children:`washi`}),` `,`(paper): the warmth of handmade paper, the depth of layered ink, and the vermillion seal of a calligrapher's signature. Light and dark modes are two sides of the same sheet.`]})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h3`,{className:`text-base font-semibold text-foreground mb-2`,children:`Restraint as expression`}),(0,B.jsx)(`p`,{className:`text-sm text-foreground-muted leading-relaxed`,children:`A restrained UI is a deliberate choice to let the work speak. Minimal color, subtle transitions, and typographic precision create a quiet confidence.`})]})]})]}),(0,B.jsxs)(`div`,{className:`mb-16`,children:[(0,B.jsx)(`h2`,{className:`text-xl font-bold text-foreground mb-2`,children:`Engineering discipline`}),(0,B.jsx)(`p`,{className:`text-sm text-foreground-muted leading-relaxed mb-6`,children:`The parts worth inspecting are less the components themselves than how they are governed. Five places to look:`}),(0,B.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-2`,children:[(0,B.jsx)(G,{title:`Rule-driven operation`,description:`Every architectural decision lives in a versioned contract under .claude/rules/ that both human and AI contributors follow — component API shapes, the token hierarchy, the a11y contract.`,href:`https://github.com/yasmro/schatten/tree/main/.claude/rules`,external:!0}),J.map(e=>(0,B.jsx)(G,{title:e.title,description:e.description,...U(e)},e.title))]})]}),(0,B.jsxs)(`div`,{className:`mb-12`,children:[(0,B.jsx)(`h2`,{className:`text-xl font-bold text-foreground mb-4`,children:`UI Components`}),(0,B.jsxs)(`div`,{className:`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4`,children:[(0,B.jsx)(W,{name:`Button`,description:`Triggers actions and events.`,storyPath:`components-lv1-button`,children:(0,B.jsx)(p,{children:`Button`})}),(0,B.jsx)(W,{name:`Badge`,description:`Displays a status or label.`,storyPath:`components-lv1-badge`,children:(0,B.jsxs)(`div`,{className:`flex gap-2`,children:[(0,B.jsx)(l,{children:`Default`}),(0,B.jsx)(l,{variant:`success`,appearance:`subtle`,children:`Active`}),(0,B.jsx)(l,{appearance:`outline`,children:`Outline`})]})}),(0,B.jsx)(W,{name:`Spinner`,description:`Indicates a loading state.`,storyPath:`components-lv1-spinner`,children:(0,B.jsx)(ge,{})}),(0,B.jsx)(W,{name:`Text`,description:`Renders styled text content.`,storyPath:`components-lv1-text`,children:(0,B.jsx)(We,{variant:`heading`,size:`lg`,children:`Heading`})}),(0,B.jsx)(W,{name:`Tooltip`,description:`Displays additional info on hover.`,storyPath:`components-lv1-tooltip`,children:(0,B.jsx)(b,{children:(0,B.jsxs)(x,{defaultOpen:!0,children:[(0,B.jsx)(v,{children:(0,B.jsx)(p,{variant:`secondary`,children:`Hover me`})}),(0,B.jsx)(y,{children:`Helpful info`})]})})}),(0,B.jsx)(W,{name:`Toast`,description:`Transient notifications with variants.`,storyPath:`components-lv1-toast`,children:(0,B.jsxs)(`div`,{className:`relative flex w-44 items-start gap-2 border border-success bg-success-subtle p-3 pr-8 text-xs text-success-emphasis shadow-sm`,children:[(0,B.jsx)(re,{className:`mt-0.5 size-4 shrink-0`,"aria-hidden":!0}),(0,B.jsxs)(`div`,{className:`flex flex-col gap-0.5`,children:[(0,B.jsx)(`div`,{className:`font-semibold leading-tight`,children:`Saved`}),(0,B.jsx)(`div`,{className:`leading-snug`,children:`Your changes have been saved.`})]}),(0,B.jsx)(`span`,{"aria-hidden":!0,className:`absolute top-1 right-1 inline-flex size-5 items-center justify-center`,children:`×`})]})}),(0,B.jsx)(W,{name:`Callout`,description:`Inline contextual notices.`,storyPath:`components-lv1-callout`,children:(0,B.jsx)(`div`,{className:`w-48 scale-90`,children:(0,B.jsx)(ve,{variant:`info`,title:`Heads up`,children:`A beta feature.`})})}),(0,B.jsx)(W,{name:`Avatar`,description:`User image with initials fallback.`,storyPath:`components-lv1-avatar`,children:(0,B.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,B.jsx)(c,{fallback:`YO`}),(0,B.jsx)(c,{fallback:`AB`,size:`sm`})]})}),(0,B.jsx)(W,{name:`Card`,description:`Groups content on a surface.`,storyPath:`components-lv1-card`,children:(0,B.jsx)(Ce,{className:`w-44 scale-90`,children:(0,B.jsxs)(ye,{children:[(0,B.jsx)(be,{children:`Notifications`}),(0,B.jsx)(xe,{children:`Manage your alerts.`})]})})}),(0,B.jsx)(W,{name:`Icon`,description:`Lucide icons at preset sizes.`,storyPath:`components-lv1-icon`,children:(0,B.jsxs)(`div`,{className:`flex items-center gap-3 text-foreground`,children:[(0,B.jsx)(M,{icon:s,size:`sm`}),(0,B.jsx)(M,{icon:s,size:`md`}),(0,B.jsx)(M,{icon:s,size:`lg`})]})}),(0,B.jsx)(W,{name:`Separator`,description:`Divides content visually.`,storyPath:`components-lv1-separator`,children:(0,B.jsxs)(`div`,{className:`flex w-32 flex-col gap-2 text-xs text-foreground-muted`,children:[(0,B.jsx)(`span`,{children:`Section A`}),(0,B.jsx)(Ee,{}),(0,B.jsx)(`span`,{children:`Section B`})]})}),(0,B.jsx)(W,{name:`Skeleton`,description:`Loading placeholder for content.`,storyPath:`components-lv1-skeleton`,children:(0,B.jsxs)(`div`,{className:`flex w-40 items-center gap-3`,children:[(0,B.jsx)(N,{className:`size-10 rounded-full`}),(0,B.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,B.jsx)(N,{className:`h-3 w-24`}),(0,B.jsx)(N,{className:`h-3 w-16`})]})]})}),(0,B.jsx)(W,{name:`Table`,description:`Presentational data table.`,storyPath:`components-lv1-table`,children:(0,B.jsxs)(Ye,{className:`w-44 scale-90 text-xs`,children:[(0,B.jsx)(Je,{children:(0,B.jsxs)(I,{children:[(0,B.jsx)(P,{children:`Name`}),(0,B.jsx)(P,{children:`Role`})]})}),(0,B.jsxs)(qe,{children:[(0,B.jsxs)(I,{children:[(0,B.jsx)(F,{children:`Aoi`}),(0,B.jsx)(F,{children:`Admin`})]}),(0,B.jsxs)(I,{children:[(0,B.jsx)(F,{children:`Ren`}),(0,B.jsx)(F,{children:`Editor`})]})]})]})}),(0,B.jsx)(W,{name:`Tabs`,description:`Switches between content panels.`,storyPath:`components-lv1-tabs`,children:(0,B.jsxs)($e,{defaultValue:`account`,className:`w-44 scale-90`,children:[(0,B.jsxs)(Qe,{children:[(0,B.jsx)(L,{value:`account`,children:`Account`}),(0,B.jsx)(L,{value:`password`,children:`Password`})]}),(0,B.jsx)(Ze,{value:`account`,className:`text-xs text-foreground-muted`,children:`Account settings.`})]})}),(0,B.jsx)(W,{name:`Breadcrumb`,description:`Shows where the current page sits.`,storyPath:`components-lv1-breadcrumb`,children:(0,B.jsx)(d,{children:(0,B.jsxs)(fe,{children:[(0,B.jsx)(u,{children:(0,B.jsx)(me,{href:`#home`,children:`Home`})}),(0,B.jsx)(u,{children:(0,B.jsx)(de,{children:`Settings`})})]})})}),(0,B.jsx)(W,{name:`Accordion`,description:`Opens and closes stacked sections.`,storyPath:`components-lv1-accordion`,children:(0,B.jsxs)(o,{type:`single`,collapsible:!0,defaultValue:`one`,className:`w-44 scale-90`,children:[(0,B.jsxs)(a,{value:`one`,children:[(0,B.jsx)(r,{children:`Shipping`}),(0,B.jsx)(i,{children:`Ships in two days.`})]}),(0,B.jsxs)(a,{value:`two`,children:[(0,B.jsx)(r,{children:`Returns`}),(0,B.jsx)(i,{children:`Within 30 days.`})]})]})})]})]}),(0,B.jsxs)(`div`,{className:`mb-12`,children:[(0,B.jsx)(`h2`,{className:`text-xl font-bold text-foreground mb-4`,children:`Form Components`}),(0,B.jsxs)(`div`,{className:`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4`,children:[(0,B.jsx)(W,{name:`Field`,description:`Wraps inputs with label and error.`,storyPath:`components-lv1-field`,children:(0,B.jsx)(g,{label:`Email`,description:`Your email address.`,children:(0,B.jsx)(O,{placeholder:`you@example.com`,className:`w-40`})})}),(0,B.jsx)(W,{name:`FieldSet`,description:`Groups related form fields.`,storyPath:`components-lv1-fieldset`,children:(0,B.jsx)(Ve,{legend:`Contact`,children:(0,B.jsx)(g,{label:`Email`,children:(0,B.jsx)(O,{placeholder:`you@example.com`,className:`w-40`})})})}),(0,B.jsx)(W,{name:`Input`,description:`Accepts user text input.`,storyPath:`components-lv1-input`,children:(0,B.jsx)(O,{placeholder:`Enter text...`,className:`w-40`})}),(0,B.jsx)(W,{name:`Textarea`,description:`Multi-line text input.`,storyPath:`components-lv1-textarea`,children:(0,B.jsx)(ze,{placeholder:`Write something...`,className:`w-40`,rows:2})}),(0,B.jsx)(W,{name:`Select`,description:`Picks one option from a list.`,storyPath:`components-lv1-select`,children:(0,B.jsxs)(Fe,{defaultValue:`apple`,children:[(0,B.jsx)(j,{"aria-label":`Fruit`,className:`w-40`,children:(0,B.jsx)(Me,{})}),(0,B.jsxs)(Pe,{children:[(0,B.jsx)(A,{value:`apple`,children:`Apple`}),(0,B.jsx)(A,{value:`banana`,children:`Banana`})]})]})}),(0,B.jsx)(W,{name:`Combobox`,description:`Picks one option, narrowed by a search field.`,storyPath:`components-lv1-combobox`,children:(0,B.jsxs)(De,{defaultValue:`japan`,children:[(0,B.jsx)(Oe,{"aria-label":`Country`,className:`w-40`,children:(0,B.jsx)(w,{placeholder:`Select a country`})}),(0,B.jsxs)(E,{children:[(0,B.jsx)(S,{placeholder:`Search country`}),(0,B.jsxs)(C,{children:[(0,B.jsx)(D,{value:`japan`,children:`Japan`}),(0,B.jsx)(D,{value:`germany`,children:`Germany`})]})]})]})}),(0,B.jsx)(W,{name:`Checkbox`,description:`Toggles a boolean value.`,storyPath:`components-lv1-checkbox`,children:(0,B.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,B.jsx)(m,{label:`Option A`,defaultChecked:!0}),(0,B.jsx)(m,{label:`Option B`})]})}),(0,B.jsx)(W,{name:`Radio`,description:`Selects one option from a group.`,storyPath:`components-lv1-radio`,children:(0,B.jsxs)(Ae,{defaultValue:`a`,children:[(0,B.jsx)(k,{value:`a`,label:`Option A`}),(0,B.jsx)(k,{value:`b`,label:`Option B`})]})}),(0,B.jsx)(W,{name:`Switch`,description:`Toggles between on and off.`,storyPath:`components-lv1-switch`,children:(0,B.jsx)(Le,{label:`Enable`,defaultChecked:!0})}),(0,B.jsx)(W,{name:`EmptyState`,description:`Shows that there is nothing here yet.`,storyPath:`components-lv2-emptystate`,children:(0,B.jsx)(`div`,{className:`w-44 scale-90`,children:(0,B.jsx)(se,{size:`sm`,icon:oe,title:`No messages`})})}),(0,B.jsx)(W,{name:`DatePicker`,description:`Date input with a calendar, single or as a range.`,storyPath:`components-lv2-datepicker`,children:(0,B.jsx)(`div`,{className:`w-40`,children:(0,B.jsx)(te,{size:`sm`,defaultValue:`2026-10-24`,"aria-label":`Date`})})})]})]}),(0,B.jsxs)(`div`,{className:`mb-12`,children:[(0,B.jsx)(`h2`,{className:`text-xl font-bold text-foreground mb-4`,children:`Tokens`}),(0,B.jsx)(`div`,{className:`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4`,children:Y.map(e=>(0,B.jsx)(q,{link:e},e.slug))})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h2`,{className:`text-xl font-bold text-foreground mb-2`,children:`Patterns`}),(0,B.jsx)(`p`,{className:`text-sm text-foreground-muted leading-relaxed mb-6`,children:`Cross-component recipes and principles — how the primitives compose in practice.`}),(0,B.jsx)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-2`,children:X.map(e=>(0,B.jsx)(G,{title:e.title,description:e.description,...U(e)},e.title))})]})]})},Q=[`Overview`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Overview',
  render: () => (
    <div className="max-w-4xl mx-auto px-8 py-16">
      {/* 1. Hero */}
      <div className="mb-16">
        <h1 className="text-5xl font-bold text-foreground mb-3 tracking-tight">Schatten</h1>
        <p className="text-lg text-foreground-muted leading-relaxed">
          A design system inspired by Japanese calligraphy — ink on paper.
          <br />
          Built with React, Radix UI, and class-variance-authority — Tailwind-free on the consumer
          side.
        </p>
      </div>

      {/* 2. What & Why — the evaluator's "what is this / why does it exist" */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-foreground mb-4">What is Schatten?</h2>
        <p className="text-sm text-foreground-muted leading-relaxed">
          Schatten is a React component library built on the conventions of{' '}
          <a
            href="https://ui.shadcn.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-info underline"
          >
            shadcn/ui
          </a>{' '}
          (Radix UI primitives + class-variance-authority + a <code>cn</code> utility), restyled
          around a Japanese visual language — <em>sumi</em> ink, <em>washi</em> paper, and a
          vermillion seal — with a runtime seasonal theme system based on the twenty-four solar
          terms (<span className="font-serif">二十四節気</span>).
        </p>
        <p className="text-sm text-foreground-muted leading-relaxed mt-3">
          It is a portfolio and learning project. As much as a set of components, it is an exhibit
          of <em>how</em> a design system is operated — the rules, the contracts, and the tests that
          keep it honest.
        </p>
      </div>

      {/* 3. Concept — the aesthetic "why", condensed */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-foreground mb-6">Concept</h2>
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-base font-semibold text-foreground mb-2">
              Schatten — the beauty in shadows
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed">
              "Schatten" is the German word for "shadow." Inspired by Jun'ichiro Tanizaki's{' '}
              <em>In Praise of Shadows</em> (<span className="font-serif">陰翳礼讃</span>), the
              system finds beauty in restraint rather than bold decoration — letting content stand
              forward through whitespace and muted tones.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-2">
              Ink &amp; Paper — the foundation
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed">
              The color system is built on the metaphor of <em>sumi</em> (ink) on <em>washi</em>{' '}
              (paper): the warmth of handmade paper, the depth of layered ink, and the vermillion
              seal of a calligrapher's signature. Light and dark modes are two sides of the same
              sheet.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-2">
              Restraint as expression
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed">
              A restrained UI is a deliberate choice to let the work speak. Minimal color, subtle
              transitions, and typographic precision create a quiet confidence.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Engineering discipline — the differentiators an evaluator can inspect */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-foreground mb-2">Engineering discipline</h2>
        <p className="text-sm text-foreground-muted leading-relaxed mb-6">
          The parts worth inspecting are less the components themselves than how they are governed.
          Five places to look:
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextLinkCard
            title="Rule-driven operation"
            description="Every architectural decision lives in a versioned contract under .claude/rules/ that both human and AI contributors follow — component API shapes, the token hierarchy, the a11y contract."
            href="https://github.com/yasmro/schatten/tree/main/.claude/rules"
            external
          />
          {engineeringLinks.map((link) => (
            <TextLinkCard
              key={link.title}
              title={link.title}
              description={link.description}
              {...deepLinkProps(link)}
            />
          ))}
        </div>
      </div>

      {/* 5. Component catalog */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-4">UI Components</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <ComponentCard
            name="Button"
            description="Triggers actions and events."
            storyPath="components-lv1-button"
          >
            <Button>Button</Button>
          </ComponentCard>

          <ComponentCard
            name="Badge"
            description="Displays a status or label."
            storyPath="components-lv1-badge"
          >
            <div className="flex gap-2">
              <Badge>Default</Badge>
              <Badge variant="success" appearance="subtle">
                Active
              </Badge>
              <Badge appearance="outline">Outline</Badge>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Spinner"
            description="Indicates a loading state."
            storyPath="components-lv1-spinner"
          >
            <Spinner />
          </ComponentCard>

          <ComponentCard
            name="Text"
            description="Renders styled text content."
            storyPath="components-lv1-text"
          >
            <Text variant="heading" size="lg">
              Heading
            </Text>
          </ComponentCard>

          <ComponentCard
            name="Tooltip"
            description="Displays additional info on hover."
            storyPath="components-lv1-tooltip"
          >
            <TooltipProvider>
              <Tooltip defaultOpen>
                <TooltipTrigger>
                  <Button variant="secondary">Hover me</Button>
                </TooltipTrigger>
                <TooltipContent>Helpful info</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </ComponentCard>

          <ComponentCard
            name="Toast"
            description="Transient notifications with variants."
            storyPath="components-lv1-toast"
          >
            <div className="relative flex w-44 items-start gap-2 border border-success bg-success-subtle p-3 pr-8 text-xs text-success-emphasis shadow-sm">
              <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
              <div className="flex flex-col gap-0.5">
                <div className="font-semibold leading-tight">Saved</div>
                <div className="leading-snug">Your changes have been saved.</div>
              </div>
              <span
                aria-hidden
                className="absolute top-1 right-1 inline-flex size-5 items-center justify-center"
              >
                ×
              </span>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Callout"
            description="Inline contextual notices."
            storyPath="components-lv1-callout"
          >
            <div className="w-48 scale-90">
              <Callout variant="info" title="Heads up">
                A beta feature.
              </Callout>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Avatar"
            description="User image with initials fallback."
            storyPath="components-lv1-avatar"
          >
            <div className="flex items-center gap-2">
              <Avatar fallback="YO" />
              <Avatar fallback="AB" size="sm" />
            </div>
          </ComponentCard>

          <ComponentCard
            name="Card"
            description="Groups content on a surface."
            storyPath="components-lv1-card"
          >
            <Card className="w-44 scale-90">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Manage your alerts.</CardDescription>
              </CardHeader>
            </Card>
          </ComponentCard>

          <ComponentCard
            name="Icon"
            description="Lucide icons at preset sizes."
            storyPath="components-lv1-icon"
          >
            <div className="flex items-center gap-3 text-foreground">
              <Icon icon={Search} size="sm" />
              <Icon icon={Search} size="md" />
              <Icon icon={Search} size="lg" />
            </div>
          </ComponentCard>

          <ComponentCard
            name="Separator"
            description="Divides content visually."
            storyPath="components-lv1-separator"
          >
            <div className="flex w-32 flex-col gap-2 text-xs text-foreground-muted">
              <span>Section A</span>
              <Separator />
              <span>Section B</span>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Skeleton"
            description="Loading placeholder for content."
            storyPath="components-lv1-skeleton"
          >
            <div className="flex w-40 items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          </ComponentCard>

          <ComponentCard
            name="Table"
            description="Presentational data table."
            storyPath="components-lv1-table"
          >
            <Table className="w-44 scale-90 text-xs">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Aoi</TableCell>
                  <TableCell>Admin</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Ren</TableCell>
                  <TableCell>Editor</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ComponentCard>

          <ComponentCard
            name="Tabs"
            description="Switches between content panels."
            storyPath="components-lv1-tabs"
          >
            <Tabs defaultValue="account" className="w-44 scale-90">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
              </TabsList>
              <TabsContent value="account" className="text-xs text-foreground-muted">
                Account settings.
              </TabsContent>
            </Tabs>
          </ComponentCard>

          <ComponentCard
            name="Breadcrumb"
            description="Shows where the current page sits."
            storyPath="components-lv1-breadcrumb"
          >
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#home">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbPage>Settings</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </ComponentCard>

          <ComponentCard
            name="Accordion"
            description="Opens and closes stacked sections."
            storyPath="components-lv1-accordion"
          >
            <Accordion type="single" collapsible defaultValue="one" className="w-44 scale-90">
              <AccordionItem value="one">
                <AccordionTrigger>Shipping</AccordionTrigger>
                <AccordionContent>Ships in two days.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="two">
                <AccordionTrigger>Returns</AccordionTrigger>
                <AccordionContent>Within 30 days.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </ComponentCard>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-4">Form Components</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <ComponentCard
            name="Field"
            description="Wraps inputs with label and error."
            storyPath="components-lv1-field"
          >
            <Field label="Email" description="Your email address.">
              <Input placeholder="you@example.com" className="w-40" />
            </Field>
          </ComponentCard>

          <ComponentCard
            name="FieldSet"
            description="Groups related form fields."
            storyPath="components-lv1-fieldset"
          >
            <FieldSet legend="Contact">
              <Field label="Email">
                <Input placeholder="you@example.com" className="w-40" />
              </Field>
            </FieldSet>
          </ComponentCard>

          <ComponentCard
            name="Input"
            description="Accepts user text input."
            storyPath="components-lv1-input"
          >
            <Input placeholder="Enter text..." className="w-40" />
          </ComponentCard>

          <ComponentCard
            name="Textarea"
            description="Multi-line text input."
            storyPath="components-lv1-textarea"
          >
            <Textarea placeholder="Write something..." className="w-40" rows={2} />
          </ComponentCard>

          <ComponentCard
            name="Select"
            description="Picks one option from a list."
            storyPath="components-lv1-select"
          >
            <Select defaultValue="apple">
              <SelectTrigger aria-label="Fruit" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
              </SelectContent>
            </Select>
          </ComponentCard>

          <ComponentCard
            name="Combobox"
            description="Picks one option, narrowed by a search field."
            storyPath="components-lv1-combobox"
          >
            <Combobox defaultValue="japan">
              <ComboboxTrigger aria-label="Country" className="w-40">
                <ComboboxValue placeholder="Select a country" />
              </ComboboxTrigger>
              <ComboboxContent>
                <ComboboxInput placeholder="Search country" />
                <ComboboxList>
                  <ComboboxItem value="japan">Japan</ComboboxItem>
                  <ComboboxItem value="germany">Germany</ComboboxItem>
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </ComponentCard>

          <ComponentCard
            name="Checkbox"
            description="Toggles a boolean value."
            storyPath="components-lv1-checkbox"
          >
            <div className="flex flex-col gap-2">
              <Checkbox label="Option A" defaultChecked />
              <Checkbox label="Option B" />
            </div>
          </ComponentCard>

          <ComponentCard
            name="Radio"
            description="Selects one option from a group."
            storyPath="components-lv1-radio"
          >
            <RadioGroup defaultValue="a">
              <Radio value="a" label="Option A" />
              <Radio value="b" label="Option B" />
            </RadioGroup>
          </ComponentCard>

          <ComponentCard
            name="Switch"
            description="Toggles between on and off."
            storyPath="components-lv1-switch"
          >
            <Switch label="Enable" defaultChecked />
          </ComponentCard>

          <ComponentCard
            name="EmptyState"
            description="Shows that there is nothing here yet."
            storyPath="components-lv2-emptystate"
          >
            <div className="w-44 scale-90">
              <EmptyState size="sm" icon={Inbox} title="No messages" />
            </div>
          </ComponentCard>

          <ComponentCard
            name="DatePicker"
            description="Date input with a calendar, single or as a range."
            storyPath="components-lv2-datepicker"
          >
            <div className="w-40">
              <DatePicker size="sm" defaultValue="2026-10-24" aria-label="Date" />
            </div>
          </ComponentCard>
        </div>
      </div>

      {/* 6. Tokens (was "Foundation" — renamed to the new IA vocabulary, #336 deferred) */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-4">Tokens</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {tokenLinks.map((link) => (
            <TokenCard key={link.slug} link={link} />
          ))}
        </div>
      </div>

      {/* 7. Patterns */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-2">Patterns</h2>
        <p className="text-sm text-foreground-muted leading-relaxed mb-6">
          Cross-component recipes and principles — how the primitives compose in practice.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {patternsLinks.map((link) => (
            <TextLinkCard
              key={link.title}
              title={link.title}
              description={link.description}
              {...deepLinkProps(link)}
            />
          ))}
        </div>
      </div>
    </div>
  ),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Overview,Q as __namedExportsOrder,V as default};