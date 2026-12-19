# VRT Spec Guideline

## Overview

Visual Regression Testing (VRT) specs use Playwright to capture screenshots of Storybook stories and compare them against baseline snapshots.

## File Structure

VRT spec files should be placed alongside the component:
```
src/components/lv1/ComponentName/
├── ComponentName.tsx
├── ComponentName.stories.tsx
├── ComponentName.test.tsx
├── ComponentName.vrt.spec.ts    # VRT spec
└── __snapshots__/               # Auto-generated snapshots
    ├── story-name-light.png
    └── story-name-dark.png
```

### Shared markup fixtures — `__fixtures__/`

When the **same** vanilla HTML or React markup needs to be rendered by
both a Storybook story *and* a Playwright `page.setContent()` spec
(integration-level VRT — see
[`src/docs/CSSApiDist.vrt.spec.ts`](../../src/docs/CSSApiDist.vrt.spec.ts),
#277), keep the markup in a `__fixtures__/` directory next to the
spec, NOT inlined in both places:

```
src/docs/
├── CSSApiParity.stories.tsx        Storybook story (imports React fixture)
├── CSSApi.vrt.spec.ts              Storybook-mode VRT
├── CSSApiDist.vrt.spec.ts          Storybook-free dist VRT
└── __fixtures__/
    ├── cssApiSamples.html.ts       String payloads only (SSOT)
    └── cssApiSamples.tsx           React components + re-exports the strings
```

**Why split into `.html.ts` (strings) and `.tsx` (React)**: Playwright
compiles spec files through Babel, which mis-parses `Component.css`
side-effect imports (which lv1 React components carry) as TypeScript
decorators. Importing the `.tsx` from a Playwright spec breaks; the
`.html.ts` companion strips React imports out so it imports cleanly.
Stories that need both string and React versions import from the
`.tsx`, which re-exports the strings.

**Why a fixture instead of inlined markup**: drift between the story
copy and the spec copy can only be caught by reviewer grep
otherwise. With the fixture, a markup typo can only appear on both
verification paths or neither — the SSOT makes drift structurally
impossible.

## Template

```typescript
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-componentname'

const stories = ['story-one', 'story-two'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`ComponentName / ${story} / ${theme}`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')

      const root = page.locator('#storybook-root')
      await root.waitFor({ state: 'visible', timeout: 10_000 })
      await page.waitForFunction(
        () => {
          const el = document.querySelector('#storybook-root')
          return el && el.children.length > 0
        },
        { timeout: 10_000 },
      )

      await expect(root).toHaveScreenshot(`${story}-${theme}.png`)
    })
  }
}
```

## Story ID Mapping

Storybook converts story export names to kebab-case:
- `AllVariants` → `all-variants`
- `WithIcons` → `with-icons`
- `ErrorState` → `error-state`

The story ID prefix follows the Storybook title:
- `title: 'Components/lv1/Button'` → `components-lv1-button`

## Test titles — the Tests tab reads them

The Storybook **Tests** tab ([storybook-guideline](storybook-guideline.md#tests-tab--the-test-catalog))
sorts Playwright tests by their **title**, not by what they do:

| Title shape | Counted as |
|---|---|
| `<Prefix> / <story> / <light\|dark>` | a screenshot of `<story>` in that theme |
| `<Prefix> / <story> / <light\|dark> / a11y` | an axe scan of `<story>` in that theme |
| anything else | a browser interaction test |

The template above already produces the first two shapes. Two rules follow:

- Keep `<story>` equal to the story id suffix the spec loads, so the tab can
  match the screenshot to the story being viewed.
- **Do not end an interaction test's title with `/ light` or `/ dark`.** It
  would be counted as a screenshot. Name the behaviour instead
  (`Toast / close button dismisses on real click`).

After adding, renaming, or removing a test, run `pnpm update:test-catalog` and
commit the result — CI's `check:test-catalog` fails otherwise.

## Required Wait Logic

Always include these waits for CI reliability:

```typescript
// 1. Wait for network to settle
await page.waitForLoadState('networkidle')

// 2. Wait for root element to be visible
const root = page.locator('#storybook-root')
await root.waitFor({ state: 'visible', timeout: 10_000 })

// 3. Wait for content to render
await page.waitForFunction(
  () => {
    const el = document.querySelector('#storybook-root')
    return el && el.children.length > 0
  },
  { timeout: 10_000 },
)
```

## Handling Animations

For components with animations (e.g., Spinner), pause animations before screenshot:

```typescript
await page.addStyleTag({
  content: `
    *, *::before, *::after {
      animation-play-state: paused !important;
      animation-delay: -0.0001s !important;
    }
  `,
})
```

## a11y assertions (axe) — paired with every VRT test

Since v0.11.0 each lv1 `*.vrt.spec.ts` ships an `@axe-core/playwright`
a11y assertion **alongside** the screenshot test — one paired `… / a11y`
`test()` per story × theme. Visual regression and a11y regression are
verified from the same spec, but as **separate tests** so a screenshot
failure never masks an a11y failure (and vice versa). The a11y test
re-`goto`s independently rather than sharing the screenshot test's page.

```typescript
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// … the VRT test for `${story} / ${theme}` …

test(`Button / ${story} / ${theme} / a11y`, async ({ page }) => {
  await page.goto(storyUrl(story, theme))
  await page.waitForLoadState('networkidle')

  const root = page.locator('#storybook-root')
  await root.waitFor({ state: 'visible', timeout: 10_000 })

  const results = await new AxeBuilder({ page })
    .include('#storybook-root')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()

  expect(results.violations).toEqual([])
})
```

### Rules

- **Always pin `.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])`.**
  Without it axe also runs *best-practice* rules (`region`,
  `landmark-one-main`, `page-has-heading-one`) that flag the Storybook
  iframe itself (no landmarks, no `<h1>`) — every story would fail on
  noise. The tag list pins the contract to the WCAG 2.1 A/AA surface the
  a11y contract ([component-architecture §8](component-architecture.md#8-accessibility-contract))
  actually promises.
- **Standard components scope to `.include('#storybook-root')`.** The
  visible surface lives in the root; scoping avoids the iframe chrome.
- **Portal components analyze the whole page** (drop `.include(...)`).
  `Dialog` / `Tooltip` / `Toast` / `Select`-open render their content
  into `document.body`, outside `#storybook-root` — the same reason their
  screenshots use `fullPage: true`. Wait for the portal to mount
  (`waitForSelector('[role="dialog"]')` etc.) before `analyze()`, exactly
  as the screenshot test does. The a11y test does **not** need animations
  paused (axe inspects the DOM/CSS, not a still frame).

### Running

```bash
pnpm test:a11y    # playwright test --grep a11y                        → a11y only
pnpm test:vrt     # vrt-docker.mjs → playwright test --grep-invert a11y → screenshots only
```

The two scripts are mutually exclusive by `--grep` / `--grep-invert a11y`,
so a local `pnpm test:vrt` never drags in the a11y suite (and vice versa).
CI runs them separately, each split with Playwright's `--shard` (#725): the
`vrt-shard` jobs (vrt.yml, `ubuntu-24.04-arm`) run `pnpm test:vrt` with the
browser in the Playwright Docker image, and the `a11y-shard` jobs (ci.yml,
ubuntu) run `pnpm test:a11y` with a natively installed Chromium. The required
checks `vrt` and `a11y` are jobs that only report their shards' result. axe's
contrast / role checks derive from CSS, not from font / sub-pixel rendering,
so the a11y shards need neither Docker nor the pinned image.

> **Phase 2 (blocking, #346).** The Phase 1 backlog is cleared — the
> systemic color-contrast violations on state tokens (#344, fixed by the
> `--color-{state}-emphasis` retune in Phase B) and the bare-control
> story label/button-name violations (#345) are resolved — so the gate
> now **blocks**: the `a11y` job propagates the Playwright exit code and
> a new violation fails the PR. The step still tees the full axe output
> into `$GITHUB_STEP_SUMMARY` so a failure's violation list is readable
> straight from the PR checks. The only `color-contrast` findings that
> remain are **intentional design exceptions** — solid treatments (white
> foreground on a saturated/neutral-solid fill, the AA trilemma),
> inverted-on-saturated foreground, and the `foreground-subtle` tertiary
> tier (large/incidental-only) — plus one **portal-pattern artifact**: a
> full-page portal spec (Dialog today) also has axe compositing the
> `aria-hidden` trigger sitting *behind* the semi-transparent modal
> overlay into a blended, non-readable pair — not a real content-contrast
> issue. Each is suppressed with a **story-scoped**
> `disableRules(['color-contrast'])` carrying a one-line rationale + the
> `#344` / `#346` refs, mirrored in the story's `parameters.a11y` for the
> addon panel (the [Per-story rule disable](storybook-guideline.md) rule).
>
> One more rule id carries a documented exception: **`aria-hidden-focus`**
> on open-popper components (`Select` / `DropdownMenu` / `Popover`). While
> the popper is open, Radix (`hideOthers`) sets `aria-hidden` on
> `#storybook-root` but leaves the trigger focusable; focus is trapped in
> the portaled content, so no real keyboard escape exists — a known Radix
> behavior, not fixable from Schatten. The disable is scoped to the
> open-state (`portalStories`) a11y tests only, carries the rationale
> comment, and is mirrored story-scoped in `parameters.a11y` (inventoried
> in #163).
>
> The allowed exception rule ids are **exactly these two** —
> `color-contrast` and `aria-hidden-focus`. A blanket or whole-file
> disable, or a disable of any other rule id, is **not** acceptable —
> if you reach for one, you are masking a real regression. New components
> must land with zero new violations.

## Components rendered into a Portal

Components like `Tooltip`, `Dialog`, and `Toast` use Radix Portals — their
content renders into `document.body`, **outside** `#storybook-root`. A normal
`expect(root).toHaveScreenshot()` would miss the portaled content entirely.

There are three strategies, in order of preference:

1. **Pin open state + screenshot the full page** (recommended for `Tooltip`,
   `Dialog`, `Toast`). Add a story that forces the open state (`open` /
   `defaultOpen` / fired-on-mount), then:
   ```typescript
   await expect(page).toHaveScreenshot(`${story}-${theme}.png`, { fullPage: true })
   ```
   Hover/focus-driven components (e.g. Tooltip) need a dedicated story with
   `<Tooltip open>` — there is no reliable way to simulate hover in a way that
   matches both Playwright's screenshot timing and the browser's animation
   cycle. Using controlled `open` is preferred over `defaultOpen` because it
   is unaffected by stray pointer events during page load.

2. **Pass `container={'#storybook-root'}` to the Portal** (only if the
   component exposes a `container` prop AND the portal's positioning logic
   works inside an arbitrary scroll/overflow container). Schatten's Tooltip
   exposes `container`, but most positioning math assumes `body` as the
   reference — verify visually before going this route.

3. **Click a trigger inside the story to open the portal** (used by Dialog
   today). Less ideal because it splits "the story" across Storybook and the
   spec file, but unavoidable when an open-by-default state breaks the docs
   page (e.g. ten dialogs stacking).

In all three cases, **pause animations** with the `addStyleTag` snippet from
the "Handling Animations" section before taking the screenshot — Tooltip,
Dialog, and Toast all animate on enter/exit.

## Story Selection

Only include stories that represent distinct visual states:
- Include: `AllVariants`, `Sizes`, `States`, `Disabled`, `ErrorState`
- Exclude: `Playground` (interactive, not for VRT)

### docs / token stories — VRT only when there's a genuine visual contract

The "add a story → add it to the VRT roster" rule below is mandatory for
**lv1 / lv2 component** stories. **`src/docs/` stories are different** — they
document the system rather than ship a component, and the lv1 companion-
coverage gates (`check-lv1-companions`, `audit:coverage`) are scoped to
`src/components/lv1/`, so a docs story can ship with **no** `*.vrt.spec.ts`
at all. `Welcome.stories.tsx` and `FormStates.stories.tsx` already do.

Pair a docs story with VRT **only when the page itself carries a visual
contract a screenshot is the right tool to pin** — i.e. the rendering *is*
the thing under test:

- **Add VRT** — `Tokens/Color` (palette swatches), `Tokens/Typography`
  (font-metric rendering — exactly what #356 re-baselined), `Tokens/Spacing`
  (scale rendering), `CSS API` parity pages. Here a pixel shift *is* a
  regression in the documented value.
- **Skip VRT** — a page whose real contract is **values / ordering / wiring**,
  not pixels. `Tokens/Z-Index` is the canonical skip: the z-index contract
  (the numbers and their strictly-increasing stacking order) is pinned far
  more robustly by the ordering invariant in
  [`resolution.test.ts`](../../src/core/tokens/__tests__/resolution.test.ts)
  than by a screenshot of a table + a few coloured boxes. A VRT there only
  adds two PNGs to the perpetual bulk-re-baseline set (every Tailwind / Vite
  / font bump re-captures them) for no contract the unit test isn't already
  guarding.

The test: **"if this page rendered 1px differently, would that mean a
documented value broke?"** Yes → VRT. No (the value lives in a token file a
unit test already pins) → skip the spec, keep the story. Adding VRT later is
non-breaking; removing a low-value baseline is churn — so when unsure for a
docs page, **default to skip**.

> Either way, **CI never generates baselines** — the `vrt` job runs
> `pnpm test:vrt` (compare only, no `--update-snapshots`). A new spec with no
> committed baseline fails CI on the first run (`A snapshot doesn't exist …`).
> The author generates and commits the PNGs locally; see
> ["Brand-new snapshots"](#brand-new-snapshots) and verify local↔CI rendering
> parity first by passing an existing spec against its committed baseline.

### docs page tables and a11y — structural, not a per-page axe spec

Hand-built docs pages (`Patterns/*`, `Tokens/*`, `CSS API/*`) increasingly
carry `<table>` prose. The a11y of those tables is enforced **structurally
through a shared component**, NOT through a per-page `@axe-core/playwright`
spec. The policy (decided in
[#384](https://github.com/yasmro/schatten/issues/384)):

- **Render docs-prose tables with `DocsTable`**
  ([`src/docs/docs-ui.tsx`](../../src/docs/docs-ui.tsx)), never a raw
  `<table>` hand-written per page. `DocsTable` bakes in `<th scope="col">`
  + `<thead>` / `<tbody>`, so the column-header association cannot drift.
  Its `scope="col"` invariant is pinned by
  [`docs-ui.test.tsx`](../../src/docs/docs-ui.test.tsx).
- **Do not add a per-page axe spec to assert table semantics.** This is the
  load-bearing reason for the structural approach: a missing `scope` is
  **not** an axe violation under the WCAG 2.1 A/AA tag set
  (`wcag2a` / `wcag2aa` / `wcag21a` / `wcag21aa`) the a11y suite pins —
  `scope-attr-valid` only fires on an *invalid* value, never on an absent
  one. So an axe sweep would give a false sense of coverage for exactly the
  drift (missing `scope`, `<th>`/`<td>` mismatch) the concern was about. The
  component, plus its unit test, is what actually guards it.
- **A docs page that already styles its table bespoke** (e.g.
  `CSSApi.stories.tsx`'s `cssapi-doc__attr-table`, scoped to a page-chrome
  stylesheet) keeps its own `<table>` but **must still set
  `scope="col"`** on every header cell by hand. Migrating it onto
  `DocsTable` is optional and non-breaking.
- **Non-table docs-prose a11y** (color-contrast, heading order, link names)
  is checked at **dev time** via the Storybook `addon-a11y` panel
  (`.storybook/preview.tsx`, same WCAG tag set), not in CI. If a future need
  arises to gate *all* docs prose with axe in CI, that is a separate
  "docs-only a11y sweep" decision — open an issue and update this section;
  do not bolt a one-off axe spec onto a single docs page.

The three-axis rule for docs pages, then: **visual contract → VRT (above);
table semantics → `DocsTable` (structural); broader prose a11y → dev-time
`addon-a11y` panel.**

### Adding a new story → add it to the VRT roster (or document the skip)

When you add a new story to `{Component}.stories.tsx`, the **same PR** must do
one of:

1. **Add the story id to the `stories` array in `{Component}.vrt.spec.ts`** and
   generate the light + dark baselines. This is the default and what almost
   every story should do.
2. **Explicitly skip it** by leaving a one-line comment in the spec file's
   `stories` array stating the reason (e.g. `// 'playground' — interactive
   only; not a distinct visual state`). The comment must name the skipped
   story so a reviewer can grep for it.

Why this is a hard rule, not "best effort":

- VRT roster drift is silent — Storybook ships the story regardless of
  whether `{Component}.vrt.spec.ts` knows about it, and a missing story
  produces no failing test. The miss is invisible until a visual
  regression ships to production.
- This is exactly how [#302](https://github.com/yasmro/schatten/pull/302)'s
  Button link-icon orphan bug slipped past CI: `LinkVariant` existed in
  `Button.stories.tsx` from sweep-3 onwards but was never added to the VRT
  roster, so no baseline existed to fail against.
- The cost of adding a story to the roster is two `pnpm test:vrt:update`
  PNGs and a one-line array entry. The cost of letting drift accumulate is
  one bug per component per regression cycle.

What counts as a legitimate skip reason:

- `Playground` and other interactive-only stories that don't have a stable
  visual state (skip with `// '<id>' — Playground / interactive only`).
- Component-specific stories whose visual is already covered by an
  AllVariants-style story (skip with `// '<id>' — visual covered by 'all-variants'`).
- Stories that intentionally have no deterministic baseline (e.g. a story
  showing randomized data — skip with `// '<id>' — non-deterministic data`).

What is **not** a legitimate skip reason:

- "We'll add it later" — file an issue and link it from the skip comment,
  or do it now.
- "It's just a small variant" — small visual states are exactly what VRT
  catches that unit tests don't.
- Silence (no skip comment) — silent skip is what this rule prevents.

**Machine-checked (#640).** `pnpm audit:coverage` — and the required CI
`audit` job — has a `vrt.roster` column that fails a component with an
orphaned story: a `*.stories.tsx` export whose id is neither a quoted string
on a non-comment line of its `*.vrt.spec.ts` (the `stories` array, a
`storyUrl('<id>')` call) nor named in a `// '<id>' — reason` comment.
Playground is exempt by the rule above. Fix the roster or write the reason;
do not bypass. The skip comment must use the story **id** (`'promise-demo'`
for `export const PromiseDemo`), not the display name — a comment naming
`'promise'` did not count, which is how #640 found one.

**The other direction (#372).** `pnpm check:vrt-roster` — in the CI `lint`
job — fails a roster id that is not a story id. A roster is every quoted id
(or the `id` of an object entry) in a `[…] as const` array of a
`*.vrt.spec.ts`; comment lines and theme arrays are ignored. Storybook
redirects an unknown `?id=<prefix>--<x>` to a story whose id starts with
`<x>`, so `'error'` once loaded `error-state` and broke the day a second
`error-*` story appeared. The ids come from the component's `*.stories.tsx`
with the same derivation as the `vrt.roster` column, so no Storybook build is
needed. It also reads the ids an interaction spec loads (`open(page, '<id>')`
and `…--<id>` URL literals), so `*.interaction.vrt.spec.ts` is covered; specs
under `src/docs/` are not. The failure message names the story a prefix would reach. The
report carries `file:line`.

## Parity stories — when to write one, when to skip

The `#154` sweeps that publish the `.st-*` class API also typically ship a
`{Component}.parity.stories.tsx` whose VRT screenshot proves the React side
and a hand-written vanilla HTML side render pixel-identically. Parity stories
are the structural enforcement of "the class API alone produces the React
visual" — but only for components a vanilla consumer can realistically use.

### Skip parity for compound + JS-driven components

For components in the [#297](https://github.com/yasmro/schatten/issues/297)
classification **区分 C (静的描画のみ)** or **区分 D (JS 必須)** — i.e.,
Tooltip, Select, Dialog, Toast, DateCalendar — **do not author a parity story or a
`*.parity.vrt.spec.ts`**. The class API still exists and is documented in the
manifest, but there is no realistic vanilla use case to prove parity against:

- 区分 D (Select / Dialog / Toast): the compound behaviour (open / close /
  select / focus trap) requires Radix-equivalent JS that Schatten does not
  ship. A vanilla consumer who writes `<button class="st-select__trigger">`
  has a styled button that opens nothing — the "parity" is performative.
- 区分 C (Tooltip): static `.st-tooltip__content` is renderable in vanilla
  HTML, but positioning requires Floating UI / Popper logic, and the
  hover / focus trigger requires self-written JS. The visual contract is
  trivial enough (single dark / light box + arrow) that the manifest entry
  and the unit-test `class API` describe block cover it.

Write parity only for **区分 A (完全 vanilla 可)** and **区分 B (ブラウザが
ハンドル)** components:

- 区分 A: Button, Badge, Callout, Text, Icon, Separator, Spinner.
- 区分 B: Input, Textarea, Checkbox, Switch, Radio.

These are where a vanilla consumer plausibly writes
`<button class="st-btn st-btn--primary">` or `<input class="st-input">` and
expects parity with the React render. The parity VRT structurally enforces
that.

### What replaces parity for skipped components

When you skip the parity story, the contract is still defended by:

- **Manifest** (`src/__generated__/schatten.manifest.json`) — the
  `.st-*` classes the component emits are listed there. Renaming or removing
  one fails `pnpm check:manifest` in CI.
- **Unit test `class API` describe block** — a 3-4 line test that calls
  `render(<Component …/>)` and asserts `toHaveClass('st-component__part',
  'st-component__part--modifier')`. Sweep-3/4/5 components carry this
  pattern.
- **Existing component VRT** (`{Component}.vrt.spec.ts`) — visual regression
  on the React side is still captured; the Tailwind utility → semantic class
  translation is verified via diff against existing baselines.

### 区分 C/D (JS 必須) — a Playwright interaction test is REQUIRED

区分 C/D components are interactive (dismiss / open / close / select / swipe),
and **their primary user action runs through JS + real browser semantics that
jsdom does not reproduce** — `pointer-events`, pointer capture, drag/swipe
handlers, focus order, portal hit-testing. A green unit suite (jsdom) + green
VRT (static pixels) can therefore **both pass while the component is broken in
the browser**. This is not hypothetical: in [#318](https://github.com/yasmro/schatten/issues/318)
the Toast's close / action buttons shipped non-functional with all gates green
(an icon-only button's `<svg>` became the click target and Sonner's swipe
handler captured the pointer; jsdom ignored it).

So, for every 区分 C/D component, the `{Component}.vrt.spec.ts` MUST include at
least one **non-screenshot Playwright interaction test** that drives the
primary operation with a real pointer and asserts the result — e.g.:

```ts
test('Toast / close button dismisses on real click', async ({ page }) => {
  await page.goto(storyUrl('subtle-treatments', 'light'))
  await page.waitForFunction(() => document.querySelectorAll('[data-sonner-toast]').length > 0)
  const toasts = page.locator('li[data-sonner-toast]')
  const before = await toasts.count()
  await page.locator('button.st-toast__action').first().click()
  await expect(toasts).toHaveCount(before - 1)
})
```

It runs under `pnpm test:vrt` (it has no `a11y` in the name, so the
`--grep-invert a11y` split keeps it), so no new CI wiring is needed. Cover the
operation a consumer would file a bug about if it broke: Toast → dismiss
(close + action); Dialog → open / close / action; Select → open + pick an
option; Tooltip → trigger shows content. Screenshots and the class-API unit
test do **not** substitute for this.

**Presence is machine-checked** (#447): `pnpm audit:coverage` (and the CI
`audit` job) has an `interaction` column that requires every 区分 C/D
component (== the `PARITY_EXEMPT` set in
[`scripts/audit-coverage.mjs`](../../scripts/audit-coverage.mjs)) to carry at
least one non-screenshot, non-a11y `test(` block across its `*.vrt.spec.ts`
files. A 区分 C/D component whose specs are screenshot/a11y-only fails the
audit — the gap can no longer sit silent the way the pre-#447 Select / Dialog
/ Tooltip did.

#### Hover-driven close needs a stepped mouse move (Radix grace polygon)

When an interaction test asserts that hover-triggered content *closes* on
unhover (Tooltip today; any future HoverCard-like primitive), do **not** use
a single teleporting `page.mouse.move(x, y)`. Radix's hoverable-content grace
polygon evaluates "did the pointer leave?" only on a **subsequent
`pointermove`** — a single jump fires `pointerleave` but never a follow-up
move, so the content stays open forever and the close assert times out
(found while implementing #447). Move with steps, heading away from the
content's `side`, so intermediate moves land outside the trigger→content
polygon:

```ts
await page.mouse.move(10, 400, { steps: 10 }) // content is side="top" → head down-left
await expect(page.getByRole('tooltip')).toHaveCount(0)
```

The full mechanism is documented in the comment in
[`Tooltip.vrt.spec.ts`](../../src/components/lv1/Tooltip/Tooltip.vrt.spec.ts).
(The "hover simulation is unreliable" caveat under
[Components rendered into a Portal](#components-rendered-into-a-portal)
applies to *screenshot timing* only — a non-screenshot visibility assert
driven by a real hover is fine.)

### Decision flow

When adding a new lv1 component or sweeping an existing one, ask:

1. Is the component fully renderable + interactive in vanilla HTML using
   only the `.st-*` class chain and HTML/ARIA attributes?
   - Yes (区分 A/B) → write the parity story + VRT spec.
   - No (区分 C/D) → skip parity; rely on manifest + class API unit test.
2. If borderline (e.g., a static decorative-only compound), default to
   **skip** — adding parity later is non-breaking, removing it later is a
   semver-noisy churn.

The future docs effort in [#297](https://github.com/yasmro/schatten/issues/297)
will document the 5-区分 classification in `css-api.md`; this rule's parity
decision tree references the same classification.

## Running VRT Tests

**Screenshots need Docker** (Docker Desktop, OrbStack, colima, …). Since #633
the baselines are captured by the Chromium inside the official Playwright
image (`mcr.microsoft.com/playwright:v<version>-noble`, the version of the
installed `@playwright/test`), not by the host OS. `pnpm test:vrt` runs
[`scripts/vrt-docker.mjs`](../../scripts/vrt-docker.mjs), which starts
`playwright run-server` in a container and runs `playwright test` on the host
against it. Storybook and the test runner stay on the host; only the browser
is in the container, so a Mac and the CI runner render the same pixels.

```bash
# Run all VRT tests
pnpm test:vrt

# Update snapshots
pnpm test:vrt:update

# Run specific component (a bare `--` is also accepted and dropped)
pnpm test:vrt --grep "Button"

# Without Docker — the host OS renders, so screenshots will NOT match the
# baselines. Use it for interaction tests only, never to compare pixels.
pnpm test:vrt:native --grep "Button"
```

`vrt-docker.mjs` picks a free port for `run-server` and removes the container
when the run ends, so two worktrees can run it at the same time. The first run
pulls the image and `npx -y playwright@<version>`, so it needs network access.

### Storybook is a static build on a free port

Since [#85](https://github.com/yasmro/schatten/issues/85) the specs do not run
against `pnpm dev`. The `webServer` in `playwright.config.ts` runs
[`scripts/vrt-storybook-server.mjs`](../../scripts/vrt-storybook-server.mjs),
which runs `storybook build` into `.vrt-storybook/<port>-<pid>/` (a few seconds)
and serves the result. Each run has its own directory, and the next run removes
the ones whose process is gone. Three consequences:

- **Every run picks a free port and never reuses a running server.** A
  `pnpm dev` on 6006, in this worktree or another, has no effect on the run, so
  there is no port to check before trusting a pass or re-baselining. (Under the
  dev server, reuse of a sibling worktree's 6006 masked a drift in #325 and
  wrote another branch's render into the PNGs in #531.)
- **A story gets only the CSS its import graph contains.** A component's
  `import './X.css'` is dropped with the component when nothing imports it, while
  `pnpm dev` loads the whole lv1 barrel. A story that renders `.st-*` markup
  without the React component must import that `.css` itself. An element that
  looks unstyled only under `pnpm test:vrt` (an icon at the SVG default size)
  points here; re-baselining it would be wrong.
- **A story edit needs a new run**, not a reload. There is no HMR.

Playwright waits for the line the server prints once it holds the port, not for
a response on the port, so a run whose port was taken during the build fails
(#734). Each local run also writes its results to its own
`test-results/run-<time>-<pid>/`, because Playwright empties the output
directory at the start of a run. The five runs that finished last are kept.
`--last-failed` still works: its `.last-run.json` stays at
`test-results/.last-run.json`, shared by the runs of the worktree.

`--update-snapshots` exits 0 whatever it captured, so open the written PNG
before committing it.

## Re-baselining (updating snapshots)

**Never run `pnpm test:vrt:update` as the first command on a change you
have not visually verified.** This is the single most important rule in
this document.

> The procedure below is an **interim discipline**. The structural fix —
> per-region snapshots, so a state you did not touch can never be
> silently re-baselined — is tracked in
> [#237](https://github.com/yasmro/schatten/issues/237). When that lands,
> this section is replaced by the per-region convention.

### Why blind updates are dangerous

Snapshots are **story-level** — one screenshot per story, not per variant
(the [storybook-guideline](storybook-guideline.md) deliberately groups many
states into one story, e.g. `AllVariants`). So a story's PNG bakes in *every*
state it renders at once.

That means: when you legitimately change *one* thing in a story (remove a
variant, retune a token, add a row), `test:vrt:update` re-captures the
**whole image**. If anything *else* in that same frame regressed at the same
time — a neighbouring variant drifted, a token leaked, spacing shifted — the
regression is silently absorbed into the new baseline. And because git shows
a re-baselined PNG only as `Binary files differ`, **a reviewer cannot tell
an intended change from a smuggled-in regression.** The author is the last
line of defense.

### The procedure — diff before you update

1. **Run plain `pnpm test:vrt` first** and let the affected tests fail.
2. **Open the diff artifacts** Playwright writes under
   `test-results/run-<time>-<pid>/<test>/` (`test-results/<test>/` on CI) — each failure has `*-actual.png`,
   `*-expected.png`, and `*-diff.png`.
3. **Confirm the `-diff.png` highlights *only* the pixels you intended to
   change.** If anything else lit up, that is a regression — fix it (or
   explain it) *before* re-baselining, not after.
4. **Only then** run `pnpm test:vrt:update` (scope it with `--grep` to the
   story you verified, so unrelated stories are not re-captured).

### Brand-new snapshots

A story with no existing baseline has nothing to diff against — the first
run writes the PNG and reports a failure. **Open the generated file under
`__snapshots__/` and eyeball it** before committing; that view is the only
review the new baseline gets.

### Sub-threshold drift — a stale-baseline trap

`toHaveScreenshot` tolerates up to `maxDiffPixelRatio: 0.01` (see
[`playwright.config.ts`](../../playwright.config.ts)). If you change a token
and the snapshot still **passes**, it may be because the visual delta fell
under that 1% threshold — `test:vrt:update` then writes **nothing**, and the
committed baseline no longer reflects the current values. When you have
intentionally changed something a snapshot covers, force a faithful
re-capture by **deleting the PNG and re-running** `pnpm test:vrt`, rather
than trusting a green `test:vrt:update`.

#### The same 1% is a permanent blind spot for small elements

The threshold does not only hide *drift you caused*; it hides **regressions
nobody caused on purpose**, for any visual element small enough to fit under
it. This is not hypothetical — it is how
[#524](https://github.com/yasmro/schatten/issues/524) shipped: Switch's
`disabled + checked` check icon was pinned to `--color-background` with no
`:disabled` override, so it rendered pale-on-pale and was effectively
invisible. Unit tests (jsdom, no stylesheet) could not see a colour, and the
icon is a ~12px glyph inside a ~268×148 frame — well under 1% of the pixels —
so **every gate stayed green** through review and release.

The mitigation is roster shape, not a tighter threshold (lowering it globally
would make every font/antialiasing nudge a failure):

- **Put small elements' state × size intersections into an actual frame.**
  A story that renders the state at one size only cannot catch the same bug
  at another. #524's fix was verified at `md`; the `sm` / `lg` intersection
  had no frame at all until [#531](https://github.com/yasmro/schatten/issues/531)
  added it to `Disabled`. Prefer extending an existing roster story (no new
  PNG, no roster edit) over adding a new one.
- **Group several instances into one frame when they are small.** Four rows
  of a 12px icon in one story is four chances to exceed 1%; four separate
  stories is four independent sub-threshold hiding places.
- **Where the contract is a colour/ratio rather than a shape, assert it
  outside VRT.** A token-level unit test (`resolution.test.ts`) or an
  assertion on computed colours in a real browser (`Switch.browser.test.tsx`,
  #650) catches what a screenshot structurally cannot. VRT proves "it still looks like this"; it is
  a poor instrument for "this is legible."

Rule of thumb: **the smaller the element carrying the meaning, the less VRT
is protecting it** — pair it with a non-pixel assertion.

#### A full-page shot dilutes a portal the same way

The 1% is a share of the **whole image**, so a large frame hides a large change
in a small region. A portal spec that follows the "screenshot the full page"
advice above measures a popover against 1280×720 of mostly empty page.
[#624](https://github.com/yasmro/schatten/issues/624) found it the hard way:
`DateRangePicker`'s panel went from one month to two, and the new month's digits
and caption changed 3,488 pixels — 0.38% of the page. The spec passed. Lowering
the colour `threshold` to 0.05 did not help either: the panel surface and the
page are close enough in tone that only the glyphs differ.

Clip a portal shot to the component and its open panel, with a small margin,
instead of `fullPage: true`:

```ts
await expect(page).toHaveScreenshot(`${story}-${theme}.png`, {
  clip: await pickerClip(page), // union of the trigger's and the panel's boxes
})
```

The same change is then 1.6% of the image and fails. Prove the clip before
trusting it: crop the old full-page baseline to the new clip (`sips -c <h> <w>
--cropOffset <y> <x>` on macOS) and confirm the spec fails against it.
[`DatePicker.vrt.spec.ts`](../../src/components/lv2/DatePicker/DatePicker.vrt.spec.ts)
is the reference. Lowering `maxDiffPixelRatio` would also catch it, but across
the whole page it turns every font or antialiasing nudge between local and CI
into a failure.

### The mirror trap — `rm` + regenerate without `test:vrt` first

The complementary mistake is to **delete the PNG and regenerate immediately**
when you *suspect* a change but haven't verified one is needed. Doing so:

1. Bypasses the 1% threshold check that would tell you "actually no real
   diff" — Playwright happily writes a new baseline with whatever
   sub-pixel font / antialiasing noise this run produced.
2. Inflates the PR diff with regenerated PNGs that aren't carrying any
   visual contract change. Reviewers can't tell what the migration
   actually changed visually.
3. Forfeits a free signal: a clean `pnpm test:vrt` pass against the
   existing baseline is **proof that the visual contract held**. For
   token-driven refactors (where the migration *shouldn't* change
   render) this signal is the whole point.

**Always run `pnpm test:vrt` first.** Only delete + regenerate when the
test actually fails and you've confirmed via `*-diff.png` that the
change is intended and unavoidable. This was learned the expensive way
during #266 sweep-1 — see PR #282 for the receipts.

### Bulk re-baseline — Tailwind / `lucide-react` / `@radix-ui/*` major

A small set of dependencies can shift the visual contract **without
any source-file change** — listed in
[api-stability.md §"Visual-contract-affecting dependencies"](api-stability.md#visual-contract-affecting-dependencies).
When one of them gets a major bump, dozens of snapshots may drift
simultaneously. The discipline above (`pnpm test:vrt` first → eyeball
each `*-diff.png` → only then `--update-snapshots`) **does NOT bend**
for these — bulk re-baseline without per-PNG review is exactly how a
cascade-order regression like #277's preflight bug slips into the
new baselines silently.

The procedure:

1. **Bump the dep on a dedicated branch**, separate from any other
   schatten change. Snapshot diffs are otherwise unattributable.
2. **Run `pnpm test:vrt` and let the failures land.** Expect 30+
   diffs for a Tailwind / Radix major. Don't update yet.
3. **Triage the diffs by category**, not by file:
   - *Font / antialiasing micro-shifts* — acceptable, low risk.
   - *Layout shifts* (positions, sizes, gaps) — flag and check the
     dep's CHANGELOG for the cause.
   - *Color / contrast shifts on `.st-*` rules* — **stop**. If a
     `<button>`-rooted primitive is becoming transparent, you're
     looking at #277's preflight bug again. Investigate the
     `@layer` declaration BEFORE re-baselining.
   - *Animation frames* — should never drift; if they do, the
     `addStyleTag` animation-pause snippet is broken or the
     keyframes themselves moved.
4. **Re-baseline category-by-category**, scoped with `--grep`. NOT a
   single `pnpm test:vrt:update` on the whole suite.
5. **Commit per category** (e.g. one commit per affected story file
   group), so a future bisect can locate which category's
   re-baseline introduced a hidden regression.

The category-by-category triage is what saved #277 from shipping the
preflight bug ─ the new baselines for `dist-schatten-css-*` would
have looked "almost right" without that triage. Don't shortcut it.

### Fonts come from `@fontsource`, not the OS or Google Fonts (#644)

Every brand face — sans, serif and mono — is loaded from an `@fontsource`
package listed in
[`brandFonts.css`](../../src/docs/__fixtures__/brandFonts.css).
`.storybook/preview.tsx` imports it, and `CSSApiDist.vrt.spec.ts` inlines it
into its `setContent` pages and serves the files from `node_modules` through
`page.route`. A new spec that renders outside both paths must load it the same
way, or its text falls back to the OS fonts.

Two failures led here. Before #644, `--font-mono` named only OS fonts
(`ui-monospace, SFMono-Regular, "SF Mono", Menlo, …`), and Chromium resolved it
to SF Mono on a Mac with Apple's optional SF Mono package and to Menlo
elsewhere: 24 local failures, +21px on `CSS API / reference` (#581). Then,
while Storybook still loaded Google Fonts, one capture got different Noto
Serif JP glyphs from the same commit (#633). With the files in `node_modules`,
the font data only changes in a PR that bumps a package — which is why
`@fontsource` has its own Dependabot group and a row in
[api-stability.md §Visual-contract-affecting dependencies](api-stability.md#visual-contract-affecting-dependencies).

Each mono stack names a CJK face (`"Fira Code", "M PLUS 1 Code", …`), as sans
and serif do. A Latin-only stack would send Japanese text to the OS fonts
again.

If a local run drifts on text rows only, check which font actually rendered
(CDP `CSS.getPlatformFontsForNode`) before suspecting your change.

### Re-capturing everything — moving the environment or bumping Playwright (#633)

A change to the rendering environment — a new Playwright version (and with it
the image's Chromium), a new image, a new CI runner — can shift every
baseline at once. Re-capture the whole suite with the steps #633 used, on a
dedicated branch, and do not merge any other PR that touches `__snapshots__/`
until it lands:

1. **Capture locally**, every PNG:
   `node scripts/vrt-docker.mjs --grep-invert a11y --update-snapshots=all`.
   Use `all`, not the default `changed`: `changed` leaves a PNG whose
   difference is under `maxDiffPixelRatio` as it was, so it keeps the old
   environment's render (see [Sub-threshold drift](#sub-threshold-drift--a-stale-baseline-trap)).
2. **Capture on CI**: `gh workflow run vrt.yml --ref <branch> -f update-snapshots=all`,
   then download the `vrt-snapshots` artifact.
3. **Compare local with CI**: `pnpm vrt:compare --against <artifact dir>`.
   Every PNG must have zero differing pixels at the default threshold 0.2.
   At threshold 0, one to three PNGs can differ by 1/255 between any two
   captures, so 0.2 is the bar. If a PNG differs at 0.2, re-capture just that
   one locally (`--grep "<test title>"`) and compare again; a difference that
   stays points at an image-version mismatch. Do not go on while one remains.
4. **Compare old with new**: `pnpm vrt:compare --base <base commit>` writes a
   table and a side-by-side page to `.vrt-compare/`. Look at **every** PNG
   whose size changed and every PNG whose difference exceeds the threshold,
   and skim the rest per component. Whatever the class, check native inputs
   and scrollbars, text that falls back to `system-ui`, the height of long
   pages (`CSS API / reference`), clipped portals (DatePicker's panel), and
   the stories shot with animations paused.
5. **Check the count**: `git status` must show modified PNGs only, no added or
   deleted ones. A PNG with no text can come out pixel-identical across
   environments and stay unmodified; that is expected.
6. **Run CI three times on the same commit** and require all three to pass.

A Playwright bump arrives as its own Dependabot group (`playwright`) for this
reason: never mix it with other updates.

## Snapshot Naming

Snapshots are named `{story}-{theme}.png`:
- `all-variants-light.png`
- `all-variants-dark.png`
- `sizes-light.png`
- etc.

## CI Considerations

- The `vrt` job runs on `ubuntu-24.04-arm`, the same architecture as an
  Apple-silicon Mac, with the browser in the Playwright Docker image. A local
  `pnpm test:vrt` on an arm64 Mac matches it; on an x64 machine the PNGs
  differ in bytes but pass at the default threshold (#583)
- Timeout is set to 10s to handle slower CI environments
- Use `networkidle` wait state for consistent font loading
- Always test both light and dark themes
