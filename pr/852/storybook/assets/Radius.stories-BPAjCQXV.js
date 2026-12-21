import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-BBWO-dqF.js";import{a as n,c as r,i,r as a,s as o,u as s}from"./docs-ui-B-OvD2KG.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{s(),c=t(),l={title:`Tokens/Radius`,parameters:{layout:`fullscreen`}},u=[{token:`none`,value:`0`},{token:`sm`,value:`0.125rem`},{token:`md`,value:`0.375rem`},{token:`lg`,value:`0.5rem`},{token:`xl`,value:`0.75rem`},{token:`2xl`,value:`1rem`},{token:`full`,value:`9999px`}],d=[{name:`pill`,alias:`full`,status:`applied`,usedBy:`Radio / Switch`},{name:`control`,alias:`md`,status:`defined-only`,usedBy:`— (future: Button / Input — square today, #145)`},{name:`surface`,alias:`lg`,status:`defined-only`,usedBy:`— (future: Dialog / Select content — square today, #145)`}],f=({status:e})=>e===`applied`?(0,c.jsx)(`span`,{className:`rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success-emphasis`,children:`applied`}):(0,c.jsx)(`span`,{className:`rounded-full bg-warning-subtle px-2 py-0.5 text-xs font-medium text-warning-emphasis`,children:`defined only`}),p=({radius:e,label:t})=>(0,c.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,c.jsx)(`div`,{className:`h-24 w-24 bg-surface border border-border-strong`,style:{borderRadius:e},"aria-hidden":`true`}),(0,c.jsx)(`span`,{className:`text-xs font-mono text-foreground`,children:t})]}),m={name:`Radius Scale`,render:()=>(0,c.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,c.jsx)(n,{children:`Radius`}),(0,c.jsxs)(a,{children:[`The radius scale, defined in `,(0,c.jsx)(`code`,{children:`src/core/tokens/spacing.css`}),`.`]}),(0,c.jsx)(r,{path:`foundations/radius/`,children:`Radius`}),(0,c.jsx)(o,{children:`Primitive scale`}),(0,c.jsxs)(i,{children:[`Components use the semantic names, not these steps. `,(0,c.jsx)(`code`,{children:`--radius-full`}),` (9999px) rounds any element into a pill or a circle.`]}),(0,c.jsx)(`div`,{className:`flex flex-wrap gap-8 p-8 bg-background`,children:u.map(e=>(0,c.jsx)(p,{radius:e.value,label:`--radius-${e.token}`},e.token))}),(0,c.jsx)(`div`,{className:`mt-6 border border-border rounded-xl px-5`,children:u.map(e=>(0,c.jsxs)(`div`,{className:`flex items-baseline gap-4 py-3 border-b border-border last:border-b-0`,children:[(0,c.jsxs)(`p`,{className:`w-28 shrink-0 text-sm font-medium text-foreground font-mono`,children:[`--radius-`,e.token]}),(0,c.jsx)(`code`,{className:`flex-1 text-xs text-foreground-muted break-all`,children:e.value})]},e.token))})]})},h={name:`Semantic Tokens`,render:()=>(0,c.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,c.jsx)(n,{children:`Semantic tokens`}),(0,c.jsx)(a,{children:`Each name is an alias over a step of the scale, listed with the components that use it.`}),(0,c.jsx)(`div`,{className:`border border-border rounded-xl px-5`,children:d.map(e=>(0,c.jsxs)(`div`,{className:`flex items-center gap-4 py-4 border-b border-border last:border-b-0`,children:[(0,c.jsx)(`div`,{className:`w-40 shrink-0 flex items-center justify-center py-2 bg-background`,children:(0,c.jsx)(`div`,{className:`h-16 w-16 bg-surface border border-border-strong`,style:{borderRadius:`var(--radius-${e.name})`},"aria-hidden":`true`})}),(0,c.jsxs)(`div`,{className:`flex-1`,children:[(0,c.jsxs)(`p`,{className:`text-sm font-medium text-foreground font-mono`,children:[`--radius-`,e.name]}),(0,c.jsxs)(`p`,{className:`text-xs text-foreground-muted font-mono`,children:[`= --radius-`,e.alias]}),(0,c.jsx)(`p`,{className:`text-xs text-foreground-muted mt-1`,children:e.usedBy})]}),(0,c.jsx)(`div`,{className:`w-28 shrink-0`,children:(0,c.jsx)(f,{status:e.status})})]},e.name))})]})},g=({surface:e,token:t,note:n})=>(0,c.jsxs)(`div`,{className:`flex items-start gap-4 py-3 border-b border-border last:border-b-0`,children:[(0,c.jsx)(`p`,{className:`w-28 shrink-0 text-sm font-medium text-foreground`,children:e}),(0,c.jsx)(`code`,{className:`w-40 shrink-0 text-xs text-foreground-muted`,children:t}),(0,c.jsx)(`p`,{className:`flex-1 text-sm text-foreground-muted`,children:n})]}),_={name:`Usage Guide`,render:()=>(0,c.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,c.jsx)(n,{children:`Usage guide`}),(0,c.jsx)(a,{children:`Which token each kind of surface takes.`}),(0,c.jsx)(o,{children:`By surface type`}),(0,c.jsxs)(`div`,{className:`border border-border rounded-xl px-5 mb-8`,children:[(0,c.jsx)(g,{surface:`Pill`,token:`--radius-pill`,note:`Fully-rounded shapes whose form marks their function. (Alias of --radius-full; applied to Radio / Switch. Badge and Tag are square.)`}),(0,c.jsx)(g,{surface:`Control`,token:`--radius-control`,note:`Buttons and text inputs. (Alias of --radius-md; not yet applied — Button / Input render square today.)`}),(0,c.jsx)(g,{surface:`Surface`,token:`--radius-surface`,note:`Larger floating surfaces. (Alias of --radius-lg; not yet applied — Dialog / Select content render square today.)`})]}),(0,c.jsx)(o,{children:`Define-only is intentional`}),(0,c.jsxs)(i,{children:[(0,c.jsx)(`code`,{children:`--radius-control`}),` and `,(0,c.jsx)(`code`,{children:`--radius-surface`}),` are`,` `,(0,c.jsx)(`strong`,{children:`defined but not yet applied`}),`: today's components render square corners. Rounding them is a visual change deferred to a designer spike (#145), so the tokens wait for that consumer rather than being applied piecemeal.`]})]})},v=[`RadiusScale`,`RadiusSemantic`,`RadiusUsage`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
          note="Fully-rounded shapes whose form marks their function. (Alias of --radius-full; applied to Radio / Switch. Badge and Tag are square.)"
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