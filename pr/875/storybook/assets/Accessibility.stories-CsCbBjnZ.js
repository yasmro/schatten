import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-nMlukCpf.js";import{n as r,t as i}from"./search-DMmW-LR8.js";import{n as a,t as o}from"./Button-rKj7rcXc.js";import{n as s,t as c}from"./Text-kdqUlZ2p.js";import{n as l,t as u}from"./Checkbox-DloBS6bf.js";import{n as d,t as f}from"./Dialog-J4BdOQD_.js";import{n as p,t as m}from"./Field-CD6m4xRO.js";import{n as h,t as g}from"./Input-DZBirk_U.js";import{n as _,r as v,t as y}from"./Radio-DNnMPE8v.js";import{c as b,i as x,l as S,n as C,s as w,t as T}from"./Select-HTSHSNCH.js";import{n as E,t as D}from"./Switch-DO_0kUwh.js";import{a as O,c as k,i as A,n as j,r as M,s as N,t as P,u as F}from"./docs-ui-BXmOEuA1.js";function I(){let[e,t]=L.useState(!1);return R.jsxs(R.Fragment,{children:[R.jsx(o,{onClick:()=>t(!0),children:`Open dialog`}),R.jsx(f,{isOpen:e,onOpenChange:t,title:`Keyboard navigation`,description:`Tab cycles focus within the dialog; Esc closes it.`,actionButton:{label:`Confirm`,onClick:()=>t(!1)},cancelButton:{label:`Cancel`},children:R.jsx(c,{children:`Focus is trapped here while the dialog is open. Press Esc to close.`})})]})}var L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{r(),L=t(),a(),l(),d(),p(),h(),v(),S(),E(),s(),F(),R=n(),z={title:`Patterns/Accessibility`,parameters:{layout:`fullscreen`}},B=({children:e})=>R.jsx(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:e}),V=({children:e})=>R.jsx(`code`,{className:`rounded bg-surface px-1 py-0.5 font-mono text-[0.85em] text-foreground`,children:e}),H=({label:e,children:t})=>R.jsxs(`div`,{className:`border border-border rounded-lg p-4 mb-4`,children:[R.jsx(`h3`,{className:`text-xs font-semibold text-foreground-muted uppercase tracking-wide mb-3`,children:e}),R.jsx(`div`,{className:`flex flex-wrap items-center gap-4`,children:t})]}),U={name:`Overview`,render:()=>R.jsxs(B,{children:[R.jsx(O,{children:`Accessibility`}),R.jsxs(M,{children:[`Schatten targets `,R.jsx(`strong`,{children:`WCAG 2.1 AA`}),`. The pages in this section hold live samples to check that contract on, the contrast exceptions the CI gate suppresses, and the automated-testing setup.`]}),R.jsx(k,{path:`guides/accessibility/`,children:`Accessibility`}),R.jsx(N,{children:`Contributor contracts`}),R.jsxs(A,{children:[`The authoritative, implementer-facing sources of truth are`,` `,R.jsx(V,{children:`.claude/rules/component-architecture.md §8`}),` (the a11y contract every lv1 must satisfy), `,R.jsx(V,{children:`.claude/rules/field-context-guideline.md`}),` (how form state and descriptions are wired), and `,R.jsx(V,{children:`.claude/rules/state-token-guideline.md`}),` (the contrast-audited state tokens).`]})]})},W={name:`Focus visibility`,render:()=>R.jsxs(B,{children:[R.jsx(O,{children:`Focus visibility`}),R.jsxs(M,{children:[`Press `,R.jsx(V,{children:`Tab`}),` to move focus across the row below and watch the ring appear. Toggle the Storybook `,R.jsx(`strong`,{children:`Theme`}),` toolbar between light and dark: the ring stays visible in both Modes.`]}),R.jsxs(H,{label:`Tab through these`,children:[R.jsx(o,{children:`Primary`}),R.jsx(o,{variant:`secondary`,children:`Secondary`}),R.jsx(o,{variant:`link`,children:`Link`}),R.jsx(g,{"aria-label":`Sample input`,placeholder:`Input`,className:`w-40`}),R.jsx(u,{label:`Checkbox`}),R.jsx(D,{label:`Switch`}),R.jsxs(T,{children:[R.jsx(w,{"aria-label":`Select demo`,className:`w-40`,children:R.jsx(b,{placeholder:`Select`})}),R.jsxs(C,{children:[R.jsx(x,{value:`a`,children:`Option A`}),R.jsx(x,{value:`b`,children:`Option B`})]})]})]})]})},G={name:`ARIA conventions`,render:()=>R.jsxs(B,{children:[R.jsx(O,{children:`ARIA conventions`}),R.jsxs(M,{children:[`Inspect the rendered DOM: the invalid input carries`,` `,R.jsx(V,{children:`aria-invalid="true"`}),` and an `,R.jsx(V,{children:`aria-describedby`}),` pointing at the error text; the icon-only button exposes its name via `,R.jsx(V,{children:`aria-label`}),`; the loading button sets `,R.jsx(V,{children:`aria-busy`}),`, and its spinner is read as "Loading".`]}),R.jsx(H,{label:`aria-invalid + aria-describedby (via Field)`,children:R.jsx(m,{label:`Email`,error:`Enter a valid email address.`,className:`w-72`,children:R.jsx(g,{type:`email`,defaultValue:`not-an-email`})})}),R.jsxs(H,{label:`aria-label (icon-only Button)`,children:[R.jsx(o,{icon:i,"aria-label":`Search`}),R.jsx(c,{color:`muted`,size:`sm`,children:`getByRole('button', { name: 'Search' }) resolves this.`})]}),R.jsx(H,{label:`aria-busy (loading Button)`,children:R.jsx(o,{isLoading:!0,children:`Saving`})})]})},K={name:`Contrast`,parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}},render:()=>R.jsxs(B,{children:[R.jsx(O,{children:`Color contrast`}),R.jsxs(M,{children:[`The swatch matrices that audit every state token, in both Modes, are in`,` `,R.jsx(V,{children:`Tokens/Color`}),`. The measured ratios are on the site.`]}),R.jsx(N,{children:`Foreground tiers on a surface`}),R.jsxs(A,{children:[R.jsx(V,{children:`text-foreground`}),` and `,R.jsx(V,{children:`text-foreground-muted`}),` clear 4.5 : 1 on the background and on a surface in both Modes. On `,R.jsx(V,{children:`surface-hover`}),` in dark mode, muted is 3.98 : 1. `,R.jsx(V,{children:`text-foreground-subtle`}),` clears 3 : 1 only: large or incidental text.`]}),R.jsxs(`div`,{className:`rounded-lg border border-border bg-surface p-6 flex flex-col gap-1`,children:[R.jsxs(`p`,{className:`text-foreground`,children:[R.jsx(V,{children:`text-foreground`}),` on `,R.jsx(V,{children:`bg-surface`}),` — primary body text, meets AA.`]}),R.jsxs(`p`,{className:`text-foreground-muted`,children:[R.jsx(V,{children:`text-foreground-muted`}),` on `,R.jsx(V,{children:`bg-surface`}),` — secondary text, meets AA.`]}),R.jsxs(`p`,{className:`text-foreground-subtle`,children:[R.jsx(V,{children:`text-foreground-subtle`}),` on `,R.jsx(V,{children:`bg-surface`}),` — tertiary, large / incidental only.`]})]}),R.jsx(N,{children:`Intentional AA exceptions`}),R.jsxs(A,{children:[`Four patterns are exempt from the 4.5 : 1 body-text line — three design exceptions plus one portal-testing artifact. These are the `,R.jsx(`em`,{children:`only`}),` `,R.jsx(V,{children:`color-contrast`}),` findings the CI a11y gate (#346) suppresses — each via a documented, story-scoped`,` `,R.jsx(V,{children:`disableRules(['color-contrast'])`}),` in the component's`,` `,R.jsx(V,{children:`*.vrt.spec.ts`}),` (mirrored in the story's `,R.jsx(V,{children:`parameters.a11y`}),`). A blanket disable is never allowed; anything outside this table must clear AA. See`,` `,R.jsx(V,{children:`.claude/rules/state-token-guideline.md`}),` for the token rationale.`]}),R.jsx(j,{headers:[`Exception`,`Where it appears`,`Why it is AA-exempt`],rows:[{key:`solid`,cells:[`Solid treatments`,`Badge / Callout / Toast appearance="solid" with variant="success" or "info", in light mode`,`White text on these two fills is 4.26 : 1 (success) and 4.44 : 1 (info). Darkening the fill would cost its vividness. Every other solid fill clears 4.5 : 1. Use appearance="subtle" where the text has to meet AA.`]},{key:`inverted`,cells:[`Inverted-on-saturated`,`Button variant="inverted"; Text color="inverted" / "inverted-muted" / "inverted-subtle"`,`The inverted foreground tiers sit on saturated surfaces and are incidental / large-only by design — the inverted analogue of the foreground-subtle tier.`]},{key:`subtle`,cells:[`foreground-subtle (tertiary)`,`Text color="subtle"; faint helper / placeholder-like copy`,`The third foreground tier clears the 3 : 1 large-text line but is intentionally below 4.5 : 1 at small sizes. Never use it for body copy.`]},{key:`overlay`,cells:[`Dialog overlay compositing (test artifact)`,`Dialog *.vrt.spec.ts a11y tests — every story`,`The full-page portal spec has axe compositing the aria-hidden trigger sitting behind the semi-transparent modal overlay into a blended, non-readable pair. A portal-pattern testing artifact, not a real content-contrast issue — the dialog text itself clears AA.`]}]})]})},q={name:`Keyboard interaction`,render:()=>R.jsxs(B,{children:[R.jsx(O,{children:`Keyboard interaction`}),R.jsxs(M,{children:[`Operate each widget below without a mouse: open the dialog and press `,R.jsx(V,{children:`Esc`}),`; arrow through the select and the radio group. Radix implements the key handling, so the contract on our side is `,R.jsx(`strong`,{children:`not to break it`}),` (no swallowing `,R.jsx(V,{children:`onKeyDown`}),`, no stealing focus).`]}),R.jsx(H,{label:`Dialog — Esc to close, Tab trap`,children:R.jsx(I,{})}),R.jsx(H,{label:`Select — arrow keys + Enter`,children:R.jsxs(T,{children:[R.jsx(w,{"aria-label":`Fruit`,className:`w-48`,children:R.jsx(b,{placeholder:`Pick a fruit`})}),R.jsxs(C,{children:[R.jsx(x,{value:`apple`,children:`Apple`}),R.jsx(x,{value:`banana`,children:`Banana`}),R.jsx(x,{value:`cherry`,children:`Cherry`})]})]})}),R.jsx(H,{label:`Radio group — arrow keys`,children:R.jsxs(_,{defaultValue:`a`,className:`flex-row gap-4`,children:[R.jsx(y,{value:`a`,label:`Option A`}),R.jsx(y,{value:`b`,label:`Option B`}),R.jsx(y,{value:`c`,label:`Option C`})]})})]})},J={name:`Automated testing`,render:()=>R.jsxs(B,{children:[R.jsx(O,{children:`Automated testing`}),R.jsx(M,{children:`The a11y contract is enforced by two complementary axe surfaces — one in CI, one at dev time — pinned to the same rule set so "green in the panel" maps to "green in CI".`}),R.jsx(N,{children:`axe in every VRT spec`}),R.jsxs(A,{children:[`Each lv1 `,R.jsx(V,{children:`*.vrt.spec.ts`}),` pairs every screenshot with an`,` `,R.jsx(V,{children:`@axe-core/playwright`}),` scan (as a separate test, so a visual failure never masks an a11y failure). Always pin the WCAG tag set, or axe also runs best-practice rules that flag the Storybook iframe itself on every story.`]}),R.jsx(P,{children:`const results = await new AxeBuilder({ page })
  .include('#storybook-root')
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
  .analyze()

expect(results.violations).toEqual([])`}),R.jsx(N,{children:`The addon-a11y panel`}),R.jsxs(A,{children:[`Storybook's `,R.jsx(V,{children:`addon-a11y`}),` runs the same axe surface against the rendered story in the `,R.jsx(`strong`,{children:`Accessibility`}),` panel — the dev-time companion to the CI assertion. Because it scans after the theme decorator applies `,R.jsx(V,{children:`.dark`}),` /`,` `,R.jsx(V,{children:`data-theme`}),`, toggling the Theme toolbar surfaces dark-mode and seasonal contrast issues for free.`]}),R.jsx(N,{children:`Run it`}),R.jsx(P,{children:`pnpm test:a11y    # a11y scans only, in the local browser
pnpm test:vrt     # screenshots only, in the Playwright Docker image`}),R.jsx(N,{children:`Status: blocking gate`}),R.jsxs(A,{children:[`The CI a11y job `,R.jsx(`strong`,{children:`blocks`}),` (#346) — it propagates the Playwright exit code, so a new WCAG 2.1 A/AA violation fails the PR (the full violation list is still tee'd into the job summary). The only `,R.jsx(V,{children:`color-contrast`}),` findings that remain are the intentional exceptions inventoried on the `,R.jsx(`strong`,{children:`Contrast`}),` page of this section, each suppressed with a documented, story-scoped`,` `,R.jsx(V,{children:`disableRules(['color-contrast'])`}),`. One other rule id carries a documented exception: `,R.jsx(V,{children:`aria-hidden-focus`}),` on open Radix poppers (Select / DropdownMenu / Popover) — while open, Radix hides the page behind the popper via`,` `,R.jsx(V,{children:`aria-hidden`}),` but leaves the trigger focusable, a known Radix behavior not fixable from Schatten; the disable is scoped to the open-state a11y tests only. These two rule ids are the `,R.jsx(`em`,{children:`entire`}),` allowed set (see`,` `,R.jsx(V,{children:`.claude/rules/vrt-spec-guideline.md`}),` §a11y assertions). The addon panel runs in manual mode (`,R.jsx(V,{children:`globals.a11y.manual`}),`) so its automatic preview run does not race the Playwright suite; addon-a11y stays the on-demand dev companion — click`,` `,R.jsx(`strong`,{children:`Run accessibility scan`}),` in the Accessibility panel to scan the current story.`]})]})},Y=[`Overview`,`FocusVisibility`,`AriaConventions`,`Contrast`,`Keyboard`,`AutomatedTesting`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Overview',
  render: () => (
    <Page>
      <PageTitle>Accessibility</PageTitle>
      <Lead>
        Schatten targets <strong>WCAG 2.1 AA</strong>. The pages in this section hold live samples
        to check that contract on, the contrast exceptions the CI gate suppresses, and the
        automated-testing setup.
      </Lead>
      <SiteLink path="guides/accessibility/">Accessibility</SiteLink>

      <SectionTitle>Contributor contracts</SectionTitle>
      <Note>
        The authoritative, implementer-facing sources of truth are{' '}
        <Code>.claude/rules/component-architecture.md §8</Code> (the a11y contract every lv1 must
        satisfy), <Code>.claude/rules/field-context-guideline.md</Code> (how form state and
        descriptions are wired), and <Code>.claude/rules/state-token-guideline.md</Code> (the
        contrast-audited state tokens).
      </Note>
    </Page>
  ),
}`,...U.parameters?.docs?.source},description:{story:`§1 — Entry page: the site link and the contributor contracts.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Focus visibility',
  render: () => (
    <Page>
      <PageTitle>Focus visibility</PageTitle>
      <Lead>
        Press <Code>Tab</Code> to move focus across the row below and watch the ring appear. Toggle
        the Storybook <strong>Theme</strong> toolbar between light and dark: the ring stays visible
        in both Modes.
      </Lead>
      <Demo label="Tab through these">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="link">Link</Button>
        <Input aria-label="Sample input" placeholder="Input" className="w-40" />
        <Checkbox label="Checkbox" />
        <Switch label="Switch" />
        <Select>
          <SelectTrigger aria-label="Select demo" className="w-40">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
      </Demo>
    </Page>
  ),
}`,...W.parameters?.docs?.source},description:{story:"§2 — Focus visibility. The ring is a `box-shadow` authored per component in\n`.st-{block}:focus-visible`, driven by `--color-ring` / `--color-ring-offset`.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'ARIA conventions',
  render: () => (
    <Page>
      <PageTitle>ARIA conventions</PageTitle>
      <Lead>
        Inspect the rendered DOM: the invalid input carries{' '}
        <Code>aria-invalid=&quot;true&quot;</Code> and an <Code>aria-describedby</Code> pointing at
        the error text; the icon-only button exposes its name via <Code>aria-label</Code>; the
        loading button sets <Code>aria-busy</Code>, and its spinner is read as &quot;Loading&quot;.
      </Lead>
      <Demo label="aria-invalid + aria-describedby (via Field)">
        <Field label="Email" error="Enter a valid email address." className="w-72">
          <Input type="email" defaultValue="not-an-email" />
        </Field>
      </Demo>
      <Demo label="aria-label (icon-only Button)">
        <Button icon={Search} aria-label="Search" />
        <Text color="muted" size="sm">
          getByRole(&apos;button&apos;, &#123; name: &apos;Search&apos; &#125;) resolves this.
        </Text>
      </Demo>
      <Demo label="aria-busy (loading Button)">
        <Button isLoading>Saving</Button>
      </Demo>
    </Page>
  ),
}`,...G.parameters?.docs?.source},description:{story:`§3 — ARIA conventions. Live controls whose attributes are read in DevTools.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Contrast',
  parameters: {
    // The foreground-tier demo deliberately renders text-foreground-subtle —
    // the tertiary tier documented as large/incidental-text-only (#344 / #346
    // intentional exception). axe flags it here by design.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  render: () => (
    <Page>
      <PageTitle>Color contrast</PageTitle>
      <Lead>
        The swatch matrices that audit every state token, in both Modes, are in{' '}
        <Code>Tokens/Color</Code>. The measured ratios are on the site.
      </Lead>

      <SectionTitle>Foreground tiers on a surface</SectionTitle>
      <Note>
        <Code>text-foreground</Code> and <Code>text-foreground-muted</Code> clear 4.5 : 1 on the
        background and on a surface in both Modes. On <Code>surface-hover</Code> in dark mode, muted
        is 3.98 : 1. <Code>text-foreground-subtle</Code> clears 3 : 1 only: large or incidental
        text.
      </Note>
      <div className="rounded-lg border border-border bg-surface p-6 flex flex-col gap-1">
        <p className="text-foreground">
          <Code>text-foreground</Code> on <Code>bg-surface</Code> — primary body text, meets AA.
        </p>
        <p className="text-foreground-muted">
          <Code>text-foreground-muted</Code> on <Code>bg-surface</Code> — secondary text, meets AA.
        </p>
        <p className="text-foreground-subtle">
          <Code>text-foreground-subtle</Code> on <Code>bg-surface</Code> — tertiary, large /
          incidental only.
        </p>
      </div>

      <SectionTitle>Intentional AA exceptions</SectionTitle>
      <Note>
        Four patterns are exempt from the 4.5 : 1 body-text line — three design exceptions plus one
        portal-testing artifact. These are the <em>only</em> <Code>color-contrast</Code> findings
        the CI a11y gate (#346) suppresses — each via a documented, story-scoped{' '}
        <Code>disableRules([&apos;color-contrast&apos;])</Code> in the component&apos;s{' '}
        <Code>*.vrt.spec.ts</Code> (mirrored in the story&apos;s <Code>parameters.a11y</Code>). A
        blanket disable is never allowed; anything outside this table must clear AA. See{' '}
        <Code>.claude/rules/state-token-guideline.md</Code> for the token rationale.
      </Note>
      <DocsTable
        headers={['Exception', 'Where it appears', 'Why it is AA-exempt']}
        rows={[
          {
            key: 'solid',
            cells: [
              'Solid treatments',
              'Badge / Callout / Toast appearance="solid" with variant="success" or "info", in light mode',
              'White text on these two fills is 4.26 : 1 (success) and 4.44 : 1 (info). Darkening the fill would cost its vividness. Every other solid fill clears 4.5 : 1. Use appearance="subtle" where the text has to meet AA.',
            ],
          },
          {
            key: 'inverted',
            cells: [
              'Inverted-on-saturated',
              'Button variant="inverted"; Text color="inverted" / "inverted-muted" / "inverted-subtle"',
              'The inverted foreground tiers sit on saturated surfaces and are incidental / large-only by design — the inverted analogue of the foreground-subtle tier.',
            ],
          },
          {
            key: 'subtle',
            cells: [
              'foreground-subtle (tertiary)',
              'Text color="subtle"; faint helper / placeholder-like copy',
              'The third foreground tier clears the 3 : 1 large-text line but is intentionally below 4.5 : 1 at small sizes. Never use it for body copy.',
            ],
          },
          {
            key: 'overlay',
            cells: [
              'Dialog overlay compositing (test artifact)',
              'Dialog *.vrt.spec.ts a11y tests — every story',
              'The full-page portal spec has axe compositing the aria-hidden trigger sitting behind the semi-transparent modal overlay into a blended, non-readable pair. A portal-pattern testing artifact, not a real content-contrast issue — the dialog text itself clears AA.',
            ],
          },
        ]}
      />
    </Page>
  ),
}`,...K.parameters?.docs?.source},description:{story:`§4 — Color contrast. The foreground tiers rendered live, and the exceptions
the CI a11y gate suppresses.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Keyboard interaction',
  render: () => (
    <Page>
      <PageTitle>Keyboard interaction</PageTitle>
      <Lead>
        Operate each widget below without a mouse: open the dialog and press <Code>Esc</Code>; arrow
        through the select and the radio group. Radix implements the key handling, so the contract
        on our side is <strong>not to break it</strong> (no swallowing <Code>onKeyDown</Code>, no
        stealing focus).
      </Lead>
      <Demo label="Dialog — Esc to close, Tab trap">
        <KeyboardDialogDemo />
      </Demo>
      <Demo label="Select — arrow keys + Enter">
        <Select>
          <SelectTrigger aria-label="Fruit" className="w-48">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
      </Demo>
      <Demo label="Radio group — arrow keys">
        <RadioGroup defaultValue="a" className="flex-row gap-4">
          <Radio value="a" label="Option A" />
          <Radio value="b" label="Option B" />
          <Radio value="c" label="Option C" />
        </RadioGroup>
      </Demo>
    </Page>
  ),
}`,...q.parameters?.docs?.source},description:{story:`§5 — Keyboard. Widgets to operate without a mouse.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Automated testing',
  render: () => (
    <Page>
      <PageTitle>Automated testing</PageTitle>
      <Lead>
        The a11y contract is enforced by two complementary axe surfaces — one in CI, one at dev time
        — pinned to the same rule set so &quot;green in the panel&quot; maps to &quot;green in
        CI&quot;.
      </Lead>

      <SectionTitle>axe in every VRT spec</SectionTitle>
      <Note>
        Each lv1 <Code>*.vrt.spec.ts</Code> pairs every screenshot with an{' '}
        <Code>@axe-core/playwright</Code> scan (as a separate test, so a visual failure never masks
        an a11y failure). Always pin the WCAG tag set, or axe also runs best-practice rules that
        flag the Storybook iframe itself on every story.
      </Note>
      <CodeBlock>{\`const results = await new AxeBuilder({ page })
  .include('#storybook-root')
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
  .analyze()

expect(results.violations).toEqual([])\`}</CodeBlock>

      <SectionTitle>The addon-a11y panel</SectionTitle>
      <Note>
        Storybook&apos;s <Code>addon-a11y</Code> runs the same axe surface against the rendered
        story in the <strong>Accessibility</strong> panel — the dev-time companion to the CI
        assertion. Because it scans after the theme decorator applies <Code>.dark</Code> /{' '}
        <Code>data-theme</Code>, toggling the Theme toolbar surfaces dark-mode and seasonal contrast
        issues for free.
      </Note>

      <SectionTitle>Run it</SectionTitle>
      <CodeBlock>{\`pnpm test:a11y    # a11y scans only, in the local browser
pnpm test:vrt     # screenshots only, in the Playwright Docker image\`}</CodeBlock>

      <SectionTitle>Status: blocking gate</SectionTitle>
      <Note>
        The CI a11y job <strong>blocks</strong> (#346) — it propagates the Playwright exit code, so
        a new WCAG 2.1 A/AA violation fails the PR (the full violation list is still tee&apos;d into
        the job summary). The only <Code>color-contrast</Code> findings that remain are the
        intentional exceptions inventoried on the <strong>Contrast</strong> page of this section,
        each suppressed with a documented, story-scoped{' '}
        <Code>disableRules([&apos;color-contrast&apos;])</Code>. One other rule id carries a
        documented exception: <Code>aria-hidden-focus</Code> on open Radix poppers (Select /
        DropdownMenu / Popover) — while open, Radix hides the page behind the popper via{' '}
        <Code>aria-hidden</Code> but leaves the trigger focusable, a known Radix behavior not
        fixable from Schatten; the disable is scoped to the open-state a11y tests only. These two
        rule ids are the <em>entire</em> allowed set (see{' '}
        <Code>.claude/rules/vrt-spec-guideline.md</Code> §a11y assertions). The addon panel runs in
        manual mode (<Code>globals.a11y.manual</Code>) so its automatic preview run does not race
        the Playwright suite; addon-a11y stays the on-demand dev companion — click{' '}
        <strong>Run accessibility scan</strong> in the Accessibility panel to scan the current
        story.
      </Note>
    </Page>
  ),
}`,...J.parameters?.docs?.source},description:{story:`§6 — Automated testing. axe in every VRT spec (#147) + the addon-a11y panel
(#148), pinned to the WCAG 2.1 A/AA tag set. The CI gate is blocking (#346).`,...J.parameters?.docs?.description}}}})))()}X();export{G as AriaConventions,J as AutomatedTesting,K as Contrast,W as FocusVisibility,q as Keyboard,U as Overview,Y as __namedExportsOrder,z as default};