import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-bh4SCZq4.js";import{n as r,t as i}from"./Badge-9Ci2V-1X.js";import{n as a,t as o}from"./Button-rHdV3k3T.js";import{n as s,t as c}from"./Callout-Cv-Ir2yS.js";import{n as l,t as u}from"./seasonal-display-C80hsp0t.js";function d(){return h.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[h.jsx(o,{variant:`primary`,size:`sm`,children:`Primary`}),h.jsx(o,{variant:`destructive`,size:`sm`,children:`Delete`}),h.jsx(o,{variant:`secondary`,size:`sm`,children:`Secondary`}),h.jsx(i,{variant:`neutral`,appearance:`solid`,children:`Neutral`}),h.jsx(i,{variant:`success`,appearance:`subtle`,children:`Success`}),h.jsx(`span`,{className:`rounded bg-solid px-2 py-0.5 font-medium text-solid-foreground text-xs`,children:`Aa`}),h.jsx(`span`,{className:`size-4 rounded bg-theme-500`,"aria-hidden":`true`}),h.jsx(`span`,{className:`size-4 rounded bg-theme-200`,"aria-hidden":`true`}),h.jsx(`span`,{className:`size-4 rounded bg-theme-700`,"aria-hidden":`true`})]})}function f({mode:e,special:t}){return h.jsxs(`div`,{className:`theme-audit-cell ${e===`dark`?`dark`:``} flex flex-col gap-3 rounded-lg border border-border bg-background p-4`,"data-theme":t??void 0,children:[h.jsxs(`div`,{className:`flex items-center justify-between text-xs`,children:[h.jsx(`span`,{className:`font-mono text-foreground-muted`,children:t??`(no theme)`}),h.jsx(`span`,{className:`rounded bg-surface px-1.5 py-0.5 font-mono text-foreground-muted uppercase`,children:e})]}),h.jsx(d,{}),h.jsx(c,{variant:`info`,appearance:`subtle`,title:`Info`,children:`Theme scale and Mode tokens combine here.`})]})}function p(){let e=m.useId();return h.jsxs(`div`,{children:[h.jsx(`h2`,{id:e,className:`mb-2 font-semibold text-foreground text-xl`,children:`Cascade verification`}),h.jsxs(`p`,{className:`mb-4 text-foreground-muted text-sm leading-relaxed`,children:[`Each column is a sample point: a wrapper with the indicated Mode class and`,` `,h.jsx(`code`,{className:`rounded bg-surface-hover px-1 font-mono text-foreground`,children:`data-theme`}),`. Per the two-axis model, Mode-owned tokens (background, foreground, border, disabled) must change between the light/dark columns; Special-owned tokens (`,h.jsx(`code`,{className:`rounded bg-surface-hover px-1 font-mono text-foreground`,children:`--color-theme-*`}),`) must change between the (none) / (spring-early) columns;`,` `,h.jsx(`code`,{className:`rounded bg-surface-hover px-1 font-mono text-foreground`,children:`--color-info`}),` `,`must remain pinned to blue everywhere.`]}),h.jsx(`div`,{className:`overflow-x-auto rounded-lg border border-border`,children:h.jsxs(`table`,{"aria-labelledby":e,className:`w-full border-collapse text-sm`,children:[h.jsx(`thead`,{children:h.jsxs(`tr`,{className:`bg-surface-hover text-left`,children:[h.jsx(`th`,{scope:`col`,className:`px-3 py-2 font-mono font-semibold text-foreground`,children:`token`}),h.jsx(`th`,{scope:`col`,className:`px-3 py-2 font-semibold text-foreground`,children:`owner`}),x.map(e=>h.jsx(`th`,{scope:`col`,className:`px-3 py-2 font-mono text-foreground text-xs`,children:e.label},e.id))]})}),h.jsx(`tbody`,{children:b.map(e=>h.jsxs(`tr`,{className:`border-border border-t`,children:[h.jsx(`td`,{className:`px-3 py-2 font-mono text-foreground text-xs`,children:e.name}),h.jsxs(`td`,{className:`px-3 py-2`,children:[h.jsx(`span`,{className:`rounded px-1.5 py-0.5 font-mono text-xs ${e.owner===`Special`?`bg-theme-100 text-theme-900`:e.owner===`Mode`?`bg-info-subtle text-info-emphasis`:`bg-warning-subtle text-warning-emphasis`}`,children:e.owner}),h.jsx(`div`,{className:`text-foreground-muted text-xs`,children:e.purpose})]}),x.map(t=>h.jsx(`td`,{className:`px-3 py-2`,children:h.jsx(`div`,{className:`theme-audit-cell ${t.mode===`dark`?`dark`:``} inline-flex items-center gap-2 rounded border border-border bg-background p-1`,"data-theme":t.special??void 0,children:h.jsx(`span`,{className:`inline-block size-5 rounded border border-border`,style:{background:`var(${e.name})`},"aria-hidden":`true`})})},t.id))]},e.name))})]})})]})}var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{m=t(),r(),a(),s(),l(),h=n(),g=[`light`,`dark`],_={title:`Theming/Theme Audit`,tags:[`!dev`],parameters:{layout:`fullscreen`}},v={name:`Overview (16 patterns)`,parameters:{docs:{description:{story:`8 Specials × 2 Modes = 16 patterns. Rows = Special (seasonal palette); columns = Mode (light/dark). Use this grid to verify orthogonality and to spot regressions when a new Special is added.`}}},render:()=>h.jsxs(`div`,{className:`theme-audit-overview p-6`,children:[h.jsxs(`header`,{className:`mx-auto mb-6 max-w-6xl`,children:[h.jsx(`h1`,{className:`mb-2 font-bold text-3xl text-foreground`,children:`Theme Composition Audit`}),h.jsx(`p`,{className:`text-foreground-muted text-sm leading-relaxed`,children:`Mode (light/dark) and Special (seasonal palette) are independent axes. This grid renders every combination so visual regressions across the matrix can be spotted in one screen.`})]}),h.jsx(`div`,{className:`mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-2`,children:u.map(e=>h.jsxs(`div`,{className:`contents`,children:[h.jsxs(`div`,{className:`col-span-2 mt-4 flex items-baseline gap-2 first:mt-0`,children:[h.jsx(`h2`,{className:`font-semibold text-base text-foreground`,children:e.label}),h.jsx(`span`,{className:`text-foreground-muted text-xs`,children:e.colors}),h.jsx(`span`,{className:`ml-auto font-mono text-foreground-muted text-xs`,children:e.id})]}),g.map(t=>h.jsx(f,{mode:t,special:e.id},`${e.id}-${t}`))]},e.id))})]})},y={name:`Per Special`,argTypes:{special:{description:`Which Special palette to apply on this story.`,control:`select`,options:[`none`,...u.map(e=>e.id)],table:{type:{summary:`${u.map(e=>`"${e.id}"`).join(` | `)} | "none"`},defaultValue:{summary:`none`}}},mode:{description:`Mode for this story (independent of the toolbar).`,control:`select`,options:[`light`,`dark`],table:{type:{summary:`"light" | "dark"`},defaultValue:{summary:`light`}}}},args:{special:`none`,mode:`light`},render:e=>{let{special:t,mode:n}=e;return h.jsx(`div`,{className:`p-6`,children:h.jsx(`div`,{className:`mx-auto max-w-3xl`,children:h.jsx(f,{mode:n,special:t===`none`?null:t})})})}},b=[{name:`--color-theme-500`,owner:`Special`,purpose:`Theme scale mid-tone`},{name:`--color-theme-200`,owner:`Special`,purpose:`Theme scale tint`},{name:`--color-background`,owner:`Mode`,purpose:`Page background`},{name:`--color-surface`,owner:`Mode`,purpose:`Card / container`},{name:`--color-foreground`,owner:`Mode`,purpose:`Primary text`},{name:`--color-border`,owner:`Mode`,purpose:`Default border`},{name:`--color-surface-disabled`,owner:`Mode`,purpose:`Disabled (Specials must not override)`},{name:`--color-info`,owner:`Pinned`,purpose:`Pinned to blue; never moves with Special`}],x=[{id:`l-none`,label:`light · (none)`,mode:`light`,special:null},{id:`l-spring`,label:`light · spring-early`,mode:`light`,special:`season--spring-early`},{id:`d-none`,label:`dark · (none)`,mode:`dark`,special:null},{id:`d-spring`,label:`dark · spring-early`,mode:`dark`,special:`season--spring-early`}],S={name:`Cascade Verification`,render:()=>h.jsx(`div`,{className:`p-6`,children:h.jsx(`div`,{className:`mx-auto max-w-5xl`,children:h.jsx(p,{})})})},C=[`Overview`,`PerSpecial`,`CascadeVerification`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Overview (16 patterns)',
  parameters: {
    docs: {
      description: {
        story:
          '8 Specials × 2 Modes = 16 patterns. Rows = Special (seasonal palette); columns = Mode (light/dark). Use this grid to verify orthogonality and to spot regressions when a new Special is added.',
      },
    },
  },
  render: () => (
    <div className="theme-audit-overview p-6">
      <header className="mx-auto mb-6 max-w-6xl">
        <h1 className="mb-2 font-bold text-3xl text-foreground">Theme Composition Audit</h1>
        <p className="text-foreground-muted text-sm leading-relaxed">
          Mode (light/dark) and Special (seasonal palette) are independent axes. This grid renders
          every combination so visual regressions across the matrix can be spotted in one screen.
        </p>
      </header>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-2">
        {SEASONAL_DISPLAY.map((s) => (
          <div key={s.id} className="contents">
            <div className="col-span-2 mt-4 flex items-baseline gap-2 first:mt-0">
              <h2 className="font-semibold text-base text-foreground">{s.label}</h2>
              <span className="text-foreground-muted text-xs">{s.colors}</span>
              <span className="ml-auto font-mono text-foreground-muted text-xs">{s.id}</span>
            </div>
            {MODES.map((m) => (
              <ThemeCell key={\`\${s.id}-\${m}\`} mode={m} special={s.id} />
            ))}
          </div>
        ))}
      </div>
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:"8 Specials × 2 Modes = 16 cells. Each cell is a scoped theme context, so\nseasonal palettes and dark mode compose visually without affecting the\nsurrounding Storybook chrome. Mode-owned tokens (background, foreground,\nborder) must shift between rows; Special-owned tokens (`--color-theme-*`)\nmust shift between columns. Any allowlist violation (e.g. a Special\noverriding `--color-foreground`) shows up immediately here.\n\nSince #150 the solid family rides the theme ramp: Button `primary`, the\nneutral × solid Badge, and the `Aa` fg-on-solid chip must tint per\nSpecial, while `destructive` stays pinned to red (adjacency audit) and\nthe Callout `info` stays pinned to blue.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Per Special',
  argTypes: {
    special: {
      description: 'Which Special palette to apply on this story.',
      control: 'select',
      options: ['none', ...SEASONAL_DISPLAY.map((s) => s.id)],
      table: {
        type: { summary: \`\${SEASONAL_DISPLAY.map((s) => \`"\${s.id}"\`).join(' | ')} | "none"\` },
        defaultValue: { summary: 'none' },
      },
    },
    mode: {
      description: 'Mode for this story (independent of the toolbar).',
      control: 'select',
      options: ['light', 'dark'],
      table: {
        type: { summary: '"light" | "dark"' },
        defaultValue: { summary: 'light' },
      },
    },
  },
  args: {
    special: 'none',
    mode: 'light',
  },
  render: (args) => {
    const { special, mode } = args as { special: string; mode: Mode }
    return (
      <div className="p-6">
        <div className="mx-auto max-w-3xl">
          <ThemeCell
            mode={mode}
            special={special === 'none' ? null : (special as SeasonalThemeId)}
          />
        </div>
      </div>
    )
  },
}`,...y.parameters?.docs?.source},description:{story:`Renders the showcase for one Special × one Mode at a time, both selected via
argTypes. The Storybook Theme / Season toolbar is intentionally bypassed
here — this story is for inspecting a single combination in isolation, and
the VRT spec drives the 16 patterns by varying these args via the URL
(\`&args=special:...;mode:...\`).`,...y.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Cascade Verification',
  render: () => (
    <div className="p-6">
      <div className="mx-auto max-w-5xl">
        <CascadeTable />
      </div>
    </div>
  ),
}`,...S.parameters?.docs?.source},description:{story:`For each canonical token, renders a color swatch inside a scoped wrapper
(Mode class + \`data-theme\`) across four scenarios — light/no-Special,
light/spring-early, dark/no-Special, dark/spring-early. The browser's CSS
cascade resolves \`var(--color-X)\` per scenario, so the swatch colors
empirically prove which axis each token follows: Special-owned tokens shift
between the (none) and (spring-early) columns; Mode-owned tokens shift
between the light and dark columns; \`--color-info\` stays pinned to blue.`,...S.parameters?.docs?.description}}}})))()}w();export{S as CascadeVerification,v as Overview,y as PerSpecial,C as __namedExportsOrder,_ as default};