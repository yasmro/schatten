# State Token Guideline

## Overview

This rule covers **two categories** of state tokens. They are deliberately
separated because their shape and consumer story differ.

| Category | Members | Shape | Consumed by |
|---|---|---|---|
| **Interactive state** | `error`, `success`, `warning`, `info`, plus `destructive` (action color, same primitive as `error`) | 5-token: `base` / `hover` / `foreground` / `subtle` / `emphasis` | Form inputs (`isError`), notification surfaces (`Toast`, `Callout`, `Badge`, …) |
| **Non-interactive state** | `disabled`, `readOnly` | Custom: `disabled` = `surface` + `foreground` + `border`; `readOnly` = `surface` + `border` (no `foreground` — the value stays readable) | Form controls when they cannot be acted on (`disabled`) or are display-only (`readOnly`) |

Both categories live at the semantic layer. **Components must consume only
the semantic layer; never reference primitive scales directly.**

Each category has its own section below. The "Interactive state" section comes
first because it is the larger surface; the "Non-interactive state" section
comes after the interactive a11y audit.

## Three-layer hierarchy

Components consume **only Layer 2**. Never reference primitive scales (`vermillion-*`, `green-*`,
…) directly inside a component.

```
Layer 1: Primitive (raw OKLCH scales — same in light/dark)
   red-*  vermillion-*  green-*  amber-*  blue-*  ...

Layer 2: Semantic (meaning — light/dark mapping happens here)
   destructive ◀── red ──▶ error
   success     ◀── green
   warning     ◀── amber
   info        ◀── blue (independent of the theme scale)

Layer 3: Components (consume semantic only)
   bg-error / text-error / border-error / ring-error / bg-error-subtle ...
```

**`red` vs `vermillion` — two separate primitives, now visually diverged.** The
danger colors (`error` / `destructive`) reference a dedicated `red` primitive
scale; the brand 朱 references `vermillion`. The split was introduced in
[#238](https://github.com/yasmro/schatten/issues/238) as a deliberate
*governance seam* — at that point `red` was a value-identical copy of
`vermillion`, so the split was structural, not visual. It exists so brand 朱 and
danger red can be retuned independently: retuning brand vermillion no longer
drags every error state along (and vice versa).

**That independence has since been exercised.** Design spike
[#239](https://github.com/yasmro/schatten/issues/239) (closed 2026-05-29)
concluded that the two *should* differ, and
[#327](https://github.com/yasmro/schatten/pull/327) implemented it by moving
**`vermillion`** to the traditional 真朱 (hue 30, higher chroma — `-500` ≈
`#ed3726`), while **`red` stayed at hue 22** per that conclusion. So today:

| scale | hue | chroma (`-500`) | reads as |
|---|---|---|---|
| `vermillion` (brand 朱) | 30 | 0.22 | warmer, more saturated |
| `red` (danger 紅) | 22 | 0.18 | cooler, more restrained |

`red` is therefore value-identical to the **pre-#327** vermillion, not to the
current one — see the comment block in
[`primitives.css`](../../src/core/tokens/primitives.css). Do not merge the two
scales back together, and do not "resync" `red` to the current vermillion:
the gap between them is the decision, not drift.

## Enforcement — the `no-primitive-color` lint plugin

The "components consume only Layer 2" rule is enforced mechanically by a
Biome GritQL linter plugin
([`biome-plugins/no-primitive-color.grit`](../../biome-plugins/no-primitive-color.grit),
issue [#122](https://github.com/yasmro/schatten/issues/122)). It exists
because primitive color classes are exactly the kind of thing an AI
assistant writes from muscle memory (`bg-red-500`, `text-gray-700`) — a
machine check catches them before review does.

**What it flags.** Any Tailwind primitive color utility —
`{bg,text,border,ring}-{family}-{shade}` — in component JSX. `{family}`
covers the full Tailwind default palette *and* Schatten's own primitive
scales (`vermillion`, `sumi`, `gray`, `blue`, `green`, `yellow`, `amber`,
`purple`). Variant prefixes (`dark:bg-amber-500`,
`hover:text-gray-700`) and classes inside a `cn(...)` expression are
caught too.

**What it allows.** Everything at Layer 2: state semantics (`bg-error`,
`text-error-foreground`, `bg-success-subtle`), foreground tiers
(`text-foreground-muted`), surfaces (`bg-surface`), and the semantic
theme scale (`bg-theme-500` — `theme` is *not* a primitive family).

**Scope.** Enabled through a scoped `overrides` entry in
[`biome.json`](../../biome.json) that targets `src/components/**/*.tsx`
and excludes `*.stories.tsx` / `*.test.tsx`. Stories and docs render the
primitive palette on purpose (`Color.stories.tsx` *is* the palette
documentation), so they are exempt by design.

**Known gap.** The plugin matches JSX attributes only; it does **not**
scan CVA variant definitions in `src/variants/*.ts` (bare class strings,
no JSX). Primitive colors there remain a code-review concern — never
hard-code `bg-vermillion-600` in a `cva(...)` block.

**Suppressing.** A genuine exception is suppressed with the `lint/plugin`
category — Biome plugins cannot register a named rule, so
`lint/no-primitive-color` is *not* a valid category:

```tsx
// biome-ignore lint/plugin: <reason — why a primitive class is correct here>
<div className="bg-vermillion-600" />
```

The plugin is exercised by [`no-primitive-color.test.ts`](../../biome-plugins/no-primitive-color.test.ts),
which runs `biome lint` over fixture files and asserts the diagnostics.

## The 5-token shape

Every state defines exactly five tokens:

| Token | Role | Typical use |
|---|---|---|
| `base` | main color (saturated) | fills, borders, icons |
| `hover` | base's interactive sibling | hover/active state of `base` |
| `foreground` | on-`base` text/icon color | readable text atop `base` (the solid fill) |
| `subtle` | faint tinted background | low-weight state surfaces (e.g. error input bg) |
| `emphasis` | readable colored **text** | colored text on a `subtle` / light surface (Callout/Toast/Badge subtle text, `Text color="error"`, Badge outline) |

The tokens form two natural treatment pairs, named to match Pattern B's
`appearance` value vocabulary (see
[component-api-conventions](component-api-conventions.md#shape-vocabulary-appearance)):

- **Solid** — `bg-{state}` + `text-{state}-foreground`. Used for buttons, toasts, badges.
- **Subtle** — `bg-{state}-subtle` + `text-{state}-emphasis` (often + `border-{state}`). Used for error
  input backgrounds, info banners.

### Why `emphasis` is split off `base` (#344 Phase B)

`base` (`-600` light / `-500` dark) does double duty as both the **fill** color
and the **text** color. As *text* on a `-subtle` (`-50`) or page surface it
lands at ~4.2–4.4:1 — below WCAG 1.4.3 **small-text 4.5:1**. `emphasis` splits
the colored-**text** role off `base`, letting it darken to `-700` (light) /
lighten to `-400` (dark) and clear AA **without** darkening the saturated fill.
The `-{state}-subtle` background and the `border-{state}` / icon (`base`) are
unchanged — only the colored *text* moved to `emphasis`.

- **`emphasis` is text-only.** Borders, icons, and solid fills keep using
  `base`; they're non-text (WCAG 1.4.11, 3:1), which `base` already clears.
- **`emphasis` shares a primitive value with `hover`** (`-700` light / `-400`
  dark) but is a **distinct semantic** — text emphasis vs. interactive fill.
  Reusing `hover` for text would be a semantics mismatch (the same
  same-value / distinct-name policy as [`destructive` vs `error`](#destructive-vs-error)).
- **`foreground` (white-on-fill solid text) is deliberately *not* changed.**
  The solid trilemma — white text **and** vivid fill **and** 4.5:1 — is
  unsolvable on the `-600`/`-500` fills, so solid keeps its **intentional
  high-emphasis treatment** (small-text AA exception), with meaning carried by
  the icon + visible label per WCAG 1.4.1 (not color alone). Likewise the
  `inverted-foreground-muted` / `-subtle` tiers (faint white-ish text on
  saturated fills) are **incidental/large-text only** by the same reasoning.

## `destructive` vs `error`

They share the **same primitive** (`red`) so they look identical, but are **semantically
distinct**:

| | `destructive` | `error` |
|---|---|---|
| Meaning | An action with destructive intent | A state representing an error |
| Used by | Button(destructive) | Input/Textarea/Select/Radio/Checkbox/Switch (`isError`), Field error msg + required `*`, FieldSet error msg, Toast(error), Badge(error), Callout(error) |

If we ever decide error red ≠ destructive red, only the semantic mapping needs to change —
no component churn.

**Rule**: form components and notification components reference `error-*`. Action surfaces
reference `destructive-*`.

`destructive` carries the full 5-token shape, and `--color-destructive-emphasis`
**is consumed** — the `DropdownMenu` destructive item renders red text on the
menu surface, which is colored text on a non-solid surface and so reads
`emphasis` (not `base`). `Button(destructive)` — the other `destructive`
consumer — is a solid fill (white `foreground` on `base`) and does *not* read
`emphasis`. `destructive-emphasis`'s value mirrors `error-emphasis` (both
`red-700` / `red-400`) since they share the `red` primitive.

## `info` independence from the theme scale

`info` references `blue-*` directly rather than `theme-*`. Themes that retune the
theme scale (seasonal themes, custom brand themes) **must not** drift `info`'s
meaning. Keep `info` pinned to blue.

## Light / dark mapping

Each state shifts shades between modes:

| Mode | `base` | `hover` | `foreground` | `subtle` | `emphasis` |
|---|---|---|---|---|---|
| Light | `*-600` | `*-700` | `paper-white` | `*-50` | `*-700` |
| Dark | `*-500` | `*-400` | `paper-white-inverted` | `*-900` | `*-400` |

The dark-mode `foreground = paper-white-inverted` (`oklch(0.218 0 0)`, ≈ `#1a1a1a`) is intentional: in dark mode the
state `base` shifts brighter (e.g. `red-500`), and dark text on a bright saturated
fill achieves higher WCAG contrast than white-on-bright. Verify visually in `Foundation/Color`
→ "Filled Treatments (a11y audit)" before introducing new state-driven UI.

`emphasis` shifts the **opposite** direction from `base` between modes — *darker*
in light (`-700`, more contrast on the pale `-50` / white surface) and *lighter*
in dark (`-400`, more contrast on the dark `-900` surface). Both clear AA
small-text 4.5:1 in their reading contexts; the
[resolution test](../../src/core/tokens/__tests__/resolution.test.ts)
(`state emphasis WCAG contrast`) pins this on every unit run.

## Adding a new component that needs state colors

1. **Reach for an existing semantic.** Don't introduce a new state semantic (e.g. `notice`,
   `caution`) unless you can articulate a meaning that `error / success / warning / info`
   genuinely cannot cover.
2. **Decide treatment**: solid (`bg-{state}` + `text-{state}-foreground`) or
   subtle (`bg-{state}-subtle` + `text-{state}-emphasis`, often + `border-{state}`)?
   Components like Toast may support both via the `appearance` prop. Colored
   **text** on a non-solid surface always reads `emphasis`, never `base` —
   `base` is fill/border/icon only.
3. **Always use semantic tokens.** Never hardcode `bg-vermillion-600` in a component.
4. **Audit contrast** by adding the new component to the `Solid / Subtle Treatments` story
   sections, or by toggling light/dark in your component's own story.

## Adding a new state semantic (rarely needed)

1. Add `--color-{state}`, `-hover`, `-foreground`, `-subtle`, `-emphasis` in
   `src/core/tokens/semantic.css` for `:root`,
   `@media (prefers-color-scheme: dark)`, and `.dark` (emphasis: `-700` light /
   `-400` dark).
2. Register all five in `@theme` inside `src/core/tokens/base.css` so Tailwind utilities
   (`bg-{state}`, `bg-{state}-subtle`, `text-{state}-emphasis`, …) become available.
3. Add the five tokens (light + dark expected primitive) to the fixture in
   `src/core/tokens/__tests__/resolution.test.ts` so the semantic→primitive
   resolution is pinned and silent drift is caught, and add the new state to the
   `state emphasis WCAG contrast` block.
4. Add a subsection to `src/docs/Color.stories.tsx`.
5. Add rows to the "Filled Treatments" and "Subtle Treatments" audit sections.
6. Add a changeset (typically `minor` — additive feature).

## Non-interactive state tokens (`disabled` / `readOnly`)

`disabled` and `readOnly` are a separate category of state token. They do
**not** follow the 4-token shape and are not interchangeable with the
interactive states above.

### Semantic distinction

`disabled` and `readOnly` look superficially similar — neither is editable —
but the UX intent and the HTML semantics differ. Conflating them (e.g. by
fading both with `opacity-50`) is an anti-pattern the token system is
designed to prevent.

| | `disabled` | `readOnly` |
|---|---|---|
| Meaning | The control cannot be used at all | The value is informational; the control is static |
| Form submission | Value is **not** submitted | Value **is** submitted |
| Focus | Not focusable | Focusable (Tab order) |
| Visual direction | Muted / faded (cool gray) | Subtle / static (warm tint) |
| Foreground | Muted (`--color-foreground-disabled`) | Normal (`--color-foreground` — the value must remain readable) |

### Token shape (no `hover` slot)

There is no `hover` slot because these states *describe non-interactivity*.
Adding a hover token here would be semantically incoherent — by definition,
the user is not interacting.

```
disabled  : surface + foreground + border
readOnly  : surface + border
```

| Token | Light primitive | Dark primitive | Used as |
|---|---|---|---|
| `--color-surface-disabled` | `gray-100` | `gray-800` | Background of disabled controls |
| `--color-foreground-disabled` | `gray-500` | `gray-500` | Text / icon color of disabled controls |
| `--color-border-disabled` | `gray-200` | `gray-700` | Border of disabled controls |
| `--color-surface-readonly` | `alabaster-100` | `alabaster-800` | Background of readOnly controls |
| `--color-border-readonly` | `gray-200` | `gray-700` | Border of readOnly controls |

`foreground-disabled` is intentionally identical in light and dark — `gray-500`
reads as "muted but legible" against both `gray-100` and `gray-800`. The
symmetry is by design, not an oversight. WCAG exempts disabled UI from
contrast requirements, but Schatten still keeps ≥ ~5:1 against the
matching surface so the value remains legible to all users (rationale in
[docs/decisions/2026-05-non-interactive-state-tokens.md](../../docs/decisions/2026-05-non-interactive-state-tokens.md)).

### Cool vs warm — why two hue families

The disabled / readOnly surfaces sit at similar lightness levels (light: 0.96
OKLCH; dark: 0.27 OKLCH). They are differentiated by **hue family**, not
lightness: `gray-*` (saturation 0, cool by perception) for `disabled`,
`alabaster-*` (warm tint, chroma ≈ 0.005–0.01) for `readOnly`. This encodes
the "muted / faded" vs "subtle / static" direction at low chromatic cost.

When adding a future non-interactive state (e.g. `pending`, `indeterminate`),
preserve the principle: **express the new state through hue / chroma, not
through lightness shifts**, so the four-way visual identity stays legible at
matching weights.

### `border-readonly` ≡ `border-disabled` ≡ `border` (today)

In light mode all three resolve to `gray-200`; in dark mode `border-readonly`
and `border-disabled` both resolve to `gray-700`. They share primitives today
but **must continue to be referenced by their semantic name** in components,
so future re-tuning lands at one place. This mirrors the `destructive` /
`error` policy (same primitive, distinct semantic name).

### Adding a new non-interactive state

1. Decide the token shape — non-interactive states are rarely "filled"
   surfaces, so the `subtle` and `hover` slots usually do **not** apply.
   Default shape: `surface` + (`foreground`?) + (`border`?).
2. Add to `semantic.css` in all three blocks (`:root`, `@media (prefers-color-scheme: dark)`,
   `.dark`).
3. Register in `base.css` `@theme`.
4. Add the token(s) (light + dark expected primitive) to the
   `NON_INTERACTIVE_STATE` fixture in
   `src/core/tokens/__tests__/resolution.test.ts`.
5. Add a subsection to `src/docs/Color.stories.tsx` under "Non-Interactive
   States" with a side-by-side preview against the existing non-interactive
   states (`disabled` / `readOnly`).
6. Document the rationale in [docs/decisions/](../../docs/decisions/) — what
   the new state *means* (HTML semantics, form-submission behavior, focusability)
   matters more than what it looks like.
7. Add a changeset (typically `minor` — additive feature).
