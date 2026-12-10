# Schatten

## Overview

Schatten ("shadow" in German) is a design system that ships React components
and a framework-agnostic CSS class API (`.st-*`) from one package,
`@yasmro/schatten`. Its shadow is not `box-shadow`: it is the gradation between
**paper** (a warm neutral, hue 70) and **ink** (a cool neutral, hue 250). The
two neutrals share the same lightness and chroma on every step of their ramps
and differ only in hue.

Two brand colours sit on that quiet surface: **vermillion** (朱, hue 30, the
ceremonial warm accent) and **indigo** (藍, hue 265, the everyday cool
accent). Vermillion is never a warning colour; danger uses a separate, cooler
red.

The look is calm, typographic, and bilingual by default: every font stack
pairs a Latin face with a Japanese face.

The token values in the front matter are those of the default theme. The
stylesheet already defines every one of them as a CSS custom property, so code
should reference the property (`var(--color-surface)`), not copy the value.

## Colors

Use the semantic tokens only. The YAML keys map to CSS custom properties by
adding the `--color-` prefix: `foreground-muted` is
`var(--color-foreground-muted)`. Tokens under `light` / `dark` change with the
mode; the others are the same in both.

- **Surfaces**: `background` (the page) and `surface` (cards, panels).
- **Foreground tiers**: `foreground` for primary text, `foreground-muted` for
  secondary and helper text (meets WCAG AA for small text), `foreground-subtle`
  for large or incidental text only — never body copy.
- **Solid**: filled components (the primary button, solid badges). The solid
  family reads from the theme ramp `theme-50` … `theme-950`, which a seasonal
  theme replaces.
- **States**: `error`, `success`, `warning`, `info`, and `destructive`, each
  with `-hover`, `-foreground`, `-subtle`, and `-emphasis`. Use `-emphasis` for
  coloured text on a non-solid surface.
- **Brand**: `vermillion` and `indigo`, with their `-foreground`. Do not use
  them for status: `info` stays blue and `error` stays red.

### Modes

Light is the default. Dark applies through `prefers-color-scheme: dark`, or
explicitly with `class="dark"` on `<html>` (`class="light"` forces light).

### Seasonal themes

`data-theme="season--<name>"` on `<html>` applies one of eight seasonal
palettes, which follow the eight classical divisions of the Japanese calendar.
A seasonal theme replaces only the `theme-*` ramp, so it recolours solid
surfaces and nothing else; lightness, surfaces, text, and state colours stay
put. `applySeasonTheme()` from `@yasmro/schatten/themes/seasonal` picks the
palette for today's date.

## Typography

Text goes through the `Text` component (or `.st-text` with a variant and a size
modifier). The typography levels in the front matter are its `variant × size`
combinations: `body-md` is `<Text variant="body" size="md">`, or
`class="st-text st-text--body st-text--md"`.

- `body` for running text, `label` for short UI text, `heading` for titles.
- `family="serif"` switches to EB Garamond + Noto Serif JP for headings or long
  reading; the default is the sans stack.
- Do not set `font-size`, `font-weight`, or `line-height` on an element that
  `Text` renders. The raw scale (`--text-*`, `--leading-*`, `--font-*`) is for
  custom components that have no `Text`.

## Layout

Spacing follows a 4px base. The `spacing` keys map to `--spacing-<key>`
(`spacing.4` is `var(--spacing-4)`, 1rem). Use these for gaps, padding, and
margins instead of literal lengths. Schatten ships no grid or page layout:
layout is the consuming app's job.

## Elevation & Depth

Depth comes from the paper and ink steps and from borders (`--color-border`,
`--color-border-strong`), not from shadows. Popover-tier panels (Popover,
Select, Dropdown Menu, Tooltip, the date picker panel) have no shadow
(`--shadow-popover: none`); they separate from the page by a border and a
surface step. Card, Dialog, and Toast keep light shadows (`--shadow-card`,
`--shadow-modal`, `--shadow-toast`). Do not add stronger shadows.

Stacking order uses the `--z-*` tokens (`--z-dropdown` through `--z-toast`).

## Shapes

The `rounded` keys map to `--radius-<key>`. Corners are small. Use the
role tokens: `pill` for badges, radios, and switches; `control` for buttons and
inputs; `surface` for dialogs and menus. Buttons, inputs, and dialogs render
square today; `control` and `surface` are defined for when that changes.

## Motion & Micro-interaction

Motion is short and quiet: 100–200ms. Opening and closing surfaces fade; they
do not slide or scale. Modal surfaces use `overlay-enter` / `overlay-exit`,
other surfaces that open and close use `popover-enter` / `popover-exit`, and
hover and state changes use `feedback`. Each key maps to `--motion-<key>`. With
`prefers-reduced-motion: reduce`, enter and exit animations are turned off.

## Components

Build UI from Schatten's components before writing new CSS.

<!-- generated:components -->

**React**: `import '@yasmro/schatten/schatten.css'` once, then
`import { Button, EmptyState } from '@yasmro/schatten'`. Primitives and
composites share this entry point.

**HTML, Vue, Astro, or any other stack**: the same stylesheet, plus the BEM
class API: block `st-<component>`, element `st-<component>__<part>`, modifier
`st-<component>--<value>`; for example
`<button class="st-btn st-btn--primary st-btn--md">`. State is an attribute,
not a class: `aria-invalid="true"`, `aria-busy="true"`, `data-state="open"`,
`disabled`.

The machine-readable list of every public class, attribute hook, and CSS
variable is the package's `schatten.manifest.json` export. A class or variable
missing from it is not public; do not rely on it.

Button variants are `primary` (one main action per area), `secondary`,
`tertiary`, `link`, and `destructive`; `inverted` is for dark or solid
backgrounds. Status components (`Badge`, `Callout`, `Toast`) take a tone
(`neutral`, `info`, `success`, `warning`, `error`) and an appearance (`solid`,
`subtle`, and, for `Badge`, `outline`).

## Do's and Don'ts

- Do reference tokens with `var(--…)`. Don't write literal colours, lengths, or
  durations in component or page CSS.
- Do use the semantic colour tokens. Don't use the primitive ramps
  (`--vermillion-*`, `--sumi-*`, `--alabaster-*`, …) directly; they do not
  follow dark mode.
- Don't convey state by colour alone. Error inputs use `aria-invalid="true"`;
  status components keep their icon and title.
- Don't remove the focus ring (`--color-ring`). Replace it only with an equally
  visible indicator.
- Don't use vermillion for warnings or errors, and don't use indigo for info.
- Don't add shadows to popovers, menus, or tooltips.
- Don't override the colours of a seasonal theme beyond the `--color-theme-*`
  ramp.
- Do keep text at `foreground` or `foreground-muted` for anything smaller than
  large text.
