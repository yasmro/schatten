import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{g as t,n}from"./iframe-BWwHCFin.js";import{a as r,c as i,i as a,r as o,s,u as c}from"./docs-ui-BJNiAVkN.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{l=t(),c(),u=n(),d={title:`Tokens/Motion`,parameters:{layout:`fullscreen`}},f=[{token:`fast`,value:`100ms`,motion:`quick`,use:`Popover-tier exit`},{token:`base`,value:`150ms`,motion:`base`,use:`Popover-tier enter, overlay-tier exit`},{token:`slow`,value:`200ms`,motion:`expressive`,use:`Overlay-tier enter, feedback`}],p=[{token:`smooth-out`,value:`cubic-bezier(0.22, 1, 0.36, 1)`,use:`Enter — reaches a readable state early`},{token:`in`,value:`ease-in`,use:`Exit — leaves without lingering`}],m=[{name:`overlay-enter`,alias:`st-duration-slow`,status:`applied`,usedBy:`Dialog (overlay + content) — the modal tier`},{name:`overlay-exit`,alias:`st-duration-base`,status:`applied`,usedBy:`Dialog`},{name:`popover-enter`,alias:`st-duration-base`,status:`applied`,usedBy:`Popover, Select, Combobox, Tooltip, DropdownMenu, Accordion — every non-modal surface`},{name:`popover-exit`,alias:`st-duration-fast`,status:`applied`,usedBy:`Popover, Select, Combobox, Tooltip, DropdownMenu, Accordion`},{name:`ease-enter`,alias:`st-ease-smooth-out`,status:`applied`,usedBy:`Dialog, Popover, Select, Combobox, Accordion enter`},{name:`ease-exit`,alias:`st-ease-in`,status:`applied`,usedBy:`Dialog, Popover, Select, Combobox, Accordion exit`},{name:`feedback`,alias:`st-duration-slow`,status:`applied`,usedBy:`Hover / color / state changes in most components, the Switch thumb, the Tabs indicator`},{name:`quick`,alias:`st-duration-fast`,status:`applied`,usedBy:`Table row hover`},{name:`base`,alias:`st-duration-base`,status:`defined-only`,usedBy:`—`},{name:`expressive`,alias:`st-duration-slow`,status:`defined-only`,usedBy:`—`}],h=({status:e})=>e===`applied`?(0,u.jsx)(`span`,{className:`rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success-emphasis`,children:`applied`}):(0,u.jsx)(`span`,{className:`rounded-full bg-warning-subtle px-2 py-0.5 text-xs font-medium text-warning-emphasis`,children:`defined only`}),g=()=>{let[e,t]=(0,l.useState)(!1),[n,r]=(0,l.useState)(!1);return(0,l.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`);r(e.matches);let t=e=>r(e.matches);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),(0,u.jsxs)(`div`,{className:`rounded-xl border border-border p-6`,children:[(0,u.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),className:`rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`,children:e?`Reset knobs`:`Run transition`}),n&&(0,u.jsxs)(a,{children:[(0,u.jsx)(`code`,{children:`prefers-reduced-motion: reduce`}),` is active — the demo runs without a transition, so motion is never forced on you.`]}),(0,u.jsx)(`div`,{className:`mt-5 flex flex-col gap-4`,children:f.map(t=>(0,u.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,u.jsxs)(`span`,{className:`w-40 shrink-0 text-xs font-mono text-foreground`,children:[`--st-duration-`,t.token]}),(0,u.jsx)(`div`,{className:`relative h-8 flex-1 overflow-hidden rounded-lg border border-border bg-surface`,children:(0,u.jsx)(`div`,{"aria-hidden":`true`,className:`absolute top-1 h-6 w-6 rounded bg-theme-500`,style:{left:e?`calc(100% - 1.75rem)`:`0.25rem`,transition:n?`none`:`left var(--st-duration-${t.token}) ease`}})}),(0,u.jsx)(`span`,{className:`w-16 shrink-0 text-right text-xs font-mono text-foreground-muted tabular-nums`,children:t.value})]},t.token))})]})},_={name:`Duration Scale`,render:()=>(0,u.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,u.jsx)(r,{children:`Motion`}),(0,u.jsxs)(o,{children:[`The duration scale and the easing curves, defined in`,` `,(0,u.jsx)(`code`,{children:`src/core/tokens/animation.css`}),`. Component CSS references the semantic`,` `,(0,u.jsx)(`code`,{children:`--motion-*`}),` names only, and never repeats a literal time outside a`,` `,(0,u.jsx)(`code`,{children:`var()`}),` fallback; the rules are in `,(0,u.jsx)(`code`,{children:`.claude/rules/css-api.md §Motion`}),`.`]}),(0,u.jsx)(i,{path:`foundations/motion/`,children:`Motion`}),(0,u.jsx)(s,{children:`Duration scale`}),(0,u.jsxs)(a,{children:[`Press `,(0,u.jsx)(`strong`,{children:`Run transition`}),` to compare the steps: the faster knob settles first.`]}),(0,u.jsx)(g,{}),(0,u.jsx)(`div`,{className:`mt-6 border border-border rounded-xl px-5`,children:f.map(e=>(0,u.jsxs)(`div`,{className:`flex items-center gap-4 py-3 border-b border-border last:border-b-0`,children:[(0,u.jsxs)(`p`,{className:`w-44 shrink-0 text-sm font-medium text-foreground font-mono`,children:[`--st-duration-`,e.token]}),(0,u.jsx)(`code`,{className:`w-16 shrink-0 text-xs text-foreground-muted tabular-nums`,children:e.value}),(0,u.jsxs)(`code`,{className:`w-32 shrink-0 text-xs text-foreground-muted`,children:[`→ --motion-`,e.motion]}),(0,u.jsx)(`p`,{className:`flex-1 text-sm text-foreground-muted`,children:e.use})]},e.token))}),(0,u.jsx)(s,{children:`Easing`}),(0,u.jsxs)(a,{children:[`The `,(0,u.jsx)(`code`,{children:`--st-`}),` prefix keeps these apart from Tailwind v4, which owns`,` `,(0,u.jsx)(`code`,{children:`--ease-out`}),` / `,(0,u.jsx)(`code`,{children:`--ease-in`}),` with different curves.`]}),(0,u.jsx)(`div`,{className:`mt-6 border border-border rounded-xl px-5`,children:p.map(e=>(0,u.jsxs)(`div`,{className:`flex items-center gap-4 py-3 border-b border-border last:border-b-0`,children:[(0,u.jsxs)(`p`,{className:`w-44 shrink-0 text-sm font-medium text-foreground font-mono`,children:[`--st-ease-`,e.token]}),(0,u.jsx)(`code`,{className:`w-56 shrink-0 text-xs text-foreground-muted`,children:e.value}),(0,u.jsx)(`p`,{className:`flex-1 text-sm text-foreground-muted`,children:e.use})]},e.token))})]})},v={name:`Semantic Tokens`,render:()=>(0,u.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,u.jsx)(r,{children:`Semantic tokens`}),(0,u.jsx)(o,{children:`Each name is an alias over a step of the scale, listed with the components that use it.`}),(0,u.jsx)(`div`,{className:`border border-border rounded-xl px-5`,children:m.map(e=>(0,u.jsxs)(`div`,{className:`flex items-center gap-4 py-4 border-b border-border last:border-b-0`,children:[(0,u.jsxs)(`div`,{className:`flex-1`,children:[(0,u.jsxs)(`p`,{className:`text-sm font-medium text-foreground font-mono`,children:[`--motion-`,e.name]}),(0,u.jsxs)(`p`,{className:`text-xs text-foreground-muted font-mono`,children:[`= --`,e.alias]}),(0,u.jsx)(`p`,{className:`text-xs text-foreground-muted mt-1`,children:e.usedBy})]}),(0,u.jsx)(`div`,{className:`w-28 shrink-0`,children:(0,u.jsx)(h,{status:e.status})})]},e.name))}),(0,u.jsx)(s,{children:`Define-only is intentional`}),(0,u.jsxs)(a,{children:[(0,u.jsx)(`code`,{children:`--motion-base`}),` and `,(0,u.jsx)(`code`,{children:`--motion-expressive`}),` are`,` `,(0,u.jsx)(`strong`,{children:`defined but not applied`}),`: they predate the enter/exit tiers, and their old consumers moved to the tier tokens. They keep their names, because renaming a public variable is a major change. `,(0,u.jsx)(`code`,{children:`--radius-control`}),` in `,(0,u.jsx)(`strong`,{children:`Tokens/Radius`}),` `,`is define-only too (see css-api.md).`]})]})},y=[`DurationScale`,`SemanticTokens`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Duration Scale',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Motion</PageTitle>
      <Lead>
        The duration scale and the easing curves, defined in{' '}
        <code>src/core/tokens/animation.css</code>. Component CSS references the semantic{' '}
        <code>--motion-*</code> names only, and never repeats a literal time outside a{' '}
        <code>var()</code> fallback; the rules are in <code>.claude/rules/css-api.md §Motion</code>.
      </Lead>
      <SiteLink path="foundations/motion/">Motion</SiteLink>

      <SectionTitle>Duration scale</SectionTitle>
      <Note>
        Press <strong>Run transition</strong> to compare the steps: the faster knob settles first.
      </Note>

      <DurationDemo />

      <div className="mt-6 border border-border rounded-xl px-5">
        {DURATION_SCALE.map((d) => (
          <div
            key={d.token}
            className="flex items-center gap-4 py-3 border-b border-border last:border-b-0"
          >
            <p className="w-44 shrink-0 text-sm font-medium text-foreground font-mono">
              --st-duration-{d.token}
            </p>
            <code className="w-16 shrink-0 text-xs text-foreground-muted tabular-nums">
              {d.value}
            </code>
            <code className="w-32 shrink-0 text-xs text-foreground-muted">
              → --motion-{d.motion}
            </code>
            <p className="flex-1 text-sm text-foreground-muted">{d.use}</p>
          </div>
        ))}
      </div>

      <SectionTitle>Easing</SectionTitle>
      <Note>
        The <code>--st-</code> prefix keeps these apart from Tailwind v4, which owns{' '}
        <code>--ease-out</code> / <code>--ease-in</code> with different curves.
      </Note>
      <div className="mt-6 border border-border rounded-xl px-5">
        {EASING_SCALE.map((e) => (
          <div
            key={e.token}
            className="flex items-center gap-4 py-3 border-b border-border last:border-b-0"
          >
            <p className="w-44 shrink-0 text-sm font-medium text-foreground font-mono">
              --st-ease-{e.token}
            </p>
            <code className="w-56 shrink-0 text-xs text-foreground-muted">{e.value}</code>
            <p className="flex-1 text-sm text-foreground-muted">{e.use}</p>
          </div>
        ))}
      </div>
    </div>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Semantic Tokens',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Semantic tokens</PageTitle>
      <Lead>
        Each name is an alias over a step of the scale, listed with the components that use it.
      </Lead>

      <div className="border border-border rounded-xl px-5">
        {SEMANTIC_MOTION.map((m) => (
          <div
            key={m.name}
            className="flex items-center gap-4 py-4 border-b border-border last:border-b-0"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground font-mono">--motion-{m.name}</p>
              <p className="text-xs text-foreground-muted font-mono">= --{m.alias}</p>
              <p className="text-xs text-foreground-muted mt-1">{m.usedBy}</p>
            </div>
            <div className="w-28 shrink-0">
              <StatusBadge status={m.status} />
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Define-only is intentional</SectionTitle>
      <Note>
        <code>--motion-base</code> and <code>--motion-expressive</code> are{' '}
        <strong>defined but not applied</strong>: they predate the enter/exit tiers, and their old
        consumers moved to the tier tokens. They keep their names, because renaming a public
        variable is a major change. <code>--radius-control</code> in <strong>Tokens/Radius</strong>{' '}
        is define-only too (see css-api.md).
      </Note>
    </div>
  ),
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as DurationScale,v as SemanticTokens,y as __namedExportsOrder,d as default};