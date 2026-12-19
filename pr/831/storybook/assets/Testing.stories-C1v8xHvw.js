import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-DyieglCg.js";import{n as r,t as i}from"./Button-BXPWuTor.js";import{n as a,t as o}from"./Dialog-CKi-Ac_0.js";import{n as s,t as c}from"./Field-DlCEnJ3H.js";import{a as l,i as u,n as d,r as f,t as p}from"./Tooltip-sUUjhy2F.js";import{n as m,t as h}from"./Input-C_g_CfpE.js";import{c as g,i as _,l as v,n as y,s as b,t as x}from"./Select-BUDRlaGn.js";import{a as S,i as C,n as w,t as T}from"./Toaster-sUJJwacG.js";import{a as E,c as D,i as O,l as k,r as A,s as j,u as M}from"./docs-ui-wSyondhE.js";function N(){let[e,t]=(0,F.useState)(!1);return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(i,{"data-testid":`delete-open`,onClick:()=>t(!0),children:`Delete account`}),(0,I.jsx)(o,{isOpen:e,onOpenChange:t,title:`Delete account`,description:`This action cannot be undone.`,actionButton:{label:`Delete`,variant:`destructive`,onClick:()=>t(!1)},cancelButton:{label:`Cancel`},children:(0,I.jsx)(`p`,{"data-testid":`delete-message`,children:`Are you sure you want to delete your account?`})})]})}function P(){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(i,{onClick:()=>S({title:`Saved successfully`,variant:`success`}),children:`Save`}),(0,I.jsx)(T,{})]})}var F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{F=t(),r(),a(),s(),m(),v(),C(),w(),l(),M(),I=n(),L={title:`Patterns/Testing`,parameters:{layout:`fullscreen`}},R=({children:e})=>(0,I.jsx)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:e}),z=({children:e})=>(0,I.jsx)(`code`,{className:`rounded bg-surface px-1 py-0.5 font-mono text-[0.85em] text-foreground`,children:e}),B=({label:e,children:t})=>(0,I.jsxs)(`div`,{className:`border border-border rounded-lg p-4 mb-4`,children:[(0,I.jsx)(`h3`,{className:`text-xs font-semibold text-foreground-muted uppercase tracking-wide mb-3`,children:e}),(0,I.jsx)(`div`,{className:`flex flex-wrap items-center gap-4`,children:t})]}),V={name:`Overview`,render:()=>(0,I.jsxs)(R,{children:[(0,I.jsx)(E,{children:`Testing`}),(0,I.jsxs)(A,{children:[`Live demos of where a `,(0,I.jsx)(z,{children:`data-testid`}),` lands on Schatten components. Open DevTools and inspect each one.`]}),(0,I.jsx)(D,{path:`guides/testing/`,children:`Testing`}),(0,I.jsx)(j,{children:`Contributor contract`}),(0,I.jsxs)(O,{children:[`The implementer-facing source of truth is`,` `,(0,I.jsx)(z,{children:`.claude/rules/component-testid-guideline.md`}),`: forward`,` `,(0,I.jsx)(z,{children:`{...props}`}),` to the root element, and never emit a `,(0,I.jsx)(z,{children:`data-testid`}),` `,`from inside the library. These demos follow it; when the two disagree, the rule wins.`]})]})},H={name:`1. data-testid on the root`,render:()=>(0,I.jsxs)(R,{children:[(0,I.jsx)(E,{children:`1. data-testid on the root`}),(0,I.jsxs)(A,{children:[`The component spreads `,(0,I.jsx)(z,{children:`{...props}`}),` onto its root, so the attribute is on the native `,(0,I.jsx)(z,{children:`<button>`}),`. `,(0,I.jsx)(z,{children:`data-cy`}),` and any other attribute work the same way.`]}),(0,I.jsx)(B,{label:`A button with a testid`,children:(0,I.jsx)(i,{"data-testid":`submit-btn`,children:`Save`})})]})},U={name:`2. Compound components`,render:()=>(0,I.jsxs)(R,{children:[(0,I.jsx)(E,{children:`2. Compound components`}),(0,I.jsx)(A,{children:`Each part forwards its own props, so every part takes its own testid.`}),(0,I.jsx)(B,{label:`Select with a testid on every part (open it)`,children:(0,I.jsxs)(x,{children:[(0,I.jsx)(b,{"aria-label":`Country`,"data-testid":`country-trigger`,className:`w-56`,children:(0,I.jsx)(g,{placeholder:`Country`})}),(0,I.jsxs)(y,{"data-testid":`country-content`,children:[(0,I.jsx)(_,{value:`jp`,"data-testid":`country-item-jp`,children:`Japan`}),(0,I.jsx)(_,{value:`us`,"data-testid":`country-item-us`,children:`United States`})]})]})})]})},W={name:`3. asChild trigger caveat`,render:()=>(0,I.jsxs)(R,{children:[(0,I.jsx)(E,{children:`3. asChild trigger caveat`}),(0,I.jsxs)(A,{children:[`When the child of `,(0,I.jsx)(z,{children:`TooltipTrigger`}),` is an element, the trigger merges its props onto that child, so the testid lands on `,(0,I.jsx)(`em`,{children:`your`}),` element. When the child is text, the trigger renders a `,(0,I.jsx)(z,{children:`<button>`}),` and the testid is on it.`]}),(0,I.jsx)(B,{label:`Text child → Schatten renders the button → testid on it (hover)`,children:(0,I.jsx)(f,{delayDuration:100,children:(0,I.jsxs)(p,{children:[(0,I.jsx)(u,{"data-testid":`help-text`,children:`Hover for help`}),(0,I.jsx)(d,{children:`Saved drafts stay for 30 days.`})]})})}),(0,I.jsx)(B,{label:`Element child → asChild merges testid onto your Button (hover)`,children:(0,I.jsx)(f,{delayDuration:100,children:(0,I.jsxs)(p,{children:[(0,I.jsx)(u,{"data-testid":`help-element`,children:(0,I.jsx)(i,{variant:`secondary`,children:`Help`})}),(0,I.jsx)(d,{children:`Saved drafts stay for 30 days.`})]})})})]})},G={name:`4. Portal-rendered content`,render:()=>(0,I.jsxs)(R,{children:[(0,I.jsx)(E,{children:`4. Portal-rendered content`}),(0,I.jsxs)(A,{children:[`The listbox is added to the end of `,(0,I.jsx)(z,{children:`document.body`}),`, outside the trigger and outside `,(0,I.jsx)(z,{children:`#storybook-root`}),`. Its testid goes on `,(0,I.jsx)(z,{children:`SelectContent`}),`, and a query has to start from the page.`]}),(0,I.jsx)(B,{label:`Open the select — the listbox is portaled to body`,children:(0,I.jsxs)(x,{children:[(0,I.jsx)(b,{"aria-label":`Fruit`,"data-testid":`fruit-trigger`,className:`w-56`,children:(0,I.jsx)(g,{placeholder:`Pick a fruit`})}),(0,I.jsxs)(y,{"data-testid":`fruit-content`,children:[(0,I.jsx)(_,{value:`apple`,children:`Apple`}),(0,I.jsx)(_,{value:`banana`,children:`Banana`}),(0,I.jsx)(_,{value:`cherry`,children:`Cherry`})]})]})})]})},K={name:`5. Curated-props components`,render:()=>(0,I.jsxs)(R,{children:[(0,I.jsx)(E,{children:`5. Curated-props components`}),(0,I.jsxs)(A,{children:[`Dialog and Toast do `,(0,I.jsx)(`strong`,{children:`not`}),` forward unknown attributes, and neither do Field and FieldSet.`]}),(0,I.jsx)(k,{children:`Dialog — put the testid on your children`}),(0,I.jsxs)(O,{children:[`The testid is on the paragraph passed as `,(0,I.jsx)(z,{children:`children`}),`. The frame is found with`,` `,(0,I.jsx)(z,{children:`getByRole('dialog', { name })`}),`.`]}),(0,I.jsx)(B,{label:`Open the dialog (rendered into a Portal)`,children:(0,I.jsx)(N,{})}),(0,I.jsx)(k,{children:`Toast — imperative, so query by text`}),(0,I.jsxs)(O,{children:[(0,I.jsx)(z,{children:`toast({ … })`}),` takes no JSX, so there is no element to put a testid on, and the toast element has `,(0,I.jsx)(`strong`,{children:`no role`}),`: Sonner announces its content through a separate live region. Query by the text, or by `,(0,I.jsx)(z,{children:`li[data-sonner-toast]`}),` for the element itself.`]}),(0,I.jsx)(B,{label:`Fire a toast`,children:(0,I.jsx)(P,{})})]})},q={name:`6. Form fields`,render:()=>(0,I.jsxs)(R,{children:[(0,I.jsx)(E,{children:`6. Form fields`}),(0,I.jsx)(A,{children:`Field does not forward a testid, so it goes on the input passed as a child.`}),(0,I.jsx)(B,{label:`Field + Input with a testid`,children:(0,I.jsx)(c,{label:`Email`,error:`Enter a valid email address.`,className:`w-72`,children:(0,I.jsx)(h,{type:`email`,"data-testid":`email-input`,defaultValue:`not-an-email`})})})]})},J=[`Overview`,`RootPassThrough`,`CompoundComponents`,`AsChildCaveat`,`PortalContent`,`CuratedPropsExceptions`,`FormFields`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Overview',
  render: () => (
    <Page>
      <PageTitle>Testing</PageTitle>
      <Lead>
        Live demos of where a <Code>data-testid</Code> lands on Schatten components. Open DevTools
        and inspect each one.
      </Lead>
      <SiteLink path="guides/testing/">Testing</SiteLink>

      <SectionTitle>Contributor contract</SectionTitle>
      <Note>
        The implementer-facing source of truth is{' '}
        <Code>.claude/rules/component-testid-guideline.md</Code>: forward{' '}
        <Code>{'{...props}'}</Code> to the root element, and never emit a <Code>data-testid</Code>{' '}
        from inside the library. These demos follow it; when the two disagree, the rule wins.
      </Note>
    </Page>
  ),
}`,...V.parameters?.docs?.source},description:{story:`Entry page: the site link and the contributor contract.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: '1. data-testid on the root',
  render: () => (
    <Page>
      <PageTitle>1. data-testid on the root</PageTitle>
      <Lead>
        The component spreads <Code>{'{...props}'}</Code> onto its root, so the attribute is on the
        native <Code>&lt;button&gt;</Code>. <Code>data-cy</Code> and any other attribute work the
        same way.
      </Lead>

      <Demo label="A button with a testid">
        <Button data-testid="submit-btn">Save</Button>
      </Demo>
    </Page>
  ),
}`,...H.parameters?.docs?.source},description:{story:"§1 — Root pass-through. Every component spreads `...props` onto its root, so\n`data-testid` (and `data-cy`, `data-test`, …) ride straight through.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: '2. Compound components',
  render: () => (
    <Page>
      <PageTitle>2. Compound components</PageTitle>
      <Lead>Each part forwards its own props, so every part takes its own testid.</Lead>

      <Demo label="Select with a testid on every part (open it)">
        <Select>
          <SelectTrigger aria-label="Country" data-testid="country-trigger" className="w-56">
            <SelectValue placeholder="Country" />
          </SelectTrigger>
          <SelectContent data-testid="country-content">
            <SelectItem value="jp" data-testid="country-item-jp">
              Japan
            </SelectItem>
            <SelectItem value="us" data-testid="country-item-us">
              United States
            </SelectItem>
          </SelectContent>
        </Select>
      </Demo>
    </Page>
  ),
}`,...U.parameters?.docs?.source},description:{story:`§2 — Compound components. Each named sub-component forwards its own props, so
every part can carry an independent testid. Select is the canonical example.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: '3. asChild trigger caveat',
  render: () => (
    <Page>
      <PageTitle>3. asChild trigger caveat</PageTitle>
      <Lead>
        When the child of <Code>TooltipTrigger</Code> is an element, the trigger merges its props
        onto that child, so the testid lands on <em>your</em> element. When the child is text, the
        trigger renders a <Code>&lt;button&gt;</Code> and the testid is on it.
      </Lead>

      <Demo label="Text child → Schatten renders the button → testid on it (hover)">
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger data-testid="help-text">Hover for help</TooltipTrigger>
            <TooltipContent>Saved drafts stay for 30 days.</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </Demo>

      <Demo label="Element child → asChild merges testid onto your Button (hover)">
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger data-testid="help-element">
              <Button variant="secondary">Help</Button>
            </TooltipTrigger>
            <TooltipContent>Saved drafts stay for 30 days.</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </Demo>
    </Page>
  ),
}`,...W.parameters?.docs?.source},description:{story:`§3 — asChild caveat. A Trigger whose child is an element merges its props onto
that child (Radix Slot), so the testid lands on the child, not on a wrapper.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: '4. Portal-rendered content',
  render: () => (
    <Page>
      <PageTitle>4. Portal-rendered content</PageTitle>
      <Lead>
        The listbox is added to the end of <Code>document.body</Code>, outside the trigger and
        outside <Code>#storybook-root</Code>. Its testid goes on <Code>SelectContent</Code>, and a
        query has to start from the page.
      </Lead>

      <Demo label="Open the select — the listbox is portaled to body">
        <Select>
          <SelectTrigger aria-label="Fruit" data-testid="fruit-trigger" className="w-56">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent data-testid="fruit-content">
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
      </Demo>
    </Page>
  ),
}`,...G.parameters?.docs?.source},description:{story:`§4 — Portal content. SelectContent / TooltipContent render into document.body,
outside the component subtree. Put the testid on the Content, scope from page.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: '5. Curated-props components',
  render: () => (
    <Page>
      <PageTitle>5. Curated-props components</PageTitle>
      <Lead>
        Dialog and Toast do <strong>not</strong> forward unknown attributes, and neither do Field
        and FieldSet.
      </Lead>

      <SubsectionTitle>Dialog — put the testid on your children</SubsectionTitle>
      <Note>
        The testid is on the paragraph passed as <Code>children</Code>. The frame is found with{' '}
        <Code>{"getByRole('dialog', { name })"}</Code>.
      </Note>
      <Demo label="Open the dialog (rendered into a Portal)">
        <DialogTestidDemo />
      </Demo>

      <SubsectionTitle>Toast — imperative, so query by text</SubsectionTitle>
      <Note>
        <Code>{'toast({ … })'}</Code> takes no JSX, so there is no element to put a testid on, and
        the toast element has <strong>no role</strong>: Sonner announces its content through a
        separate live region. Query by the text, or by <Code>li[data-sonner-toast]</Code> for the
        element itself.
      </Note>
      <Demo label="Fire a toast">
        <ToastTestidDemo />
      </Demo>
    </Page>
  ),
}`,...K.parameters?.docs?.source},description:{story:"§5 — Curated-props exceptions. Dialog and Toast expose a curated prop surface\n(no `...rest` pass-through). Address their children / their role instead.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: '6. Form fields',
  render: () => (
    <Page>
      <PageTitle>6. Form fields</PageTitle>
      <Lead>Field does not forward a testid, so it goes on the input passed as a child.</Lead>

      <Demo label="Field + Input with a testid">
        <Field label="Email" error="Enter a valid email address." className="w-72">
          <Input type="email" data-testid="email-input" defaultValue="not-an-email" />
        </Field>
      </Demo>
    </Page>
  ),
}`,...q.parameters?.docs?.source},description:{story:`§6 — Form fields. The testid goes on the input passed as a child.`,...q.parameters?.docs?.description}}}})))()}Y();export{W as AsChildCaveat,U as CompoundComponents,K as CuratedPropsExceptions,q as FormFields,V as Overview,G as PortalContent,H as RootPassThrough,J as __namedExportsOrder,L as default};