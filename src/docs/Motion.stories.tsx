import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { Lead, Note, PageTitle, SectionTitle, SiteLink } from './docs-ui'

const meta: Meta = {
  title: 'Tokens/Motion',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

/**
 * The shared enter/exit duration scale, sourced verbatim from
 * `src/core/tokens/animation.css`. Three perceptually-distinct steps
 * (fast 100ms / base 150ms / slow 200ms) registered in the public-token
 * registrar (`src/styles/public-tokens.css`) and listed in the public manifest.
 *
 * `motion` is the semantic alias (`--motion-*`) layered over each step; `use`
 * is the intent the step is reached for. The literal `value` is pinned against
 * `animation.css` by `Motion.drift.test.ts` (the tiles below resolve `var()`,
 * but the printed table is a hand-copy with no other source of truth).
 */
const DURATION_SCALE = [
  { token: 'fast', value: '100ms', motion: 'quick', use: 'Popover-tier exit' },
  { token: 'base', value: '150ms', motion: 'base', use: 'Popover-tier enter, overlay-tier exit' },
  { token: 'slow', value: '200ms', motion: 'expressive', use: 'Overlay-tier enter, feedback' },
] as const

/**
 * The easing curves, sourced verbatim from `src/core/tokens/animation.css`.
 * `value` is pinned against the CSS by `Motion.drift.test.ts`.
 */
const EASING_SCALE = [
  {
    token: 'smooth-out',
    value: 'cubic-bezier(0.22, 1, 0.36, 1)',
    use: 'Enter — reaches a readable state early',
  },
  { token: 'in', value: 'ease-in', use: 'Exit — leaves without lingering' },
] as const

/**
 * The semantic (用途別) motion tokens, sourced verbatim from
 * `src/core/tokens/animation.css`. Each is an alias over a `--st-duration-*`
 * or `--st-ease-*` step; the alias mapping is pinned by `resolution.test.ts`,
 * and `motion-token-usage.test.ts` keeps component CSS on this layer.
 *
 * `quick` / `base` / `expressive` predate the tiers (#145). `base` and
 * `expressive` sit define-only — an accepted, visualized state (see
 * css-api.md "Define-only single-value semantic tokens are allowed").
 */
const SEMANTIC_MOTION = [
  {
    name: 'overlay-enter',
    alias: 'st-duration-slow',
    status: 'applied',
    usedBy: 'Dialog (overlay + content) — the modal tier',
  },
  { name: 'overlay-exit', alias: 'st-duration-base', status: 'applied', usedBy: 'Dialog' },
  {
    name: 'popover-enter',
    alias: 'st-duration-base',
    status: 'applied',
    usedBy: 'Popover, Select, Combobox, Tooltip, DropdownMenu, Accordion — every non-modal surface',
  },
  {
    name: 'popover-exit',
    alias: 'st-duration-fast',
    status: 'applied',
    usedBy: 'Popover, Select, Combobox, Tooltip, DropdownMenu, Accordion',
  },
  {
    name: 'ease-enter',
    alias: 'st-ease-smooth-out',
    status: 'applied',
    usedBy: 'Dialog, Popover, Select, Combobox, Accordion enter',
  },
  {
    name: 'ease-exit',
    alias: 'st-ease-in',
    status: 'applied',
    usedBy: 'Dialog, Popover, Select, Combobox, Accordion exit',
  },
  {
    name: 'feedback',
    alias: 'st-duration-slow',
    status: 'applied',
    usedBy:
      'Hover / color / state changes in most components, the Switch thumb, the Tabs indicator',
  },
  { name: 'quick', alias: 'st-duration-fast', status: 'applied', usedBy: 'Table row hover' },
  { name: 'base', alias: 'st-duration-base', status: 'defined-only', usedBy: '—' },
  { name: 'expressive', alias: 'st-duration-slow', status: 'defined-only', usedBy: '—' },
] as const

const StatusBadge = ({ status }: { status: 'applied' | 'defined-only' }) =>
  status === 'applied' ? (
    <span className="rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success-emphasis">
      applied
    </span>
  ) : (
    <span className="rounded-full bg-warning-subtle px-2 py-0.5 text-xs font-medium text-warning-emphasis">
      defined only
    </span>
  )

/**
 * Interactive timing demo. A single toggle drives all three knobs at once, so
 * the faster step settles visibly before the slower one — the difference a
 * still screenshot can't convey (which is why this page ships no VRT spec).
 *
 * Honours `prefers-reduced-motion` itself: under `reduce` the transition is
 * dropped and a notice is shown, practising design principle #1 below.
 */
const DurationDemo = () => {
  const [on, setOn] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return (
    <div className="rounded-xl border border-border p-6">
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {on ? 'Reset knobs' : 'Run transition'}
      </button>

      {reduced && (
        <Note>
          <code>prefers-reduced-motion: reduce</code> is active — the demo runs without a
          transition, so motion is never forced on you.
        </Note>
      )}

      <div className="mt-5 flex flex-col gap-4">
        {DURATION_SCALE.map((d) => (
          <div key={d.token} className="flex items-center gap-4">
            <span className="w-40 shrink-0 text-xs font-mono text-foreground">
              --st-duration-{d.token}
            </span>
            <div className="relative h-8 flex-1 overflow-hidden rounded-lg border border-border bg-surface">
              <div
                aria-hidden="true"
                className="absolute top-1 h-6 w-6 rounded bg-theme-500"
                style={{
                  left: on ? 'calc(100% - 1.75rem)' : '0.25rem',
                  transition: reduced ? 'none' : `left var(--st-duration-${d.token}) ease`,
                }}
              />
            </div>
            <span className="w-16 shrink-0 text-right text-xs font-mono text-foreground-muted tabular-nums">
              {d.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export const DurationScale: Story = {
  name: 'Duration Scale',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Motion</PageTitle>
      <Lead>
        The duration scale and the easing curves, defined in{' '}
        <code>src/core/tokens/animation.css</code>. Component CSS references the semantic{' '}
        <code>--motion-*</code> names only, and never repeats a literal time outside a{' '}
        <code>var()</code> fallback; the rules are in <code>.claude/rules/css-api.md §Motion</code>.
      </Lead>
      <SiteLink path="foundations/motion/">Motion</SiteLink>

      <SectionTitle>Duration scale</SectionTitle>
      <Note>
        Press <strong>Run transition</strong> to compare the steps: the faster knob settles first.
      </Note>

      <DurationDemo />

      <div className="mt-6 border border-border rounded-xl px-5">
        {DURATION_SCALE.map((d) => (
          <div
            key={d.token}
            className="flex items-center gap-4 py-3 border-b border-border last:border-b-0"
          >
            <p className="w-44 shrink-0 text-sm font-medium text-foreground font-mono">
              --st-duration-{d.token}
            </p>
            <code className="w-16 shrink-0 text-xs text-foreground-muted tabular-nums">
              {d.value}
            </code>
            <code className="w-32 shrink-0 text-xs text-foreground-muted">
              → --motion-{d.motion}
            </code>
            <p className="flex-1 text-sm text-foreground-muted">{d.use}</p>
          </div>
        ))}
      </div>

      <SectionTitle>Easing</SectionTitle>
      <Note>
        The <code>--st-</code> prefix keeps these apart from Tailwind v4, which owns{' '}
        <code>--ease-out</code> / <code>--ease-in</code> with different curves.
      </Note>
      <div className="mt-6 border border-border rounded-xl px-5">
        {EASING_SCALE.map((e) => (
          <div
            key={e.token}
            className="flex items-center gap-4 py-3 border-b border-border last:border-b-0"
          >
            <p className="w-44 shrink-0 text-sm font-medium text-foreground font-mono">
              --st-ease-{e.token}
            </p>
            <code className="w-56 shrink-0 text-xs text-foreground-muted">{e.value}</code>
            <p className="flex-1 text-sm text-foreground-muted">{e.use}</p>
          </div>
        ))}
      </div>
    </div>
  ),
}

export const SemanticTokens: Story = {
  name: 'Semantic Tokens',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Semantic tokens</PageTitle>
      <Lead>
        Each name is an alias over a step of the scale, listed with the components that use it.
      </Lead>

      <div className="border border-border rounded-xl px-5">
        {SEMANTIC_MOTION.map((m) => (
          <div
            key={m.name}
            className="flex items-center gap-4 py-4 border-b border-border last:border-b-0"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground font-mono">--motion-{m.name}</p>
              <p className="text-xs text-foreground-muted font-mono">= --{m.alias}</p>
              <p className="text-xs text-foreground-muted mt-1">{m.usedBy}</p>
            </div>
            <div className="w-28 shrink-0">
              <StatusBadge status={m.status} />
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Define-only is intentional</SectionTitle>
      <Note>
        <code>--motion-base</code> and <code>--motion-expressive</code> are{' '}
        <strong>defined but not applied</strong>: they predate the enter/exit tiers, and their old
        consumers moved to the tier tokens. They keep their names, because renaming a public
        variable is a major change. <code>--radius-control</code> in <strong>Tokens/Radius</strong>{' '}
        is define-only too (see css-api.md).
      </Note>
    </div>
  ),
}
