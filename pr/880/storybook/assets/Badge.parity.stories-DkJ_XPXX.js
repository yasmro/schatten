import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C711WPDs.js";import{n,t as r}from"./check-_LyylVb4.js";import{n as i,t as a}from"./Badge-4XfjZDRx.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=t(),s={title:`Components/lv1/Badge`,component:a,parameters:{docs:{description:{component:"Parity stories — React `<Badge>` and a hand-written vanilla `<div>` with\nthe matching `.st-badge` class chain must render pixel-identical. Backs\nthe VRT in `Badge.parity.vrt.spec.ts`.\n\nThe vanilla side reproduces every tone × appearance combination plus an\nicon-only case (`.st-badge--icon-only` modifier is conditionally emitted\nby Badge.tsx outside CVA)."}},layout:`centered`}},c=()=>o.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:o.jsx(`path`,{d:`M20 6 9 17l-5-5`})}),l=[`neutral`,`success`,`error`,`warning`,`info`],u=[`subtle`,`solid`,`outline`],d={name:`React vs Vanilla HTML`,render:()=>o.jsxs(`div`,{className:`grid grid-cols-2 gap-12`,children:[o.jsxs(`div`,{className:`space-y-3`,children:[o.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`React`}),u.map(e=>o.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[o.jsx(`span`,{className:`w-20 text-xs font-mono text-foreground-muted`,children:e}),l.map(t=>o.jsx(a,{variant:t,appearance:e,children:t},`${t}-${e}`))]},e)),o.jsxs(`div`,{className:`flex items-center gap-3 pt-2`,children:[o.jsx(`span`,{className:`w-20 text-xs font-mono text-foreground-muted`,children:`sizes`}),o.jsx(a,{size:`sm`,children:`small`}),o.jsx(a,{size:`md`,children:`medium`}),o.jsx(a,{size:`lg`,children:`large`})]}),o.jsxs(`div`,{className:`flex items-center gap-3`,children:[o.jsx(`span`,{className:`w-20 text-xs font-mono text-foreground-muted`,children:`icon`}),o.jsx(a,{variant:`success`,icon:r,children:`Done`}),o.jsx(a,{variant:`success`,icon:r,"aria-label":`Done`})]})]}),o.jsxs(`div`,{className:`space-y-3`,children:[o.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`Vanilla HTML`}),u.map(e=>o.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[o.jsx(`span`,{className:`w-20 text-xs font-mono text-foreground-muted`,children:e}),l.map(t=>o.jsx(`div`,{className:`st-badge st-badge--${t} st-badge--${e} st-badge--md`,children:t},`${t}-${e}`))]},e)),o.jsxs(`div`,{className:`flex items-center gap-3 pt-2`,children:[o.jsx(`span`,{className:`w-20 text-xs font-mono text-foreground-muted`,children:`sizes`}),o.jsx(`div`,{className:`st-badge st-badge--neutral st-badge--subtle st-badge--sm`,children:`small`}),o.jsx(`div`,{className:`st-badge st-badge--neutral st-badge--subtle st-badge--md`,children:`medium`}),o.jsx(`div`,{className:`st-badge st-badge--neutral st-badge--subtle st-badge--lg`,children:`large`})]}),o.jsxs(`div`,{className:`flex items-center gap-3`,children:[o.jsx(`span`,{className:`w-20 text-xs font-mono text-foreground-muted`,children:`icon`}),o.jsxs(`div`,{className:`st-badge st-badge--success st-badge--subtle st-badge--md`,children:[o.jsx(c,{}),`Done`]}),o.jsx(`div`,{className:`st-badge st-badge--success st-badge--subtle st-badge--md st-badge--icon-only`,role:`img`,"aria-label":`Done`,children:o.jsx(c,{})})]})]})]})},f=[`Parity`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="space-y-3">
        <p className="text-xs mb-2 text-foreground-muted">React</p>
        {APPEARANCES.map((appearance) => (
          <div key={appearance} className="flex flex-wrap items-center gap-3">
            <span className="w-20 text-xs font-mono text-foreground-muted">{appearance}</span>
            {VARIANTS.map((variant) => (
              <Badge key={\`\${variant}-\${appearance}\`} variant={variant} appearance={appearance}>
                {variant}
              </Badge>
            ))}
          </div>
        ))}
        <div className="flex items-center gap-3 pt-2">
          <span className="w-20 text-xs font-mono text-foreground-muted">sizes</span>
          <Badge size="sm">small</Badge>
          <Badge size="md">medium</Badge>
          <Badge size="lg">large</Badge>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-20 text-xs font-mono text-foreground-muted">icon</span>
          <Badge variant="success" icon={Check}>
            Done
          </Badge>
          <Badge variant="success" icon={Check} aria-label="Done" />
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs mb-2 text-foreground-muted">Vanilla HTML</p>
        {APPEARANCES.map((appearance) => (
          <div key={appearance} className="flex flex-wrap items-center gap-3">
            <span className="w-20 text-xs font-mono text-foreground-muted">{appearance}</span>
            {VARIANTS.map((variant) => (
              <div
                key={\`\${variant}-\${appearance}\`}
                className={\`st-badge st-badge--\${variant} st-badge--\${appearance} st-badge--md\`}
              >
                {variant}
              </div>
            ))}
          </div>
        ))}
        <div className="flex items-center gap-3 pt-2">
          <span className="w-20 text-xs font-mono text-foreground-muted">sizes</span>
          <div className="st-badge st-badge--neutral st-badge--subtle st-badge--sm">small</div>
          <div className="st-badge st-badge--neutral st-badge--subtle st-badge--md">medium</div>
          <div className="st-badge st-badge--neutral st-badge--subtle st-badge--lg">large</div>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-20 text-xs font-mono text-foreground-muted">icon</span>
          <div className="st-badge st-badge--success st-badge--subtle st-badge--md">
            <CheckVanilla />
            Done
          </div>
          {/* role="img" mirrors the React \`<Badge>\` icon-only auto-role: a bare
              <div> (role generic) can't hold an accessible name, so aria-label
              would be dropped from the a11y tree without it. */}
          <div
            className="st-badge st-badge--success st-badge--subtle st-badge--md st-badge--icon-only"
            role="img"
            aria-label="Done"
          >
            <CheckVanilla />
          </div>
        </div>
      </div>
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Parity,f as __namedExportsOrder,s as default};