import type { Meta, StoryObj } from '@storybook/react-vite'
import { Search } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { Button } from '../components/lv1/Button/Button'
import { Checkbox } from '../components/lv1/Checkbox/Checkbox'
import { Dialog } from '../components/lv1/Dialog/Dialog'
import { Field } from '../components/lv1/Field/Field'
import { Input } from '../components/lv1/Input/Input'
import { Radio, RadioGroup } from '../components/lv1/Radio/Radio'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/lv1/Select/Select'
import { Switch } from '../components/lv1/Switch/Switch'
import { Text } from '../components/lv1/Text/Text'
import { CodeBlock, DocsTable, Lead, Note, PageTitle, SectionTitle, SiteLink } from './docs-ui'

/*
 * Patterns/Accessibility — live samples for checking Schatten's a11y contract
 * (target: WCAG 2.1 AA), plus what only contributors need: the contrast
 * exceptions the CI gate suppresses and the automated-testing setup. How to use
 * the components accessibly is on the site (`guides/accessibility/`).
 *
 * Intentionally ships WITHOUT a `*.vrt.spec.ts` (and no __snapshots__). The
 * page is prose plus LIVE lv1 components whose own visuals are already
 * pixel-locked by their component VRT specs, by `Tokens/Color`, and by the
 * paired `@axe-core/playwright` a11y suite. A docs-side VRT would only
 * re-shoot already-pinned visuals, and `:focus-visible` cannot be captured
 * reliably in a gallery. This mirrors the sibling `Patterns/Form States`,
 * which also carries no VRT. Trade-off (recorded, not silent): this page is
 * therefore NOT in the CI `pnpm test:a11y` run — its own a11y is verified at
 * dev time through the Storybook addon-a11y panel (the same axe surface). See
 * `.claude/rules/vrt-spec-guideline.md` ("docs / token stories — VRT only when
 * there's a genuine visual contract").
 *
 * Why not even an a11y-only axe spec (no screenshots): docs pages are
 * deliberately kept out of the per-page CI a11y roster (vrt-spec-guideline
 * §"docs page tables and a11y") — their prose a11y is checked at dev time via
 * the addon-a11y panel, not gated per page. The lv1 a11y gate itself is now
 * blocking (#346) after the #344 / #345 backlog was cleared; this page renders
 * the foreground-subtle tertiary tier and solid state Callouts on purpose to
 * document the contract, so a green per-page axe run would still need those
 * intentional exceptions suppressed — not worth a bespoke spec here.
 */
const meta: Meta = {
  title: 'Patterns/Accessibility',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

const Page = ({ children }: { children: ReactNode }) => (
  <div className="max-w-3xl mx-auto px-8 py-12">{children}</div>
)

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-surface px-1 py-0.5 font-mono text-[0.85em] text-foreground">
    {children}
  </code>
)

const Demo = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="border border-border rounded-lg p-4 mb-4">
    <h3 className="text-xs font-semibold text-foreground-muted uppercase tracking-wide mb-3">
      {label}
    </h3>
    <div className="flex flex-wrap items-center gap-4">{children}</div>
  </div>
)

/** §1 — Entry page: the site link and the contributor contracts. */
export const Overview: Story = {
  name: 'Overview',
  render: () => (
    <Page>
      <PageTitle>Accessibility</PageTitle>
      <Lead>
        Schatten targets <strong>WCAG 2.1 AA</strong>. The pages in this section hold live samples
        to check that contract on, the contrast exceptions the CI gate suppresses, and the
        automated-testing setup.
      </Lead>
      <SiteLink path="guides/accessibility/">Accessibility</SiteLink>

      <SectionTitle>Contributor contracts</SectionTitle>
      <Note>
        The authoritative, implementer-facing sources of truth are{' '}
        <Code>.claude/rules/component-architecture.md §8</Code> (the a11y contract every lv1 must
        satisfy), <Code>.claude/rules/field-context-guideline.md</Code> (how form state and
        descriptions are wired), and <Code>.claude/rules/state-token-guideline.md</Code> (the
        contrast-audited state tokens).
      </Note>
    </Page>
  ),
}

/**
 * §2 — Focus visibility. The ring is a `box-shadow` authored per component in
 * `.st-{block}:focus-visible`, driven by `--color-ring` / `--color-ring-offset`.
 */
export const FocusVisibility: Story = {
  name: 'Focus visibility',
  render: () => (
    <Page>
      <PageTitle>Focus visibility</PageTitle>
      <Lead>
        Press <Code>Tab</Code> to move focus across the row below and watch the ring appear. Toggle
        the Storybook <strong>Theme</strong> toolbar between light and dark: the ring stays visible
        in both Modes.
      </Lead>
      <Demo label="Tab through these">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="link">Link</Button>
        <Input aria-label="Sample input" placeholder="Input" className="w-40" />
        <Checkbox label="Checkbox" />
        <Switch label="Switch" />
        <Select>
          <SelectTrigger aria-label="Select demo" className="w-40">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
      </Demo>
    </Page>
  ),
}

/** §3 — ARIA conventions. Live controls whose attributes are read in DevTools. */
export const AriaConventions: Story = {
  name: 'ARIA conventions',
  render: () => (
    <Page>
      <PageTitle>ARIA conventions</PageTitle>
      <Lead>
        Inspect the rendered DOM: the invalid input carries{' '}
        <Code>aria-invalid=&quot;true&quot;</Code> and an <Code>aria-describedby</Code> pointing at
        the error text; the icon-only button exposes its name via <Code>aria-label</Code>; the
        loading button sets <Code>aria-busy</Code>, and its spinner is read as &quot;Loading&quot;.
      </Lead>
      <Demo label="aria-invalid + aria-describedby (via Field)">
        <Field label="Email" error="Enter a valid email address." className="w-72">
          <Input type="email" defaultValue="not-an-email" />
        </Field>
      </Demo>
      <Demo label="aria-label (icon-only Button)">
        <Button icon={Search} aria-label="Search" />
        <Text color="muted" size="sm">
          getByRole(&apos;button&apos;, &#123; name: &apos;Search&apos; &#125;) resolves this.
        </Text>
      </Demo>
      <Demo label="aria-busy (loading Button)">
        <Button isLoading>Saving</Button>
      </Demo>
    </Page>
  ),
}

/**
 * §4 — Color contrast. The foreground tiers rendered live, and the exceptions
 * the CI a11y gate suppresses.
 */
export const Contrast: Story = {
  name: 'Contrast',
  parameters: {
    // The foreground-tier demo deliberately renders text-foreground-subtle —
    // the tertiary tier documented as large/incidental-text-only (#344 / #346
    // intentional exception). axe flags it here by design.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  render: () => (
    <Page>
      <PageTitle>Color contrast</PageTitle>
      <Lead>
        The swatch matrices that audit every state token, in both Modes, are in{' '}
        <Code>Tokens/Color</Code>. The measured ratios are on the site.
      </Lead>

      <SectionTitle>Foreground tiers on a surface</SectionTitle>
      <Note>
        <Code>text-foreground</Code> and <Code>text-foreground-muted</Code> clear 4.5 : 1 on the
        background and on a surface in both Modes. On <Code>surface-hover</Code> in dark mode, muted
        is 3.98 : 1. <Code>text-foreground-subtle</Code> clears 3 : 1 only: large or incidental
        text.
      </Note>
      <div className="rounded-lg border border-border bg-surface p-6 flex flex-col gap-1">
        <p className="text-foreground">
          <Code>text-foreground</Code> on <Code>bg-surface</Code> — primary body text, meets AA.
        </p>
        <p className="text-foreground-muted">
          <Code>text-foreground-muted</Code> on <Code>bg-surface</Code> — secondary text, meets AA.
        </p>
        <p className="text-foreground-subtle">
          <Code>text-foreground-subtle</Code> on <Code>bg-surface</Code> — tertiary, large /
          incidental only.
        </p>
      </div>

      <SectionTitle>Intentional AA exceptions</SectionTitle>
      <Note>
        Four patterns are exempt from the 4.5 : 1 body-text line — three design exceptions plus one
        portal-testing artifact. These are the <em>only</em> <Code>color-contrast</Code> findings
        the CI a11y gate (#346) suppresses — each via a documented, story-scoped{' '}
        <Code>disableRules([&apos;color-contrast&apos;])</Code> in the component&apos;s{' '}
        <Code>*.vrt.spec.ts</Code> (mirrored in the story&apos;s <Code>parameters.a11y</Code>). A
        blanket disable is never allowed; anything outside this table must clear AA. See{' '}
        <Code>.claude/rules/state-token-guideline.md</Code> for the token rationale.
      </Note>
      <DocsTable
        headers={['Exception', 'Where it appears', 'Why it is AA-exempt']}
        rows={[
          {
            key: 'solid',
            cells: [
              'Solid treatments',
              'Badge / Callout / Toast appearance="solid" with variant="success" or "info", in light mode',
              'White text on these two fills is 4.26 : 1 (success) and 4.44 : 1 (info). Darkening the fill would cost its vividness. Every other solid fill clears 4.5 : 1. Use appearance="subtle" where the text has to meet AA.',
            ],
          },
          {
            key: 'inverted',
            cells: [
              'Inverted-on-saturated',
              'Button variant="inverted"; Text color="inverted" / "inverted-muted" / "inverted-subtle"',
              'The inverted foreground tiers sit on saturated surfaces and are incidental / large-only by design — the inverted analogue of the foreground-subtle tier.',
            ],
          },
          {
            key: 'subtle',
            cells: [
              'foreground-subtle (tertiary)',
              'Text color="subtle"; faint helper / placeholder-like copy',
              'The third foreground tier clears the 3 : 1 large-text line but is intentionally below 4.5 : 1 at small sizes. Never use it for body copy.',
            ],
          },
          {
            key: 'overlay',
            cells: [
              'Dialog overlay compositing (test artifact)',
              'Dialog *.vrt.spec.ts a11y tests — every story',
              'The full-page portal spec has axe compositing the aria-hidden trigger sitting behind the semi-transparent modal overlay into a blended, non-readable pair. A portal-pattern testing artifact, not a real content-contrast issue — the dialog text itself clears AA.',
            ],
          },
        ]}
      />
    </Page>
  ),
}

function KeyboardDialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog
        isOpen={open}
        onOpenChange={setOpen}
        title="Keyboard navigation"
        description="Tab cycles focus within the dialog; Esc closes it."
        actionButton={{ label: 'Confirm', onClick: () => setOpen(false) }}
        cancelButton={{ label: 'Cancel' }}
      >
        <Text>Focus is trapped here while the dialog is open. Press Esc to close.</Text>
      </Dialog>
    </>
  )
}

/** §5 — Keyboard. Widgets to operate without a mouse. */
export const Keyboard: Story = {
  name: 'Keyboard interaction',
  render: () => (
    <Page>
      <PageTitle>Keyboard interaction</PageTitle>
      <Lead>
        Operate each widget below without a mouse: open the dialog and press <Code>Esc</Code>; arrow
        through the select and the radio group. Radix implements the key handling, so the contract
        on our side is <strong>not to break it</strong> (no swallowing <Code>onKeyDown</Code>, no
        stealing focus).
      </Lead>
      <Demo label="Dialog — Esc to close, Tab trap">
        <KeyboardDialogDemo />
      </Demo>
      <Demo label="Select — arrow keys + Enter">
        <Select>
          <SelectTrigger aria-label="Fruit" className="w-48">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
      </Demo>
      <Demo label="Radio group — arrow keys">
        <RadioGroup defaultValue="a" className="flex-row gap-4">
          <Radio value="a" label="Option A" />
          <Radio value="b" label="Option B" />
          <Radio value="c" label="Option C" />
        </RadioGroup>
      </Demo>
    </Page>
  ),
}

/**
 * §6 — Automated testing. axe in every VRT spec (#147) + the addon-a11y panel
 * (#148), pinned to the WCAG 2.1 A/AA tag set. The CI gate is blocking (#346).
 */
export const AutomatedTesting: Story = {
  name: 'Automated testing',
  render: () => (
    <Page>
      <PageTitle>Automated testing</PageTitle>
      <Lead>
        The a11y contract is enforced by two complementary axe surfaces — one in CI, one at dev time
        — pinned to the same rule set so &quot;green in the panel&quot; maps to &quot;green in
        CI&quot;.
      </Lead>

      <SectionTitle>axe in every VRT spec</SectionTitle>
      <Note>
        Each lv1 <Code>*.vrt.spec.ts</Code> pairs every screenshot with an{' '}
        <Code>@axe-core/playwright</Code> scan (as a separate test, so a visual failure never masks
        an a11y failure). Always pin the WCAG tag set, or axe also runs best-practice rules that
        flag the Storybook iframe itself on every story.
      </Note>
      <CodeBlock>{`const results = await new AxeBuilder({ page })
  .include('#storybook-root')
  .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
  .analyze()

expect(results.violations).toEqual([])`}</CodeBlock>

      <SectionTitle>The addon-a11y panel</SectionTitle>
      <Note>
        Storybook&apos;s <Code>addon-a11y</Code> runs the same axe surface against the rendered
        story in the <strong>Accessibility</strong> panel — the dev-time companion to the CI
        assertion. Because it scans after the theme decorator applies <Code>.dark</Code> /{' '}
        <Code>data-theme</Code>, toggling the Theme toolbar surfaces dark-mode and seasonal contrast
        issues for free.
      </Note>

      <SectionTitle>Run it</SectionTitle>
      <CodeBlock>{`pnpm test:a11y    # a11y scans only, in the local browser
pnpm test:vrt     # screenshots only, in the Playwright Docker image`}</CodeBlock>

      <SectionTitle>Status: blocking gate</SectionTitle>
      <Note>
        The CI a11y job <strong>blocks</strong> (#346) — it propagates the Playwright exit code, so
        a new WCAG 2.1 A/AA violation fails the PR (the full violation list is still tee&apos;d into
        the job summary). The only <Code>color-contrast</Code> findings that remain are the
        intentional exceptions inventoried on the <strong>Contrast</strong> page of this section,
        each suppressed with a documented, story-scoped{' '}
        <Code>disableRules([&apos;color-contrast&apos;])</Code>. One other rule id carries a
        documented exception: <Code>aria-hidden-focus</Code> on open Radix poppers (Select /
        DropdownMenu / Popover) — while open, Radix hides the page behind the popper via{' '}
        <Code>aria-hidden</Code> but leaves the trigger focusable, a known Radix behavior not
        fixable from Schatten; the disable is scoped to the open-state a11y tests only. These two
        rule ids are the <em>entire</em> allowed set (see{' '}
        <Code>.claude/rules/vrt-spec-guideline.md</Code> §a11y assertions). The addon panel runs in
        manual mode (<Code>globals.a11y.manual</Code>) so its automatic preview run does not race
        the Playwright suite; addon-a11y stays the on-demand dev companion — click{' '}
        <strong>Run accessibility scan</strong> in the Accessibility panel to scan the current
        story.
      </Note>
    </Page>
  ),
}
