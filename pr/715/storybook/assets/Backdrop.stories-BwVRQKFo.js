import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-D35lfJf5.js";import{i as n,n as r,r as i,t as a}from"./EmptyState-BybddhnX.js";import{n as o,t as s}from"./Button-BQsrUfYV.js";import{a as c,n as l,o as u,s as d,t as f}from"./Card-BeN2hVB7.js";import{n as p,t as m}from"./Field-C7ab4PJG.js";import{n as h,t as g}from"./Input-B-8dw2qp.js";import{a as _,c as v,i as y,n as b,o as x,r as S,t as C}from"./docs-ui-BTsg2n1Y.js";var w;function T(){return(T=e((()=>{w=[{name:`--st-backdrop-base`,default:`var(--color-background)`,note:`Flat color under the mesh. Also the single color shown when the gradient is off (forced colors, more contrast, reduced transparency, print). Text contrast is not guaranteed once you change it.`},{name:`--st-backdrop-accent`,default:`var(--color-theme-500)`,note:`The one hue of the mesh. It follows the active Special, so a seasonal theme gives the backdrop a slight tint.`},{name:`--st-backdrop-accent-2`,default:`var(--st-backdrop-accent, var(--color-theme-300))`,note:`An optional second hue. It follows --st-backdrop-accent, so one accent gives a one-hue mesh. With neither set it is a lighter rung of the theme ramp.`},{name:`--st-backdrop-grain`,default:`0.08`,note:`Grain strength, a number. 0 turns it off. Mostly for turning it down: the cap, 0.1, looks almost like the default. Larger values are clamped, and a non-number such as 8% falls back to 0.08.`},{name:`--st-backdrop-grain-size`,default:`240px`,note:`Edge of the repeating grain tile.`},{name:`--st-backdrop-stop-1`,default:`var(--schatten-backdrop-p1)`,note:`The darkest color of a vivid region, at the top. Vivid regions only. Unset, it is the palette's own color.`},{name:`--st-backdrop-stop-2`,default:`var(--schatten-backdrop-p2)`,note:`The second color, at about a third of the way down. Vivid regions only. Unset, it is the palette's own color.`},{name:`--st-backdrop-stop-3`,default:`var(--schatten-backdrop-p3)`,note:`The third color, at about two thirds. Vivid regions only. Unset, it is the palette's own color.`},{name:`--st-backdrop-stop-4`,default:`var(--schatten-backdrop-p4)`,note:`The lightest color, at the bottom. Vivid regions only. Unset, it is the palette's own color.`}]})))()}var E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),o(),d(),p(),h(),r(),T(),v(),E=t(),D={title:`Tokens/Backdrop`,parameters:{layout:`fullscreen`}},O=()=>(0,E.jsxs)(`div`,{className:`max-w-md`,children:[(0,E.jsx)(`h2`,{className:`text-2xl font-semibold text-foreground m-0`,children:`A quiet place to begin`}),(0,E.jsx)(`p`,{className:`mt-3 mb-0 text-base text-foreground`,children:`Body text sits directly on the backdrop.`}),(0,E.jsx)(`p`,{className:`mt-2 mb-0 text-sm text-foreground-muted`,children:`Muted text carries the supporting detail.`})]}),k=({label:e,style:t,className:n=`p-8 min-h-60`,children:r=(0,E.jsx)(O,{})})=>(0,E.jsxs)(`figure`,{className:`m-0`,children:[(0,E.jsx)(`div`,{className:`st-backdrop rounded-2xl ${n}`,style:t,children:r}),(0,E.jsx)(`figcaption`,{className:`mt-2 text-xs font-mono text-foreground-muted`,children:e})]}),A={name:`Mesh`,render:()=>(0,E.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,E.jsx)(_,{children:`Backdrop`}),(0,E.jsxs)(S,{children:[(0,E.jsx)(`code`,{children:`.st-backdrop`}),` is a decorative background for large regions — a hero, a sign-in screen, an empty area — and for docs and landing pages. It is a soft mesh gradient with a fine grain over it, made with CSS only: no image file, no script, no`,` `,(0,E.jsx)(`code`,{children:`backdrop-filter`}),`. It is opt-in; no component uses it. It is not the dimming layer behind a Dialog. Do not put it on the surface of a Card or a Popover.`]}),(0,E.jsxs)(y,{children:[`With no Special active, the ramp is the neutral alabaster scale, so the mesh is nearly neutral. Pick a season in the Season toolbar to see the examples take a faint tint of its hue. In an app, set `,(0,E.jsx)(`code`,{children:`data-theme`}),` on `,(0,E.jsx)(`code`,{children:`<html>`}),`.`]}),(0,E.jsx)(x,{children:`Hero`}),(0,E.jsx)(k,{label:`class='st-backdrop'`,className:`px-8 py-16`,children:(0,E.jsxs)(`div`,{className:`max-w-md`,children:[(0,E.jsx)(`h2`,{className:`text-3xl font-semibold text-foreground m-0`,children:`Write it down, calmly`}),(0,E.jsx)(`p`,{className:`mt-3 mb-6 text-base text-foreground-muted`,children:`A notebook for the work that needs a second look.`}),(0,E.jsxs)(`div`,{className:`flex gap-3`,children:[(0,E.jsx)(s,{children:`Start writing`}),(0,E.jsx)(s,{variant:`secondary`,children:`Read the guide`})]})]})}),(0,E.jsx)(x,{children:`Sign-in screen`}),(0,E.jsx)(k,{label:`st-backdrop behind a Card`,className:`flex justify-center px-8 py-12`,children:(0,E.jsxs)(f,{className:`w-full max-w-xs`,children:[(0,E.jsx)(c,{children:(0,E.jsx)(u,{children:`Sign in`})}),(0,E.jsx)(l,{children:(0,E.jsxs)(`div`,{className:`grid gap-4`,children:[(0,E.jsx)(m,{label:`Email`,children:(0,E.jsx)(g,{type:`email`,autoComplete:`email`,placeholder:`you@example.com`})}),(0,E.jsx)(m,{label:`Password`,children:(0,E.jsx)(g,{type:`password`,autoComplete:`current-password`})}),(0,E.jsx)(s,{children:`Sign in`})]})})]})}),(0,E.jsx)(x,{children:`Empty state`}),(0,E.jsx)(k,{label:`st-backdrop around an EmptyState`,className:`px-8 py-10`,children:(0,E.jsx)(a,{icon:i,title:`No notes yet`,description:`Notes you write appear here.`,action:(0,E.jsx)(s,{children:`New note`})})})]})},j={name:`Grain and Second Hue`,render:()=>(0,E.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,E.jsx)(_,{children:`Grain and second hue`}),(0,E.jsxs)(S,{children:[`The grain is its own axis: `,(0,E.jsx)(`code`,{children:`--st-backdrop-grain`}),` sets its strength and 0 turns it off. One accent gives a one-hue mesh, because `,(0,E.jsx)(`code`,{children:`--st-backdrop-accent-2`}),` follows it; pass a second color for a second hue.`]}),(0,E.jsxs)(`div`,{className:`grid gap-6`,children:[(0,E.jsx)(k,{label:`--st-backdrop-grain: 0`,style:{"--st-backdrop-grain":`0`}}),(0,E.jsx)(k,{label:`--st-backdrop-grain: 0.1 (the cap)`,style:{"--st-backdrop-grain":`0.1`}}),(0,E.jsx)(k,{label:`--st-backdrop-accent: var(--color-vermillion)`,style:{"--st-backdrop-accent":`var(--color-vermillion)`}}),(0,E.jsx)(k,{label:`accent: var(--color-vermillion); accent-2: var(--color-indigo) (the pair is outside the contrast guarantee)`,style:{"--st-backdrop-accent":`var(--color-vermillion)`,"--st-backdrop-accent-2":`var(--color-indigo)`}})]})]})},M=[{cls:`st-backdrop--indigo-dusk`,name:`Indigo Dusk`},{cls:`st-backdrop--ember`,name:`Ember`},{cls:`st-backdrop--jade`,name:`Jade`},{cls:`st-backdrop--wisteria`,name:`Wisteria`},{cls:`st-backdrop--mist`,name:`Mist`}],N={name:`Vivid`,render:()=>(0,E.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,E.jsx)(_,{children:`Vivid backdrop`}),(0,E.jsxs)(S,{children:[`A palette modifier on `,(0,E.jsx)(`code`,{children:`st-backdrop`}),` gives a region four saturated colors, dark at the top and light at the bottom, with a stronger grain. Use it for a hero or a landing section that should carry the page, not for a quiet background. The colors are fixed: a vivid region looks the same in light, dark and every Special.`]}),(0,E.jsx)(y,{children:`No text contrast is guaranteed on a vivid region. Put text on a panel (a Card, or a dark block), as in the examples, and check the pair you ship.`}),(0,E.jsxs)(`div`,{className:`grid gap-8 mt-6`,children:[M.map(e=>(0,E.jsxs)(`figure`,{className:`m-0`,children:[(0,E.jsx)(`div`,{className:`st-backdrop ${e.cls} rounded-2xl px-8 py-10 min-h-96 flex items-center`,children:(0,E.jsxs)(f,{className:`w-full max-w-xs`,children:[(0,E.jsx)(c,{children:(0,E.jsx)(u,{children:e.name})}),(0,E.jsx)(l,{children:(0,E.jsx)(`p`,{className:`m-0 text-sm text-foreground-muted`,children:`Text sits on a panel.`})})]})}),(0,E.jsxs)(`figcaption`,{className:`mt-2 text-xs font-mono text-foreground-muted`,children:[`class="st-backdrop `,e.cls,`"`]})]},e.cls)),(0,E.jsx)(k,{label:`--vivid with your own stops: --st-backdrop-stop-1..4`,className:`p-8 min-h-60 st-backdrop--vivid`,style:{"--st-backdrop-stop-1":`oklch(0.17 0.05 150)`,"--st-backdrop-stop-2":`oklch(0.42 0.12 150)`,"--st-backdrop-stop-3":`oklch(0.68 0.15 100)`,"--st-backdrop-stop-4":`oklch(0.85 0.12 70)`},children:(0,E.jsx)(f,{className:`w-full max-w-xs`,children:(0,E.jsx)(l,{children:(0,E.jsx)(`p`,{className:`m-0 text-sm`,children:`Four stops, dark to light.`})})})})]})]})},P={name:`Tokens and Usage`,render:()=>(0,E.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,E.jsx)(_,{children:`Backdrop tokens`}),(0,E.jsxs)(S,{children:[`The class `,(0,E.jsx)(`code`,{children:`st-backdrop`}),`, its vivid modifiers and nine custom properties are the whole public surface. It ships in `,(0,E.jsx)(`code`,{children:`schatten.css`}),` only; there is no`,` `,(0,E.jsx)(`code`,{children:`css/backdrop`}),` subpath.`]}),(0,E.jsx)(x,{children:`Custom properties`}),(0,E.jsx)(b,{caption:`Backdrop custom properties and their defaults`,headers:[`Property`,`Default`,`Meaning`],rows:w.map(e=>({key:e.name,cells:[(0,E.jsx)(`code`,{children:e.name},`n`),(0,E.jsx)(`code`,{children:e.default},`d`),e.note]}))}),(0,E.jsx)(x,{children:`Use`}),(0,E.jsx)(y,{children:`HTML. A custom property can be passed inline:`}),(0,E.jsx)(C,{children:`<section class="st-backdrop" style="padding: 4rem 2rem">
  <h1>Welcome</h1>
  <p>Content paints above the mesh and the grain.</p>
</section>

<section class="st-backdrop"
  style="--st-backdrop-accent: var(--color-vermillion)">
  <h2>One vermillion hue</h2>
</section>`}),(0,E.jsx)(y,{children:`CSS. Or set the properties in a rule of your own:`}),(0,E.jsx)(C,{children:`.hero {
  --st-backdrop-accent: var(--color-vermillion);
  --st-backdrop-accent-2: var(--color-indigo);
  --st-backdrop-grain: 0.05;
}`}),(0,E.jsx)(x,{children:`Where to put it`}),(0,E.jsxs)(y,{children:[`Put `,(0,E.jsx)(`code`,{children:`st-backdrop`}),` on an outer element, not on a scrolling one. The grain covers the visible box only, so on an element with `,(0,E.jsx)(`code`,{children:`overflow: auto`}),` or`,` `,(0,E.jsx)(`code`,{children:`scroll`}),` it scrolls away with the content.`]}),(0,E.jsx)(x,{children:`Contrast guarantee`}),(0,E.jsxs)(y,{children:[`Text in `,(0,E.jsx)(`code`,{children:`--color-foreground`}),` and `,(0,E.jsx)(`code`,{children:`--color-foreground-muted`}),` keeps AA (4.5:1) at the lightest and the darkest point, with the grain at its cap, in light and dark, in every theme, when the accent is one of these:`]}),(0,E.jsxs)(`ul`,{className:`text-sm text-foreground-muted leading-relaxed pl-5 list-disc`,children:[(0,E.jsx)(`li`,{children:`the default (left unset);`}),(0,E.jsx)(`li`,{children:`a color whose OKLCH lightness is between ramp rungs 400 and 600: L 0.56–0.74 on the seasonal ramps, L 0.48–0.71 on the default ramp, so L 0.56–0.71 holds in every theme;`}),(0,E.jsxs)(`li`,{children:[(0,E.jsx)(`code`,{children:`--color-vermillion`}),` alone, or `,(0,E.jsx)(`code`,{children:`--color-indigo`}),` alone.`]})]}),(0,E.jsxs)(y,{children:[`Not guaranteed: vermillion and indigo together, any other text color (for example`,` `,(0,E.jsx)(`code`,{children:`--color-foreground-subtle`}),`), or an overridden `,(0,E.jsx)(`code`,{children:`--st-backdrop-base`}),` or`,` `,(0,E.jsx)(`code`,{children:`--color-surface`}),`.`]}),(0,E.jsx)(x,{children:`What it does for you`}),(0,E.jsxs)(`ul`,{className:`text-sm text-foreground-muted leading-relaxed pl-5 list-disc`,children:[(0,E.jsxs)(`li`,{children:[`Sets `,(0,E.jsx)(`code`,{children:`position: relative`}),` and `,(0,E.jsx)(`code`,{children:`isolation: isolate`}),` on the element, so the grain layer stays inside it. Override `,(0,E.jsx)(`code`,{children:`position`}),` from the`,` `,(0,E.jsx)(`code`,{children:`utilities`}),` layer if you need another value.`]}),(0,E.jsx)(`li`,{children:`Follows light and dark, and the active Special, through the theme tokens; the mesh colors are low-percentage mixes of the accent into the base.`}),(0,E.jsxs)(`li`,{children:[`Under `,(0,E.jsx)(`code`,{children:`forced-colors`}),`, `,(0,E.jsx)(`code`,{children:`prefers-contrast: more`}),`,`,` `,(0,E.jsx)(`code`,{children:`prefers-reduced-transparency: reduce`}),` and print, the gradient and the grain are dropped and the region is the flat `,(0,E.jsx)(`code`,{children:`--st-backdrop-base`}),`.`]}),(0,E.jsxs)(`li`,{children:[`When a Content Security Policy forbids `,(0,E.jsx)(`code`,{children:`img-src data:`}),`, the grain tile does not load and only the gradient shows.`]})]})]})},F=[`Mesh`,`GrainAndSecondHue`,`Vivid`,`TokensAndUsage`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Mesh',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop</PageTitle>
      <Lead>
        <code>.st-backdrop</code> is a decorative background for large regions — a hero, a sign-in
        screen, an empty area — and for docs and landing pages. It is a soft mesh gradient with a
        fine grain over it, made with CSS only: no image file, no script, no{' '}
        <code>backdrop-filter</code>. It is opt-in; no component uses it. It is not the dimming
        layer behind a Dialog. Do not put it on the surface of a Card or a Popover.
      </Lead>
      <Note>
        With no Special active, the ramp is the neutral alabaster scale, so the mesh is nearly
        neutral. Pick a season in the Season toolbar to see the examples take a faint tint of its
        hue. In an app, set <code>data-theme</code> on <code>&lt;html&gt;</code>.
      </Note>

      <SectionTitle>Hero</SectionTitle>
      <Region label="class='st-backdrop'" className="px-8 py-16">
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold text-foreground m-0">Write it down, calmly</h2>
          <p className="mt-3 mb-6 text-base text-foreground-muted">
            A notebook for the work that needs a second look.
          </p>
          <div className="flex gap-3">
            <Button>Start writing</Button>
            <Button variant="secondary">Read the guide</Button>
          </div>
        </div>
      </Region>

      <SectionTitle>Sign-in screen</SectionTitle>
      <Region label="st-backdrop behind a Card" className="flex justify-center px-8 py-12">
        <Card className="w-full max-w-xs">
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <Field label="Email">
                <Input type="email" autoComplete="email" placeholder="you@example.com" />
              </Field>
              <Field label="Password">
                <Input type="password" autoComplete="current-password" />
              </Field>
              <Button>Sign in</Button>
            </div>
          </CardContent>
        </Card>
      </Region>

      <SectionTitle>Empty state</SectionTitle>
      <Region label="st-backdrop around an EmptyState" className="px-8 py-10">
        <EmptyState
          icon={Inbox}
          title="No notes yet"
          description="Notes you write appear here."
          action={<Button>New note</Button>}
        />
      </Region>
    </div>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Grain and Second Hue',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Grain and second hue</PageTitle>
      <Lead>
        The grain is its own axis: <code>--st-backdrop-grain</code> sets its strength and 0 turns it
        off. One accent gives a one-hue mesh, because <code>--st-backdrop-accent-2</code> follows
        it; pass a second color for a second hue.
      </Lead>

      <div className="grid gap-6">
        <Region label="--st-backdrop-grain: 0" style={{ '--st-backdrop-grain': '0' }} />
        <Region
          label="--st-backdrop-grain: 0.1 (the cap)"
          style={{ '--st-backdrop-grain': '0.1' }}
        />
        <Region
          label="--st-backdrop-accent: var(--color-vermillion)"
          style={{ '--st-backdrop-accent': 'var(--color-vermillion)' }}
        />
        <Region
          label="accent: var(--color-vermillion); accent-2: var(--color-indigo) (the pair is outside the contrast guarantee)"
          style={{
            '--st-backdrop-accent': 'var(--color-vermillion)',
            '--st-backdrop-accent-2': 'var(--color-indigo)',
          }}
        />
      </div>
    </div>
  ),
}`,...j.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Vivid',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Vivid backdrop</PageTitle>
      <Lead>
        A palette modifier on <code>st-backdrop</code> gives a region four saturated colors, dark at
        the top and light at the bottom, with a stronger grain. Use it for a hero or a landing
        section that should carry the page, not for a quiet background. The colors are fixed: a
        vivid region looks the same in light, dark and every Special.
      </Lead>
      <Note>
        No text contrast is guaranteed on a vivid region. Put text on a panel (a Card, or a dark
        block), as in the examples, and check the pair you ship.
      </Note>

      <div className="grid gap-8 mt-6">
        {PALETTES.map((p) => (
          <figure key={p.cls} className="m-0">
            <div
              className={\`st-backdrop \${p.cls} rounded-2xl px-8 py-10 min-h-96 flex items-center\`}
            >
              <Card className="w-full max-w-xs">
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="m-0 text-sm text-foreground-muted">Text sits on a panel.</p>
                </CardContent>
              </Card>
            </div>
            <figcaption className="mt-2 text-xs font-mono text-foreground-muted">
              class=&quot;st-backdrop {p.cls}&quot;
            </figcaption>
          </figure>
        ))}
        <Region
          label="--vivid with your own stops: --st-backdrop-stop-1..4"
          className="p-8 min-h-60 st-backdrop--vivid"
          style={{
            '--st-backdrop-stop-1': 'oklch(0.17 0.05 150)',
            '--st-backdrop-stop-2': 'oklch(0.42 0.12 150)',
            '--st-backdrop-stop-3': 'oklch(0.68 0.15 100)',
            '--st-backdrop-stop-4': 'oklch(0.85 0.12 70)',
          }}
        >
          <Card className="w-full max-w-xs">
            <CardContent>
              <p className="m-0 text-sm">Four stops, dark to light.</p>
            </CardContent>
          </Card>
        </Region>
      </div>
    </div>
  ),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Tokens and Usage',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop tokens</PageTitle>
      <Lead>
        The class <code>st-backdrop</code>, its vivid modifiers and nine custom properties are the
        whole public surface. It ships in <code>schatten.css</code> only; there is no{' '}
        <code>css/backdrop</code> subpath.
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
      <Note>HTML. A custom property can be passed inline:</Note>
      <CodeBlock>{\`<section class="st-backdrop" style="padding: 4rem 2rem">
  <h1>Welcome</h1>
  <p>Content paints above the mesh and the grain.</p>
</section>

<section class="st-backdrop"
  style="--st-backdrop-accent: var(--color-vermillion)">
  <h2>One vermillion hue</h2>
</section>\`}</CodeBlock>
      <Note>CSS. Or set the properties in a rule of your own:</Note>
      <CodeBlock>{\`.hero {
  --st-backdrop-accent: var(--color-vermillion);
  --st-backdrop-accent-2: var(--color-indigo);
  --st-backdrop-grain: 0.05;
}\`}</CodeBlock>

      <SectionTitle>Where to put it</SectionTitle>
      <Note>
        Put <code>st-backdrop</code> on an outer element, not on a scrolling one. The grain covers
        the visible box only, so on an element with <code>overflow: auto</code> or{' '}
        <code>scroll</code> it scrolls away with the content.
      </Note>

      <SectionTitle>Contrast guarantee</SectionTitle>
      <Note>
        Text in <code>--color-foreground</code> and <code>--color-foreground-muted</code> keeps AA
        (4.5:1) at the lightest and the darkest point, with the grain at its cap, in light and dark,
        in every theme, when the accent is one of these:
      </Note>
      <ul className="text-sm text-foreground-muted leading-relaxed pl-5 list-disc">
        <li>the default (left unset);</li>
        <li>
          a color whose OKLCH lightness is between ramp rungs 400 and 600: L 0.56–0.74 on the
          seasonal ramps, L 0.48–0.71 on the default ramp, so L 0.56–0.71 holds in every theme;
        </li>
        <li>
          <code>--color-vermillion</code> alone, or <code>--color-indigo</code> alone.
        </li>
      </ul>
      <Note>
        Not guaranteed: vermillion and indigo together, any other text color (for example{' '}
        <code>--color-foreground-subtle</code>), or an overridden <code>--st-backdrop-base</code> or{' '}
        <code>--color-surface</code>.
      </Note>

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
}`,...P.parameters?.docs?.source}}}})))()}I();export{j as GrainAndSecondHue,A as Mesh,P as TokensAndUsage,N as Vivid,F as __namedExportsOrder,D as default};