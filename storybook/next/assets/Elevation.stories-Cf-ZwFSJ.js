import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-4RiUE_Wy.js";import{a,c,i,r,s,u}from"./docs-ui-BmL0gB0d.js";var t,l,o,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{u(),t=n(),l={title:`Tokens/Elevation`,parameters:{layout:`fullscreen`}},o=[{token:`sm`,value:`0 1px 2px 0 rgb(0 0 0 / 0.05)`},{token:`md`,value:`0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`},{token:`lg`,value:`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`},{token:`xl`,value:`0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`}],d=[{name:`popover`,alias:`none`,status:`applied`,usedBy:`Popover / Select / Combobox / DropdownMenu / Tooltip (none)`},{name:`modal`,alias:`lg`,status:`applied`,usedBy:`Dialog`},{name:`toast`,alias:`md`,status:`applied`,usedBy:`Toast`},{name:`card`,alias:`sm`,status:`applied`,usedBy:`Card`}],f=({status:e})=>e===`applied`?t.jsx(`span`,{className:`rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success-emphasis`,children:`applied`}):t.jsx(`span`,{className:`rounded-full bg-warning-subtle px-2 py-0.5 text-xs font-medium text-warning-emphasis`,children:`defined only`}),p=({shadow:e,label:n})=>t.jsxs(`div`,{className:`flex flex-col items-center gap-3`,children:[t.jsx(`div`,{className:`h-24 w-40 rounded-xl bg-surface`,style:{boxShadow:e},"aria-hidden":`true`}),t.jsx(`span`,{className:`text-xs font-mono text-foreground`,children:n})]}),m={name:`Shadow Scale`,render:()=>t.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[t.jsx(a,{children:`Elevation`}),t.jsxs(r,{children:[`The shadow scale, defined in `,t.jsx(`code`,{children:`src/core/tokens/spacing.css`}),`. Every shadow is a translucent black, with the same value in light and dark mode.`]}),t.jsx(c,{path:`foundations/elevation/`,children:`Elevation`}),t.jsx(s,{children:`Primitive scale`}),t.jsxs(i,{children:[`Components use the semantic names, not these steps. No semantic name points at`,` `,t.jsx(`code`,{children:`--shadow-xl`}),`, and no component uses it.`]}),t.jsx(`div`,{className:`flex flex-wrap gap-8 p-8 bg-background`,children:o.map(e=>t.jsx(p,{shadow:e.value,label:`--shadow-${e.token}`},e.token))}),t.jsx(`div`,{className:`mt-6 border border-border rounded-xl px-5`,children:o.map(e=>t.jsxs(`div`,{className:`flex items-baseline gap-4 py-3 border-b border-border last:border-b-0`,children:[t.jsxs(`p`,{className:`w-28 shrink-0 text-sm font-medium text-foreground font-mono`,children:[`--shadow-`,e.token]}),t.jsx(`code`,{className:`flex-1 text-xs text-foreground-muted break-all`,children:e.value})]},e.token))})]})},h={name:`Semantic Tokens`,render:()=>t.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[t.jsx(a,{children:`Semantic tokens`}),t.jsxs(r,{children:[`Each name is an alias over a step of the scale, except `,t.jsx(`code`,{children:`--shadow-popover`}),`, which is `,t.jsx(`code`,{children:`none`}),`. It is listed with the components that use it.`]}),t.jsx(`div`,{className:`border border-border rounded-xl px-5`,children:d.map(e=>t.jsxs(`div`,{className:`flex items-center gap-4 py-4 border-b border-border last:border-b-0`,children:[t.jsx(`div`,{className:`w-40 shrink-0 flex items-center justify-center py-2 bg-background`,children:t.jsx(`div`,{className:`h-12 w-28 rounded-lg bg-surface${e.name===`popover`?` border border-border-strong`:``}`,style:{boxShadow:`var(--shadow-${e.name})`},"aria-hidden":`true`})}),t.jsxs(`div`,{className:`flex-1`,children:[t.jsxs(`p`,{className:`text-sm font-medium text-foreground font-mono`,children:[`--shadow-`,e.name]}),t.jsx(`p`,{className:`text-xs text-foreground-muted font-mono`,children:e.alias===`none`?`= none`:`= --shadow-${e.alias}`}),t.jsx(`p`,{className:`text-xs text-foreground-muted mt-1`,children:e.usedBy})]}),t.jsx(`div`,{className:`w-28 shrink-0`,children:t.jsx(f,{status:e.status})})]},e.name))})]})},g=({surface:e,token:n,note:a})=>t.jsxs(`div`,{className:`flex items-start gap-4 py-3 border-b border-border last:border-b-0`,children:[t.jsx(`p`,{className:`w-28 shrink-0 text-sm font-medium text-foreground`,children:e}),t.jsx(`code`,{className:`w-40 shrink-0 text-xs text-foreground-muted`,children:n}),t.jsx(`p`,{className:`flex-1 text-sm text-foreground-muted`,children:a})]}),_={name:`Usage Guide`,render:()=>t.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[t.jsx(a,{children:`Usage guide`}),t.jsx(r,{children:`Which token each kind of surface takes.`}),t.jsx(s,{children:`By surface type`}),t.jsxs(`div`,{className:`border border-border rounded-xl px-5 mb-8`,children:[t.jsx(g,{surface:`Card`,token:`--shadow-card`,note:`Resting content cards. Lowest elevation. (Alias of --shadow-sm; applied by Card.)`}),t.jsx(g,{surface:`Tooltip / Popover`,token:`--shadow-popover`,note:`Transient floating content. No shadow (value none): a border and a surface step separate it from the page (brand-concept §3.4). Override the token to bring a shadow back.`}),t.jsx(g,{surface:`Toast`,token:`--shadow-toast`,note:`Notifications that overlay content but are not modal.`}),t.jsx(g,{surface:`Dialog / Modal`,token:`--shadow-modal`,note:`Focus-trapping surfaces. Highest elevation in the system today.`})]})]})},v=[`ShadowScale`,`SemanticTokens`,`UsageGuide`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Shadow Scale',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Elevation</PageTitle>
      <Lead>
        The shadow scale, defined in <code>src/core/tokens/spacing.css</code>. Every shadow is a
        translucent black, with the same value in light and dark mode.
      </Lead>
      <SiteLink path="foundations/elevation/">Elevation</SiteLink>

      <SectionTitle>Primitive scale</SectionTitle>
      <Note>
        Components use the semantic names, not these steps. No semantic name points at{' '}
        <code>--shadow-xl</code>, and no component uses it.
      </Note>

      <div className="flex flex-wrap gap-8 p-8 bg-background">
        {PRIMITIVE_SHADOWS.map((s) => (
          <ShadowTile key={s.token} shadow={s.value} label={\`--shadow-\${s.token}\`} />
        ))}
      </div>

      <div className="mt-6 border border-border rounded-xl px-5">
        {PRIMITIVE_SHADOWS.map((s) => (
          <div
            key={s.token}
            className="flex items-baseline gap-4 py-3 border-b border-border last:border-b-0"
          >
            <p className="w-28 shrink-0 text-sm font-medium text-foreground font-mono">
              --shadow-{s.token}
            </p>
            <code className="flex-1 text-xs text-foreground-muted break-all">{s.value}</code>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Semantic Tokens',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Semantic tokens</PageTitle>
      <Lead>
        Each name is an alias over a step of the scale, except <code>--shadow-popover</code>, which
        is <code>none</code>. It is listed with the components that use it.
      </Lead>

      <div className="border border-border rounded-xl px-5">
        {SEMANTIC_SHADOWS.map((s) => (
          <div
            key={s.name}
            className="flex items-center gap-4 py-4 border-b border-border last:border-b-0"
          >
            <div className="w-40 shrink-0 flex items-center justify-center py-2 bg-background">
              <div
                className={\`h-12 w-28 rounded-lg bg-surface\${s.name === 'popover' ? ' border border-border-strong' : ''}\`}
                style={{ boxShadow: \`var(--shadow-\${s.name})\` }}
                aria-hidden="true"
              />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground font-mono">--shadow-{s.name}</p>
              <p className="text-xs text-foreground-muted font-mono">
                {s.alias === 'none' ? '= none' : \`= --shadow-\${s.alias}\`}
              </p>
              <p className="text-xs text-foreground-muted mt-1">{s.usedBy}</p>
            </div>
            <div className="w-28 shrink-0">
              <StatusBadge status={s.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...h.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Usage Guide',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Usage guide</PageTitle>
      <Lead>Which token each kind of surface takes.</Lead>

      <SectionTitle>By surface type</SectionTitle>
      <div className="border border-border rounded-xl px-5 mb-8">
        <GuideRow
          surface="Card"
          token="--shadow-card"
          note="Resting content cards. Lowest elevation. (Alias of --shadow-sm; applied by Card.)"
        />
        <GuideRow
          surface="Tooltip / Popover"
          token="--shadow-popover"
          note="Transient floating content. No shadow (value none): a border and a surface step separate it from the page (brand-concept §3.4). Override the token to bring a shadow back."
        />
        <GuideRow
          surface="Toast"
          token="--shadow-toast"
          note="Notifications that overlay content but are not modal."
        />
        <GuideRow
          surface="Dialog / Modal"
          token="--shadow-modal"
          note="Focus-trapping surfaces. Highest elevation in the system today."
        />
      </div>
    </div>
  ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as SemanticTokens,m as ShadowScale,_ as UsageGuide,v as __namedExportsOrder,l as default};