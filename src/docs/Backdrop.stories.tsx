import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties } from 'react'
import '../styles/backdrop.css'
import { CodeBlock, DocsTable, Lead, Note, PageTitle, SectionTitle } from './docs-ui'

const meta: Meta = {
  title: 'Tokens/Backdrop',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

/**
 * The public `--st-backdrop-*` custom properties, sourced from
 * `src/styles/backdrop.css` (the defaults are `var()` fallbacks there, not
 * `:root` declarations — `Backdrop.drift.test.ts` pins this table to them).
 *
 * `default` is the literal fallback; `follows` names the token it resolves to
 * when the fallback is itself a token, so the table reads as
 * "what does this follow, and where".
 */
export const BACKDROP_TOKENS = [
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
] as const

const RegionText = () => (
  <div className="max-w-md">
    <h2 className="text-2xl font-semibold text-foreground m-0">A quiet place to begin</h2>
    <p className="mt-3 mb-0 text-base text-foreground">
      Primary text keeps AA contrast on the lightest and the darkest point of the region.
    </p>
    <p className="mt-2 mb-0 text-sm text-foreground-muted">
      Muted text does too, in light and dark, with every seasonal theme.
    </p>
  </div>
)

type Vars = CSSProperties & Record<`--st-backdrop-${string}`, string>

const Region = ({ label, style }: { label: string; style?: Vars }) => (
  <figure className="m-0">
    <div className="st-backdrop rounded-2xl p-8 min-h-60" style={style}>
      <RegionText />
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
}

export const GrainAndSecondHue: Story = {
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
}

export const TokensAndUsage: Story = {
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
      <CodeBlock>{`<section class="st-backdrop" style="padding: 4rem 2rem">
  <h1>Welcome</h1>
  <p>Content paints above the mesh and the grain.</p>
</section>

/* second hue and a stronger grain */
.hero {
  --st-backdrop-accent-2: oklch(0.64 0.1 250);
  --st-backdrop-grain: 0.1;
}`}</CodeBlock>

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
}
