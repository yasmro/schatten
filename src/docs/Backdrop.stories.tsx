import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inbox } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { Backdrop } from '../backdrop'
import { Button } from '../components/lv1/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/lv1/Card'
import { Field } from '../components/lv1/Field'
import { Input } from '../components/lv1/Input'
import { EmptyState } from '../components/lv2/EmptyState'
import '../styles/backdrop.css'
import { BACKDROP_TOKENS } from './Backdrop.tokens'
import { CodeBlock, DocsTable, Lead, Note, PageTitle, SectionTitle, SiteLink } from './docs-ui'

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
    <div className={`st-backdrop ${className}`} style={style}>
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
        <code>.st-backdrop</code> is a decorative background for large regions, made with CSS only.
        It is opt-in; no component uses it. It is not the dimming layer behind a Dialog. The React
        component <code>{'<Backdrop>'}</code> adds motion on top of it.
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
    <div className="st-backdrop st-backdrop--deep p-8 min-h-60" style={style}>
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

/** Keeps the scene without a Special on the default colors, whatever season the page is in. */
const NO_SEASON = {
  '--schatten-backdrop-season-1': 'initial',
  '--schatten-backdrop-season-2': 'initial',
  '--schatten-backdrop-season-3': 'initial',
  '--schatten-backdrop-season-4': 'initial',
} as CSSProperties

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
          <figure
            key={scene.name}
            className="m-0"
            data-theme={scene.theme}
            style={scene.theme ? undefined : NO_SEASON}
          >
            <div className="st-backdrop st-backdrop--vivid aspect-[3/4]" />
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

export const Soft: Story = {
  name: 'Soft',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Soft backdrop</PageTitle>
      <Lead>
        <code>st-backdrop--soft</code> takes the season's four colors, faint, into the lower part of
        the region. The top 40% stays the base color, so <code>--color-foreground</code> and{' '}
        <code>--color-foreground-muted</code> text there keeps AA contrast.
      </Lead>
      <div className="mt-8 grid grid-cols-3 gap-4">
        {VIVID_SCENES.map((scene) => (
          <figure
            key={scene.name}
            className="m-0"
            data-theme={scene.theme}
            style={scene.theme ? undefined : NO_SEASON}
          >
            <div className="st-backdrop st-backdrop--soft aspect-[3/4] p-4">
              <p className="m-0 text-sm font-semibold text-foreground">{scene.name}</p>
              <p className="m-0 text-xs text-foreground-muted">Muted text</p>
            </div>
            <figcaption className="mt-2 text-xs text-foreground-muted">
              <code>{scene.theme ?? 'no Special'}</code>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  ),
}

const MotionScenes = ({ variant }: { variant: 'soft' | 'vivid' }) => (
  <div className="mt-8 grid grid-cols-3 gap-4">
    {VIVID_SCENES.map((scene) => (
      <figure
        key={scene.name}
        className="m-0"
        data-theme={scene.theme}
        style={scene.theme ? undefined : NO_SEASON}
      >
        <Backdrop variant={variant} defaultPaused className="aspect-[4/3] p-4">
          {variant === 'soft' && (
            <>
              <p className="m-0 text-sm font-semibold text-foreground">{scene.name}</p>
              <p className="m-0 text-xs text-foreground-muted">Muted text</p>
            </>
          )}
        </Backdrop>
        <figcaption className="mt-2 text-xs text-foreground-muted">
          <code>{scene.theme ?? 'no Special'}</code>
        </figcaption>
      </figure>
    ))}
  </div>
)

export const MotionSoft: Story = {
  name: 'Motion Soft',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Moving soft backdrop</PageTitle>
      <Lead>
        <code>{"<Backdrop variant='soft'>"}</code> draws folds that move over{' '}
        <code>st-backdrop--soft</code>. These are paused, to show one frame. Put text in the top
        40%.
      </Lead>
      <MotionScenes variant="soft" />
    </div>
  ),
}

export const MotionVivid: Story = {
  name: 'Motion Vivid',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Moving vivid backdrop</PageTitle>
      <Lead>
        <code>{"<Backdrop variant='vivid'>"}</code> moves the four colors of a vivid region. No text
        contrast is guaranteed; put text on a Card.
      </Lead>
      <MotionScenes variant="vivid" />
    </div>
  ),
}

const MOTION_PROPS = [
  ['variant', "'soft'", "How the season's four colors are laid out: 'soft' or 'vivid'."],
  ['duration', '20', 'Seconds for one loop. Values under 6 are treated as 6.'],
  [
    'paused',
    '—',
    'Stops the motion (controlled). Update it in onPausedChange, or the button does nothing.',
  ],
  ['defaultPaused', 'false', 'Whether the motion starts stopped (uncontrolled).'],
  ['onPausedChange', '—', 'Called with the next value when the button is pressed.'],
  [
    'showPauseButton',
    'true',
    'Shows the button that stops and starts the motion. With false, provide a way to stop it yourself.',
  ],
  [
    'labels',
    "'Pause background animation' / 'Play background animation'",
    'Accessible names of the button: { pause, play }.',
  ],
] as const

export const MotionPlaying: Story = {
  name: 'Motion Playing',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Moving backdrop</PageTitle>
      <Lead>
        The motion starts by itself, with a button to stop it. With reduced motion it shows one
        still frame and no button.
      </Lead>
      <div className="grid gap-6">
        <Backdrop className="p-8 min-h-80">
          <RegionText />
        </Backdrop>
        <Backdrop variant="vivid" duration={32} className="p-8 min-h-80">
          <Card className="max-w-sm">
            <CardContent>
              <p className="m-0 text-base text-foreground">Text sits on a Card.</p>
            </CardContent>
          </Card>
        </Backdrop>
      </div>
      <SectionTitle>Props</SectionTitle>
      <DocsTable
        caption="Props of the Backdrop component, besides those of a div"
        headers={['Prop', 'Default', 'Meaning']}
        rows={MOTION_PROPS.map(([name, value, meaning]) => ({
          key: name,
          cells: [<code key="n">{name}</code>, <code key="d">{value}</code>, meaning],
        }))}
      />
      <SectionTitle>Code</SectionTitle>
      <CodeBlock>{`import { Backdrop } from '@yasmro/schatten/backdrop'
import '@yasmro/schatten/schatten.css'

<Backdrop className="hero">
  <h1>Write it down, calmly</h1>
</Backdrop>

<Backdrop variant="vivid" duration={32}>
  <Card>…</Card>
</Backdrop>`}</CodeBlock>
    </div>
  ),
}

export const TokensAndUsage: Story = {
  name: 'Tokens and Usage',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop tokens</PageTitle>
      <Lead>
        The classes <code>st-backdrop</code>, <code>st-backdrop--deep</code>,{' '}
        <code>st-backdrop--vivid</code> and <code>st-backdrop--soft</code> and these nine custom
        properties are the whole public surface. How it is built is in{' '}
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
}
