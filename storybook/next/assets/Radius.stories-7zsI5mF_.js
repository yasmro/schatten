import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-CfM39X1m.js";import{a,c,i,r,s,u}from"./docs-ui-Dzmu_jbP.js";var e,l,o,d,f,p,m,h,g,_,v;function y(){return(y=n((()=>{u(),e=t(),l={title:`Tokens/Radius`,parameters:{layout:`fullscreen`}},o=[{token:`none`,value:`0`},{token:`sm`,value:`0.125rem`},{token:`md`,value:`0.375rem`},{token:`lg`,value:`0.5rem`},{token:`xl`,value:`0.75rem`},{token:`2xl`,value:`1rem`},{token:`full`,value:`9999px`}],d=[{name:`pill`,alias:`full`,status:`applied`,usedBy:`Badge / Radio / Switch`},{name:`control`,alias:`md`,status:`defined-only`,usedBy:`— (future: Button / Input — square today, #145)`},{name:`surface`,alias:`lg`,status:`defined-only`,usedBy:`— (future: Dialog / Select content — square today, #145)`}],f=({status:n})=>n===`applied`?e.jsx(`span`,{className:`rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success-emphasis`,children:`applied`}):e.jsx(`span`,{className:`rounded-full bg-warning-subtle px-2 py-0.5 text-xs font-medium text-warning-emphasis`,children:`defined only`}),p=({radius:n,label:t})=>e.jsxs(`div`,{className:`flex flex-col items-center gap-3`,children:[e.jsx(`div`,{className:`h-24 w-24 bg-surface border border-border-strong`,style:{borderRadius:n},"aria-hidden":`true`}),e.jsx(`span`,{className:`text-xs font-mono text-foreground`,children:t})]}),m={name:`Radius Scale`,render:()=>e.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[e.jsx(a,{children:`Radius`}),e.jsxs(r,{children:[`The radius scale, defined in `,e.jsx(`code`,{children:`src/core/tokens/spacing.css`}),`.`]}),e.jsx(c,{path:`foundations/radius/`,children:`Radius`}),e.jsx(s,{children:`Primitive scale`}),e.jsxs(i,{children:[`Components use the semantic names, not these steps. `,e.jsx(`code`,{children:`--radius-full`}),` (9999px) rounds any element into a pill or a circle.`]}),e.jsx(`div`,{className:`flex flex-wrap gap-8 p-8 bg-background`,children:o.map(n=>e.jsx(p,{radius:n.value,label:`--radius-${n.token}`},n.token))}),e.jsx(`div`,{className:`mt-6 border border-border rounded-xl px-5`,children:o.map(n=>e.jsxs(`div`,{className:`flex items-baseline gap-4 py-3 border-b border-border last:border-b-0`,children:[e.jsxs(`p`,{className:`w-28 shrink-0 text-sm font-medium text-foreground font-mono`,children:[`--radius-`,n.token]}),e.jsx(`code`,{className:`flex-1 text-xs text-foreground-muted break-all`,children:n.value})]},n.token))})]})},h={name:`Semantic Tokens`,render:()=>e.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[e.jsx(a,{children:`Semantic tokens`}),e.jsx(r,{children:`Each name is an alias over a step of the scale, listed with the components that use it.`}),e.jsx(`div`,{className:`border border-border rounded-xl px-5`,children:d.map(n=>e.jsxs(`div`,{className:`flex items-center gap-4 py-4 border-b border-border last:border-b-0`,children:[e.jsx(`div`,{className:`w-40 shrink-0 flex items-center justify-center py-2 bg-background`,children:e.jsx(`div`,{className:`h-16 w-16 bg-surface border border-border-strong`,style:{borderRadius:`var(--radius-${n.name})`},"aria-hidden":`true`})}),e.jsxs(`div`,{className:`flex-1`,children:[e.jsxs(`p`,{className:`text-sm font-medium text-foreground font-mono`,children:[`--radius-`,n.name]}),e.jsxs(`p`,{className:`text-xs text-foreground-muted font-mono`,children:[`= --radius-`,n.alias]}),e.jsx(`p`,{className:`text-xs text-foreground-muted mt-1`,children:n.usedBy})]}),e.jsx(`div`,{className:`w-28 shrink-0`,children:e.jsx(f,{status:n.status})})]},n.name))})]})},g=({surface:n,token:t,note:a})=>e.jsxs(`div`,{className:`flex items-start gap-4 py-3 border-b border-border last:border-b-0`,children:[e.jsx(`p`,{className:`w-28 shrink-0 text-sm font-medium text-foreground`,children:n}),e.jsx(`code`,{className:`w-40 shrink-0 text-xs text-foreground-muted`,children:t}),e.jsx(`p`,{className:`flex-1 text-sm text-foreground-muted`,children:a})]}),_={name:`Usage Guide`,render:()=>e.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[e.jsx(a,{children:`Usage guide`}),e.jsx(r,{children:`Which token each kind of surface takes.`}),e.jsx(s,{children:`By surface type`}),e.jsxs(`div`,{className:`border border-border rounded-xl px-5 mb-8`,children:[e.jsx(g,{surface:`Pill`,token:`--radius-pill`,note:`Fully-rounded chips and toggles. (Alias of --radius-full; applied to Badge / Radio / Switch. Tag stays square.)`}),e.jsx(g,{surface:`Control`,token:`--radius-control`,note:`Buttons and text inputs. (Alias of --radius-md; not yet applied — Button / Input render square today.)`}),e.jsx(g,{surface:`Surface`,token:`--radius-surface`,note:`Larger floating surfaces. (Alias of --radius-lg; not yet applied — Dialog / Select content render square today.)`})]}),e.jsx(s,{children:`Define-only is intentional`}),e.jsxs(i,{children:[e.jsx(`code`,{children:`--radius-control`}),` and `,e.jsx(`code`,{children:`--radius-surface`}),` are`,` `,e.jsx(`strong`,{children:`defined but not yet applied`}),`: today's components render square corners. Rounding them is a visual change deferred to a designer spike (#145), so the tokens wait for that consumer rather than being applied piecemeal.`]})]})},v=[`RadiusScale`,`RadiusSemantic`,`RadiusUsage`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Radius Scale',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Radius</PageTitle>
      <Lead>
        The radius scale, defined in <code>src/core/tokens/spacing.css</code>.
      </Lead>
      <SiteLink path="foundations/radius/">Radius</SiteLink>

      <SectionTitle>Primitive scale</SectionTitle>
      <Note>
        Components use the semantic names, not these steps. <code>--radius-full</code> (9999px)
        rounds any element into a pill or a circle.
      </Note>

      <div className="flex flex-wrap gap-8 p-8 bg-background">
        {PRIMITIVE_RADII.map((r) => (
          <RadiusTile key={r.token} radius={r.value} label={\`--radius-\${r.token}\`} />
        ))}
      </div>

      <div className="mt-6 border border-border rounded-xl px-5">
        {PRIMITIVE_RADII.map((r) => (
          <div
            key={r.token}
            className="flex items-baseline gap-4 py-3 border-b border-border last:border-b-0"
          >
            <p className="w-28 shrink-0 text-sm font-medium text-foreground font-mono">
              --radius-{r.token}
            </p>
            <code className="flex-1 text-xs text-foreground-muted break-all">{r.value}</code>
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
        Each name is an alias over a step of the scale, listed with the components that use it.
      </Lead>

      <div className="border border-border rounded-xl px-5">
        {SEMANTIC_RADII.map((r) => (
          <div
            key={r.name}
            className="flex items-center gap-4 py-4 border-b border-border last:border-b-0"
          >
            <div className="w-40 shrink-0 flex items-center justify-center py-2 bg-background">
              <div
                className="h-16 w-16 bg-surface border border-border-strong"
                style={{ borderRadius: \`var(--radius-\${r.name})\` }}
                aria-hidden="true"
              />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground font-mono">--radius-{r.name}</p>
              <p className="text-xs text-foreground-muted font-mono">= --radius-{r.alias}</p>
              <p className="text-xs text-foreground-muted mt-1">{r.usedBy}</p>
            </div>
            <div className="w-28 shrink-0">
              <StatusBadge status={r.status} />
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
          surface="Pill"
          token="--radius-pill"
          note="Fully-rounded chips and toggles. (Alias of --radius-full; applied to Badge / Radio / Switch. Tag stays square.)"
        />
        <GuideRow
          surface="Control"
          token="--radius-control"
          note="Buttons and text inputs. (Alias of --radius-md; not yet applied — Button / Input render square today.)"
        />
        <GuideRow
          surface="Surface"
          token="--radius-surface"
          note="Larger floating surfaces. (Alias of --radius-lg; not yet applied — Dialog / Select content render square today.)"
        />
      </div>

      <SectionTitle>Define-only is intentional</SectionTitle>
      <Note>
        <code>--radius-control</code> and <code>--radius-surface</code> are{' '}
        <strong>defined but not yet applied</strong>: today's components render square corners.
        Rounding them is a visual change deferred to a designer spike (#145), so the tokens wait for
        that consumer rather than being applied piecemeal.
      </Note>
    </div>
  ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as RadiusScale,h as RadiusSemantic,_ as RadiusUsage,v as __namedExportsOrder,l as default};