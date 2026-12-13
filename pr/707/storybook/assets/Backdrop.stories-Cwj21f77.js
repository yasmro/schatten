import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-BN1G86X7.js";import{a as n,c as r,i,n as a,o,r as s,t as c}from"./docs-ui-29EBSssm.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),l=t(),u={title:`Tokens/Backdrop`,parameters:{layout:`fullscreen`}},d=[{name:`--st-backdrop-base`,default:`var(--color-background)`,note:`Flat color under the mesh. Also the single color shown when the gradient is off (forced colors, more contrast, reduced transparency, print).`},{name:`--st-backdrop-accent`,default:`var(--color-theme-500)`,note:`The one hue of the mesh. It follows the active Special, so a seasonal theme tints the backdrop with no extra work.`},{name:`--st-backdrop-accent-2`,default:`var(--color-theme-300)`,note:`An optional second hue. The default is a lighter rung of the same ramp; pass any color for a second hue.`},{name:`--st-backdrop-grain`,default:`0.08`,note:`Grain strength. 0 turns the grain off. Clamped to 0.1 so text contrast holds.`},{name:`--st-backdrop-grain-size`,default:`240px`,note:`Edge of the repeating grain tile.`}],f=()=>(0,l.jsxs)(`div`,{className:`max-w-md`,children:[(0,l.jsx)(`h2`,{className:`text-2xl font-semibold text-foreground m-0`,children:`A quiet place to begin`}),(0,l.jsx)(`p`,{className:`mt-3 mb-0 text-base text-foreground`,children:`Primary text keeps AA contrast on the lightest and the darkest point of the region.`}),(0,l.jsx)(`p`,{className:`mt-2 mb-0 text-sm text-foreground-muted`,children:`Muted text does too, in light and dark, with every seasonal theme.`})]}),p=({label:e,style:t})=>(0,l.jsxs)(`figure`,{className:`m-0`,children:[(0,l.jsx)(`div`,{className:`st-backdrop rounded-2xl p-8 min-h-60`,style:t,children:(0,l.jsx)(f,{})}),(0,l.jsx)(`figcaption`,{className:`mt-2 text-xs font-mono text-foreground-muted`,children:e})]}),m={name:`Mesh`,render:()=>(0,l.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,l.jsx)(n,{children:`Backdrop`}),(0,l.jsxs)(s,{children:[(0,l.jsx)(`code`,{children:`.st-backdrop`}),` is a decorative background for large regions — a hero, a sign-in screen, an empty area — and for docs and landing pages. It is a soft mesh gradient with a fine grain over it, made with CSS only: no image file, no script, no`,` `,(0,l.jsx)(`code`,{children:`backdrop-filter`}),`. It is opt-in; no component uses it. Do not put it on the surface of a Card or a Popover.`]}),(0,l.jsx)(o,{children:`Mesh with the default hue`}),(0,l.jsx)(i,{children:`With no Special active, the ramp is the neutral alabaster scale, so the mesh is nearly neutral. Switch the Theme toolbar to a season to see it take that hue.`}),(0,l.jsx)(p,{label:`class='st-backdrop'`}),(0,l.jsx)(o,{children:`Tinted by the theme ramp`}),(0,l.jsxs)(i,{children:[`The accent is a rung of `,(0,l.jsx)(`code`,{children:`--color-theme-*`}),`. Here the accent is set on the region to stand in for a Special; in an app, set `,(0,l.jsx)(`code`,{children:`data-theme`}),` on`,` `,(0,l.jsx)(`code`,{children:`<html>`}),`.`]}),(0,l.jsx)(p,{label:`--st-backdrop-accent: oklch(0.64 0.1 12)`,style:{"--st-backdrop-accent":`oklch(0.64 0.1 12)`}})]})},h={name:`Grain and Second Hue`,render:()=>(0,l.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,l.jsx)(n,{children:`Grain and second hue`}),(0,l.jsxs)(s,{children:[`The grain is its own axis: `,(0,l.jsx)(`code`,{children:`--st-backdrop-grain`}),` sets its strength and 0 turns it off. A second hue is passed with `,(0,l.jsx)(`code`,{children:`--st-backdrop-accent-2`}),`. The contrast guarantee holds while the color you pass has a lightness between ramp rungs 400 and 600.`]}),(0,l.jsxs)(`div`,{className:`grid gap-6`,children:[(0,l.jsx)(p,{label:`--st-backdrop-grain: 0`,style:{"--st-backdrop-grain":`0`}}),(0,l.jsx)(p,{label:`--st-backdrop-grain: 0.1 (the cap)`,style:{"--st-backdrop-grain":`0.1`,"--st-backdrop-accent":`oklch(0.64 0.1 12)`}}),(0,l.jsx)(p,{label:`--st-backdrop-accent: oklch(0.64 0.1 12); --st-backdrop-accent-2: oklch(0.64 0.1 250)`,style:{"--st-backdrop-accent":`oklch(0.64 0.1 12)`,"--st-backdrop-accent-2":`oklch(0.64 0.1 250)`}})]})]})},g={name:`Tokens and Usage`,render:()=>(0,l.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,l.jsx)(n,{children:`Backdrop tokens`}),(0,l.jsxs)(s,{children:[`The class `,(0,l.jsx)(`code`,{children:`st-backdrop`}),` and five custom properties are the whole public surface. It ships in `,(0,l.jsx)(`code`,{children:`schatten.css`}),` only; there is no `,(0,l.jsx)(`code`,{children:`css/backdrop`}),` subpath.`]}),(0,l.jsx)(o,{children:`Custom properties`}),(0,l.jsx)(a,{caption:`Backdrop custom properties and their defaults`,headers:[`Property`,`Default`,`Meaning`],rows:d.map(e=>({key:e.name,cells:[(0,l.jsx)(`code`,{children:e.name},`n`),(0,l.jsx)(`code`,{children:e.default},`d`),e.note]}))}),(0,l.jsx)(o,{children:`Use`}),(0,l.jsx)(c,{children:`<section class="st-backdrop" style="padding: 4rem 2rem">
  <h1>Welcome</h1>
  <p>Content paints above the mesh and the grain.</p>
</section>

/* second hue and a stronger grain */
.hero {
  --st-backdrop-accent-2: oklch(0.64 0.1 250);
  --st-backdrop-grain: 0.1;
}`}),(0,l.jsx)(o,{children:`What it does for you`}),(0,l.jsxs)(`ul`,{className:`text-sm text-foreground-muted leading-relaxed pl-5 list-disc`,children:[(0,l.jsxs)(`li`,{children:[`Sets `,(0,l.jsx)(`code`,{children:`position: relative`}),` and `,(0,l.jsx)(`code`,{children:`isolation: isolate`}),` on the element, so the grain layer stays inside it. Override `,(0,l.jsx)(`code`,{children:`position`}),` from the`,` `,(0,l.jsx)(`code`,{children:`utilities`}),` layer if you need another value.`]}),(0,l.jsx)(`li`,{children:`Follows light and dark, and the active Special, through the theme tokens; the mesh colors are low-percentage mixes of the accent into the base.`}),(0,l.jsxs)(`li`,{children:[`Text contrast (AA) for `,(0,l.jsx)(`code`,{children:`--color-foreground`}),` and`,` `,(0,l.jsx)(`code`,{children:`--color-foreground-muted`}),` is checked at the lightest and the darkest point, with the grain at its cap, for the default ramp and every seasonal theme in both modes.`]}),(0,l.jsxs)(`li`,{children:[`Under `,(0,l.jsx)(`code`,{children:`forced-colors`}),`, `,(0,l.jsx)(`code`,{children:`prefers-contrast: more`}),`,`,` `,(0,l.jsx)(`code`,{children:`prefers-reduced-transparency: reduce`}),` and print, the gradient and the grain are dropped and the region is the flat `,(0,l.jsx)(`code`,{children:`--st-backdrop-base`}),`.`]}),(0,l.jsxs)(`li`,{children:[`When a Content Security Policy forbids `,(0,l.jsx)(`code`,{children:`img-src data:`}),`, the grain tile does not load and only the gradient shows.`]})]})]})},_=[`BACKDROP_TOKENS`,`Mesh`,`GrainAndSecondHue`,`TokensAndUsage`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`[
  {
    name: '--st-backdrop-base',
    default: 'var(--color-background)',
    note: 'Flat color under the mesh. Also the single color shown when the gradient is off (forced colors, more contrast, reduced transparency, print).',
  },
  {
    name: '--st-backdrop-accent',
    default: 'var(--color-theme-500)',
    note: 'The one hue of the mesh. It follows the active Special, so a seasonal theme tints the backdrop with no extra work.',
  },
  {
    name: '--st-backdrop-accent-2',
    default: 'var(--color-theme-300)',
    note: 'An optional second hue. The default is a lighter rung of the same ramp; pass any color for a second hue.',
  },
  {
    name: '--st-backdrop-grain',
    default: '0.08',
    note: 'Grain strength. 0 turns the grain off. Clamped to 0.1 so text contrast holds.',
  },
  {
    name: '--st-backdrop-grain-size',
    default: '240px',
    note: 'Edge of the repeating grain tile.',
  },
] as const`,...d.parameters?.docs?.source},description:{story:'The public `--st-backdrop-*` custom properties, sourced from\n`src/styles/backdrop.css` (the defaults are `var()` fallbacks there, not\n`:root` declarations — `Backdrop.drift.test.ts` pins this table to them).\n\n`default` is the literal fallback; `follows` names the token it resolves to\nwhen the fallback is itself a token, so the table reads as\n"what does this follow, and where".',...d.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Mesh',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop</PageTitle>
      <Lead>
        <code>.st-backdrop</code> is a decorative background for large regions — a hero, a sign-in
        screen, an empty area — and for docs and landing pages. It is a soft mesh gradient with a
        fine grain over it, made with CSS only: no image file, no script, no{' '}
        <code>backdrop-filter</code>. It is opt-in; no component uses it. Do not put it on the
        surface of a Card or a Popover.
      </Lead>

      <SectionTitle>Mesh with the default hue</SectionTitle>
      <Note>
        With no Special active, the ramp is the neutral alabaster scale, so the mesh is nearly
        neutral. Switch the Theme toolbar to a season to see it take that hue.
      </Note>
      <Region label="class='st-backdrop'" />

      <SectionTitle>Tinted by the theme ramp</SectionTitle>
      <Note>
        The accent is a rung of <code>--color-theme-*</code>. Here the accent is set on the region
        to stand in for a Special; in an app, set <code>data-theme</code> on{' '}
        <code>&lt;html&gt;</code>.
      </Note>
      <Region
        label="--st-backdrop-accent: oklch(0.64 0.1 12)"
        style={{ '--st-backdrop-accent': 'oklch(0.64 0.1 12)' }}
      />
    </div>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Grain and Second Hue',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Grain and second hue</PageTitle>
      <Lead>
        The grain is its own axis: <code>--st-backdrop-grain</code> sets its strength and 0 turns it
        off. A second hue is passed with <code>--st-backdrop-accent-2</code>. The contrast guarantee
        holds while the color you pass has a lightness between ramp rungs 400 and 600.
      </Lead>

      <div className="grid gap-6">
        <Region label="--st-backdrop-grain: 0" style={{ '--st-backdrop-grain': '0' }} />
        <Region
          label="--st-backdrop-grain: 0.1 (the cap)"
          style={{ '--st-backdrop-grain': '0.1', '--st-backdrop-accent': 'oklch(0.64 0.1 12)' }}
        />
        <Region
          label="--st-backdrop-accent: oklch(0.64 0.1 12); --st-backdrop-accent-2: oklch(0.64 0.1 250)"
          style={{
            '--st-backdrop-accent': 'oklch(0.64 0.1 12)',
            '--st-backdrop-accent-2': 'oklch(0.64 0.1 250)',
          }}
        />
      </div>
    </div>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Tokens and Usage',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop tokens</PageTitle>
      <Lead>
        The class <code>st-backdrop</code> and five custom properties are the whole public surface.
        It ships in <code>schatten.css</code> only; there is no <code>css/backdrop</code> subpath.
      </Lead>

      <SectionTitle>Custom properties</SectionTitle>
      <DocsTable
        caption="Backdrop custom properties and their defaults"
        headers={['Property', 'Default', 'Meaning']}
        rows={BACKDROP_TOKENS.map((t) => ({
          key: t.name,
          cells: [<code key="n">{t.name}</code>, <code key="d">{t.default}</code>, t.note],
        }))}
      />

      <SectionTitle>Use</SectionTitle>
      <CodeBlock>{\`<section class="st-backdrop" style="padding: 4rem 2rem">
  <h1>Welcome</h1>
  <p>Content paints above the mesh and the grain.</p>
</section>

/* second hue and a stronger grain */
.hero {
  --st-backdrop-accent-2: oklch(0.64 0.1 250);
  --st-backdrop-grain: 0.1;
}\`}</CodeBlock>

      <SectionTitle>What it does for you</SectionTitle>
      <ul className="text-sm text-foreground-muted leading-relaxed pl-5 list-disc">
        <li>
          Sets <code>position: relative</code> and <code>isolation: isolate</code> on the element,
          so the grain layer stays inside it. Override <code>position</code> from the{' '}
          <code>utilities</code> layer if you need another value.
        </li>
        <li>
          Follows light and dark, and the active Special, through the theme tokens; the mesh colors
          are low-percentage mixes of the accent into the base.
        </li>
        <li>
          Text contrast (AA) for <code>--color-foreground</code> and{' '}
          <code>--color-foreground-muted</code> is checked at the lightest and the darkest point,
          with the grain at its cap, for the default ramp and every seasonal theme in both modes.
        </li>
        <li>
          Under <code>forced-colors</code>, <code>prefers-contrast: more</code>,{' '}
          <code>prefers-reduced-transparency: reduce</code> and print, the gradient and the grain
          are dropped and the region is the flat <code>--st-backdrop-base</code>.
        </li>
        <li>
          When a Content Security Policy forbids <code>img-src data:</code>, the grain tile does not
          load and only the gradient shows.
        </li>
      </ul>
    </div>
  ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{d as BACKDROP_TOKENS,h as GrainAndSecondHue,m as Mesh,g as TokensAndUsage,_ as __namedExportsOrder,u as default};