import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inbox } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { Button } from '../components/lv1/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/lv1/Card'
import { Field } from '../components/lv1/Field'
import { Input } from '../components/lv1/Input'
import { EmptyState } from '../components/lv2/EmptyState'
import '../styles/backdrop.css'
import { BACKDROP_TOKENS } from './Backdrop.tokens'
import { CodeBlock, DocsTable, Lead, Note, PageTitle, SectionTitle } from './docs-ui'

const meta: Meta = {
  title: 'Tokens/Backdrop',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

const RegionText = () => (
  <div className="max-w-md">
    <h2 className="text-2xl font-semibold text-foreground m-0">A quiet place to begin</h2>
    <p className="mt-3 mb-0 text-base text-foreground">Body text sits directly on the backdrop.</p>
    <p className="mt-2 mb-0 text-sm text-foreground-muted">
      Muted text carries the supporting detail.
    </p>
  </div>
)

type Vars = CSSProperties & Record<`--st-backdrop-${string}`, string>

const Region = ({
  label,
  style,
  className = 'p-8 min-h-60',
  children = <RegionText />,
}: {
  label: string
  style?: Vars
  className?: string
  children?: ReactNode
}) => (
  <figure className="m-0">
    <div className={`st-backdrop rounded-2xl ${className}`} style={style}>
      {children}
    </div>
    <figcaption className="mt-2 text-xs font-mono text-foreground-muted">{label}</figcaption>
  </figure>
)

export const Mesh: Story = {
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
}

export const GrainAndSecondHue: Story = {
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
}

const DeepRegion = ({ label, style }: { label: string; style?: Vars }) => (
  <figure className="m-0">
    <div className="st-backdrop st-backdrop--deep rounded-2xl p-8 min-h-60" style={style}>
      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle>A quiet place to begin</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="m-0 text-base text-foreground">Text sits on a Card, not on the backdrop.</p>
          <p className="mt-2 mb-0 text-sm text-foreground-muted">
            Muted text carries the supporting detail.
          </p>
        </CardContent>
      </Card>
    </div>
    <figcaption className="mt-2 text-xs font-mono text-foreground-muted">{label}</figcaption>
  </figure>
)

export const Deep: Story = {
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
}

const VIVID_SCENES = [
  { theme: undefined, name: 'White ash' },
  { theme: 'season--spring-early', name: 'Purple clouds' },
  { theme: 'season--spring-late', name: 'Mountain rim' },
  { theme: 'season--summer-early', name: 'Fireflies' },
  { theme: 'season--summer-peak', name: 'Moonlit night' },
  { theme: 'season--autumn-early', name: 'Wild geese' },
  { theme: 'season--autumn-late', name: 'Setting sun' },
  { theme: 'season--winter-early', name: 'Frost' },
  { theme: 'season--winter-deep', name: 'Snow light' },
] as const

export const Vivid: Story = {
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
      <CodeBlock>{`.hero {
  --st-backdrop-stop-1: oklch(0.17 0.04 190);
  --st-backdrop-stop-2: oklch(0.42 0.09 185);
  --st-backdrop-stop-3: oklch(0.68 0.13 165);
  --st-backdrop-stop-4: oklch(0.85 0.12 125);
}`}</CodeBlock>
    </div>
  ),
}

export const TokensAndUsage: Story = {
  name: 'Tokens and Usage',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop tokens</PageTitle>
      <Lead>
        The class <code>st-backdrop</code>, its modifiers <code>st-backdrop--deep</code> and{' '}
        <code>st-backdrop--vivid</code>, and nine custom properties are the whole public surface. It
        ships in <code>schatten.css</code> only; there is no <code>css/backdrop</code> subpath.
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
      <CodeBlock>{`<section class="st-backdrop" style="padding: 4rem 2rem">
  <h1>Welcome</h1>
  <p>Content paints above the mesh and the grain.</p>
</section>

<section class="st-backdrop"
  style="--st-backdrop-accent: var(--color-vermillion)">
  <h2>One vermillion hue</h2>
</section>`}</CodeBlock>
      <Note>CSS. Or set the properties in a rule of your own:</Note>
      <CodeBlock>{`.hero {
  --st-backdrop-accent: var(--color-vermillion);
  --st-backdrop-accent-2: var(--color-indigo);
  --st-backdrop-grain: 0.05;
}`}</CodeBlock>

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
        <code>--color-surface</code>. No text contrast is guaranteed on{' '}
        <code>st-backdrop--deep</code>: put text on an opaque panel there. The default focus ring
        keeps 3:1 on it, but the focus ring of an invalid field does not, so put forms on a panel
        too.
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
          are mixes of the accent into the base (about 10%, or 40% with{' '}
          <code>st-backdrop--deep</code>).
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
}
