import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DBGhL8AZ.js";import{n,t as r}from"./inbox-ChuGj3U7.js";import{n as i,t as a}from"./Button-DO75-AT_.js";import{a as o,n as s,o as c,s as l,t as u}from"./Card-CyYitcRA.js";import{n as d,t as f}from"./Field-aCyHcrbS.js";import{n as p,t as m}from"./Input-Bs2-ZuVy.js";import{n as h,t as g}from"./EmptyState-4EdpEtYI.js";import{a as _,c as v,i as y,n as b,r as x,s as S,t as C,u as w}from"./docs-ui-D5qHNL0h.js";var T;function E(){return(E=e((()=>{T=[{name:`--st-backdrop-base`,default:`var(--color-background)`,note:`Flat color under the mesh. Also the single color shown when the gradient is off (forced colors, more contrast, reduced transparency, print). Text contrast is not guaranteed once you change it.`},{name:`--st-backdrop-accent`,default:`var(--color-theme-500)`,note:`The one hue of the mesh. It follows the active Special, so a seasonal theme gives the backdrop a slight tint.`},{name:`--st-backdrop-accent-2`,default:`var(--st-backdrop-accent, var(--color-theme-300))`,note:`An optional second hue. It follows --st-backdrop-accent, so one accent gives a one-hue mesh. With neither set it is a lighter rung of the theme ramp.`},{name:`--st-backdrop-grain`,default:`0.08`,note:`Grain strength, a number. 0 turns it off. Mostly for turning it down: the cap, 0.1, looks almost like the default. Larger values are clamped, and a non-number such as 8% falls back to 0.08. On a vivid region the default is 0.18 and the cap 0.25.`},{name:`--st-backdrop-grain-size`,default:`240px`,note:`Edge of the repeating grain tile.`},{name:`--st-backdrop-stop-1`,default:`oklch(0.17 0.008 70)`,note:`The darkest color of a vivid region, at the top. Vivid regions only. Unset, it follows the active season; the default shown is the color with no season.`},{name:`--st-backdrop-stop-2`,default:`oklch(0.42 0.012 70)`,note:`The second color, at about a third of the way down. Vivid regions only. Unset, it follows the active season; the default shown is the color with no season.`},{name:`--st-backdrop-stop-3`,default:`oklch(0.69 0.012 75)`,note:`The third color, at about two thirds. Vivid regions only. Unset, it follows the active season; the default shown is the color with no season.`},{name:`--st-backdrop-stop-4`,default:`oklch(0.92 0.008 80)`,note:`The lightest color, at the bottom. Vivid regions only. Unset, it follows the active season; the default shown is the color with no season.`}]})))()}var D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),i(),l(),d(),p(),h(),E(),w(),D=t(),O={title:`Tokens/Backdrop`,parameters:{layout:`fullscreen`}},k=()=>D.jsxs(`div`,{className:`max-w-md`,children:[D.jsx(`h2`,{className:`text-2xl font-semibold text-foreground m-0`,children:`A quiet place to begin`}),D.jsx(`p`,{className:`mt-3 mb-0 text-base text-foreground`,children:`Body text sits directly on the backdrop.`}),D.jsx(`p`,{className:`mt-2 mb-0 text-sm text-foreground-muted`,children:`Muted text carries the supporting detail.`})]}),A=({label:e,style:t,className:n=`p-8 min-h-60`,children:r=D.jsx(k,{})})=>D.jsxs(`figure`,{className:`m-0`,children:[D.jsx(`div`,{className:`st-backdrop rounded-2xl ${n}`,style:t,children:r}),D.jsx(`figcaption`,{className:`mt-2 text-xs font-mono text-foreground-muted`,children:e})]}),j={name:`Mesh`,render:()=>D.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[D.jsx(_,{children:`Backdrop`}),D.jsxs(x,{children:[D.jsx(`code`,{children:`.st-backdrop`}),` is a decorative background for large regions, made with CSS only. It is opt-in; no component uses it. It is not the dimming layer behind a Dialog.`]}),D.jsx(v,{path:`foundations/backdrop/`,children:`Backdrop`}),D.jsxs(y,{children:[`With no Special active, the ramp is the neutral alabaster scale, so the mesh is nearly neutral. Pick a season in the Season toolbar to see the examples take a faint tint of its hue. In an app, set `,D.jsx(`code`,{children:`data-theme`}),` on `,D.jsx(`code`,{children:`<html>`}),`.`]}),D.jsx(S,{children:`Hero`}),D.jsx(A,{label:`class='st-backdrop'`,className:`px-8 py-16`,children:D.jsxs(`div`,{className:`max-w-md`,children:[D.jsx(`h2`,{className:`text-3xl font-semibold text-foreground m-0`,children:`Write it down, calmly`}),D.jsx(`p`,{className:`mt-3 mb-6 text-base text-foreground-muted`,children:`A notebook for the work that needs a second look.`}),D.jsxs(`div`,{className:`flex gap-3`,children:[D.jsx(a,{children:`Start writing`}),D.jsx(a,{variant:`secondary`,children:`Read the guide`})]})]})}),D.jsx(S,{children:`Sign-in screen`}),D.jsx(A,{label:`st-backdrop behind a Card`,className:`flex justify-center px-8 py-12`,children:D.jsxs(u,{className:`w-full max-w-xs`,children:[D.jsx(o,{children:D.jsx(c,{children:`Sign in`})}),D.jsx(s,{children:D.jsxs(`div`,{className:`grid gap-4`,children:[D.jsx(f,{label:`Email`,children:D.jsx(m,{type:`email`,autoComplete:`email`,placeholder:`you@example.com`})}),D.jsx(f,{label:`Password`,children:D.jsx(m,{type:`password`,autoComplete:`current-password`})}),D.jsx(a,{children:`Sign in`})]})})]})}),D.jsx(S,{children:`Empty state`}),D.jsx(A,{label:`st-backdrop around an EmptyState`,className:`px-8 py-10`,children:D.jsx(g,{icon:r,title:`No notes yet`,description:`Notes you write appear here.`,action:D.jsx(a,{children:`New note`})})})]})},M={name:`Grain and Second Hue`,render:()=>D.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[D.jsx(_,{children:`Grain and second hue`}),D.jsxs(x,{children:[`The grain is its own axis: `,D.jsx(`code`,{children:`--st-backdrop-grain`}),` sets its strength and 0 turns it off. One accent gives a one-hue mesh, because `,D.jsx(`code`,{children:`--st-backdrop-accent-2`}),` follows it; pass a second color for a second hue.`]}),D.jsxs(`div`,{className:`grid gap-6`,children:[D.jsx(A,{label:`--st-backdrop-grain: 0`,style:{"--st-backdrop-grain":`0`}}),D.jsx(A,{label:`--st-backdrop-grain: 0.1 (the cap)`,style:{"--st-backdrop-grain":`0.1`}}),D.jsx(A,{label:`--st-backdrop-accent: var(--color-vermillion)`,style:{"--st-backdrop-accent":`var(--color-vermillion)`}}),D.jsx(A,{label:`accent: var(--color-vermillion); accent-2: var(--color-indigo) (the pair is outside the contrast guarantee)`,style:{"--st-backdrop-accent":`var(--color-vermillion)`,"--st-backdrop-accent-2":`var(--color-indigo)`}})]})]})},N=({label:e,style:t})=>D.jsxs(`figure`,{className:`m-0`,children:[D.jsx(`div`,{className:`st-backdrop st-backdrop--deep rounded-2xl p-8 min-h-60`,style:t,children:D.jsxs(u,{className:`max-w-sm`,children:[D.jsx(o,{children:D.jsx(c,{children:`A quiet place to begin`})}),D.jsxs(s,{children:[D.jsx(`p`,{className:`m-0 text-base text-foreground`,children:`Text sits on a Card, not on the backdrop.`}),D.jsx(`p`,{className:`mt-2 mb-0 text-sm text-foreground-muted`,children:`Muted text carries the supporting detail.`})]})]})}),D.jsx(`figcaption`,{className:`mt-2 text-xs font-mono text-foreground-muted`,children:e})]}),P={name:`Deep`,render:()=>D.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[D.jsx(_,{children:`Deep`}),D.jsxs(x,{children:[D.jsx(`code`,{children:`st-backdrop--deep`}),` paints the same mesh with the accent mixed in at 40% instead of about 10%. It still follows light and dark, the active Special and the accent tokens. No text contrast is guaranteed on it, so put text on a Card or another opaque panel.`]}),D.jsxs(`div`,{className:`grid gap-6`,children:[D.jsx(N,{label:`class='st-backdrop st-backdrop--deep'`}),D.jsx(N,{label:`--st-backdrop-accent: var(--color-vermillion)`,style:{"--st-backdrop-accent":`var(--color-vermillion)`}}),D.jsx(N,{label:`--st-backdrop-accent: var(--color-indigo)`,style:{"--st-backdrop-accent":`var(--color-indigo)`}})]})]})},F=[{theme:void 0,name:`White ash`},{theme:`season--spring-early`,name:`Purple clouds`},{theme:`season--spring-late`,name:`Mountain rim`},{theme:`season--summer-early`,name:`Fireflies`},{theme:`season--summer-peak`,name:`Moonlit night`},{theme:`season--autumn-early`,name:`Wild geese`},{theme:`season--autumn-late`,name:`Setting sun`},{theme:`season--winter-early`,name:`Frost`},{theme:`season--winter-deep`,name:`Snow light`}],I={name:`Vivid`,render:()=>D.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[D.jsx(_,{children:`Vivid backdrop`}),D.jsxs(x,{children:[D.jsx(`code`,{children:`st-backdrop--vivid`}),` gives a region four colors, dark at the top and light at the bottom. The colors follow the seasonal Special: each season has its own palette, after a scene from the opening of `,D.jsx(`em`,{children:`The Pillow Book`}),`. With no season the region is a warm ash gray. Light and dark mode use the same colors.`]}),D.jsx(y,{children:`No text contrast is guaranteed on a vivid region. Put text on a Card or another opaque panel.`}),D.jsx(`div`,{className:`mt-8 grid grid-cols-3 gap-4`,children:F.map(e=>D.jsxs(`figure`,{className:`m-0`,"data-theme":e.theme,children:[D.jsx(`div`,{className:`st-backdrop st-backdrop--vivid rounded-2xl aspect-[3/4]`}),D.jsxs(`figcaption`,{className:`mt-2 text-xs text-foreground-muted`,children:[D.jsx(`span`,{className:`block font-semibold text-foreground`,children:e.name}),D.jsx(`code`,{children:e.theme??`no Special`})]})]},e.name))}),D.jsx(S,{children:`Your own colors`}),D.jsx(y,{children:`Set the four stops, dark to light, to use a palette of your own in every season:`}),D.jsx(C,{children:`.hero {
  --st-backdrop-stop-1: oklch(0.17 0.04 190);
  --st-backdrop-stop-2: oklch(0.42 0.09 185);
  --st-backdrop-stop-3: oklch(0.68 0.13 165);
  --st-backdrop-stop-4: oklch(0.85 0.12 125);
}`})]})},L={name:`Tokens and Usage`,render:()=>D.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[D.jsx(_,{children:`Backdrop tokens`}),D.jsxs(x,{children:[`The classes `,D.jsx(`code`,{children:`st-backdrop`}),`, `,D.jsx(`code`,{children:`st-backdrop--deep`}),` and`,` `,D.jsx(`code`,{children:`st-backdrop--vivid`}),` and these nine custom properties are the whole public surface. How it is built is in`,` `,D.jsx(`code`,{children:`.claude/rules/css-api.md §Non-component blocks — st-backdrop`}),`.`]}),D.jsx(S,{children:`Custom properties`}),D.jsx(b,{caption:`Backdrop custom properties and their defaults`,headers:[`Property`,`Default`,`Meaning`],rows:T.map(e=>({key:e.name,cells:[D.jsx(`code`,{children:e.name},`n`),D.jsx(`code`,{children:e.default},`d`),e.note]}))})]})},R=[`Mesh`,`GrainAndSecondHue`,`Deep`,`Vivid`,`TokensAndUsage`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Mesh',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop</PageTitle>
      <Lead>
        <code>.st-backdrop</code> is a decorative background for large regions, made with CSS only.
        It is opt-in; no component uses it. It is not the dimming layer behind a Dialog.
      </Lead>
      <SiteLink path="foundations/backdrop/">Backdrop</SiteLink>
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Deep',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Deep</PageTitle>
      <Lead>
        <code>st-backdrop--deep</code> paints the same mesh with the accent mixed in at 40% instead
        of about 10%. It still follows light and dark, the active Special and the accent tokens. No
        text contrast is guaranteed on it, so put text on a Card or another opaque panel.
      </Lead>

      <div className="grid gap-6">
        <DeepRegion label="class='st-backdrop st-backdrop--deep'" />
        <DeepRegion
          label="--st-backdrop-accent: var(--color-vermillion)"
          style={{ '--st-backdrop-accent': 'var(--color-vermillion)' }}
        />
        <DeepRegion
          label="--st-backdrop-accent: var(--color-indigo)"
          style={{ '--st-backdrop-accent': 'var(--color-indigo)' }}
        />
      </div>
    </div>
  ),
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Vivid',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Vivid backdrop</PageTitle>
      <Lead>
        <code>st-backdrop--vivid</code> gives a region four colors, dark at the top and light at the
        bottom. The colors follow the seasonal Special: each season has its own palette, after a
        scene from the opening of <em>The Pillow Book</em>. With no season the region is a warm ash
        gray. Light and dark mode use the same colors.
      </Lead>
      <Note>
        No text contrast is guaranteed on a vivid region. Put text on a Card or another opaque
        panel.
      </Note>

      <div className="mt-8 grid grid-cols-3 gap-4">
        {VIVID_SCENES.map((scene) => (
          <figure key={scene.name} className="m-0" data-theme={scene.theme}>
            <div className="st-backdrop st-backdrop--vivid rounded-2xl aspect-[3/4]" />
            <figcaption className="mt-2 text-xs text-foreground-muted">
              <span className="block font-semibold text-foreground">{scene.name}</span>
              <code>{scene.theme ?? 'no Special'}</code>
            </figcaption>
          </figure>
        ))}
      </div>

      <SectionTitle>Your own colors</SectionTitle>
      <Note>Set the four stops, dark to light, to use a palette of your own in every season:</Note>
      <CodeBlock>{\`.hero {
  --st-backdrop-stop-1: oklch(0.17 0.04 190);
  --st-backdrop-stop-2: oklch(0.42 0.09 185);
  --st-backdrop-stop-3: oklch(0.68 0.13 165);
  --st-backdrop-stop-4: oklch(0.85 0.12 125);
}\`}</CodeBlock>
    </div>
  ),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Tokens and Usage',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop tokens</PageTitle>
      <Lead>
        The classes <code>st-backdrop</code>, <code>st-backdrop--deep</code> and{' '}
        <code>st-backdrop--vivid</code> and these nine custom properties are the whole public
        surface. How it is built is in{' '}
        <code>.claude/rules/css-api.md §Non-component blocks — st-backdrop</code>.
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
    </div>
  ),
}`,...L.parameters?.docs?.source}}}})))()}z();export{P as Deep,M as GrainAndSecondHue,j as Mesh,L as TokensAndUsage,I as Vivid,R as __namedExportsOrder,O as default};