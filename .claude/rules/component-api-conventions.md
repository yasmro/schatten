# Component API Conventions

## Overview

This document is the **source of truth** for the public prop API shape of every
`lv1` / `lv2` component. It locks down naming, types, and the matrix of valid
values per component, so that:

- AI coding assistants do not invent variants that don't exist
  (`<Button variant="success">` is not a thing; `<Badge variant="primary">` is
  not a thing either — each component subscribes to one of two patterns
  described below).
- Components stay predictable: once a developer learns the vocabulary in one
  component, the same vocabulary applies to every component in its pattern.
- Breaking changes are intentional and one-shot, not slow drift.

The implementation work that brings every component into compliance is tracked
in [#108](https://github.com/yasmro/schatten/issues/108) (v0.7.0). The scope
of that work is mostly the **state-component rename** (`treatment` →
`appearance`, `default` → `neutral` / `accent`); `Button` requires no
significant change.

## Two patterns

The Schatten variant system has **two distinct patterns**, and every
component picks exactly one. Mixing them in a single component is forbidden.

| Pattern | Used by | Shape | Rationale |
|---|---|---|---|
| **A. Role-based (single-axis)** | Action components — `Button`. | `variant` only. Each value names a complete role (color × shape baked together). | Action components have a small, well-known set of UX roles ("primary", "destructive", "link"). Decomposing them into color × shape produces nonsense combinations (`destructive + link`?) and worsens ergonomics for the common case. shadcn/ui — the project base — also keeps Button single-axis. |
| **B. Tone × Shape (two-axis)** | State / notification components — `Badge`, `Callout`, `Toast`. | `variant` (tone) × `appearance` (shape). Each axis is meaningful in isolation. | Components that signal *state* genuinely need both axes: an "error solid Toast" and an "error subtle Callout" both exist, with the same meaning but different visual weight. Naming each pair (e.g. `error-solid`, `error-subtle`) would explode the vocabulary. Pattern B has **no brand-accent variant** — non-state surfaces all go through `neutral`. |

**How to choose a pattern when designing a new component.** Ask:
"Do I want a user to dial color independently of visual weight?"

- **No** — the component has a few UX roles each with their own look. → Pattern A.
- **Yes** — the same color can appear at multiple weights, and the same weight at multiple colors. → Pattern B.

Form components (`Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`)
sit outside both patterns: they have no `variant` at all (always neutral),
and error state is communicated via the `isError` boolean. `Text` is also
out-of-pattern — it re-uses `variant` for typography role (`body | label |
heading`), the **only** approved deviation from these conventions.

## Pattern A — Role-based (single-axis)

For action components, `variant` is a single enum where each value names a
**role** — i.e. a (color × shape) preset that a UX role-name like "primary"
or "destructive" already implies.

### Button vocabulary

| `variant` | Role | Visual |
|---|---|---|
| `primary` *(default)* | Main CTA. | Brand-accent filled. |
| `secondary` | Secondary action. | Neutral outlined. |
| `tertiary` | Low-priority action. | Neutral ghost (no border, transparent bg). |
| `destructive` | Destructive intent (delete, remove). | `destructive-*` filled. |
| `inverted` | Ghost button intended for placement on a saturated surface (e.g. solid `Toast`, banner). | Transparent bg + inverted foreground; hover tints with `current/10`. |
| `link` | Inline text-link styling. | Underline, no padding. |

Rationale notes:
- **`destructive` stays distinct from `error`.** Even though both ultimately
  reference vermillion, `destructive` is an *action's intent*, `error` is
  a *state*. Keeping them as separate names lets us retune them
  independently. See [state-token-guideline](state-token-guideline.md#destructive-vs-error).
- **No `success` / `warning` / `info` variants on Button.** Buttons are
  actions, not state surfaces. State communication belongs on Badge,
  Callout, Toast.
- **No `appearance` prop.** Pattern A doesn't expose `appearance`. If you
  want an outlined-accent button, that's a UX decision that belongs in
  the role vocabulary — propose a new role (`primary-outline`?) via
  issue, don't sneak in a second axis.

### When to add a new role

If a real, recurring UX use case doesn't fit the table above, add a new
role entry rather than reaching for a `appearance` workaround. The roster
should stay small (target ≤ 8 roles) — if it bloats, that's a sign the
component should split into two.

## Pattern B — Tone × Shape (two-axis)

For state / notification components, two orthogonal props:

- `variant` → **tone** (what does this mean?)
- `appearance` → **shape / weight** (how strongly is it presented?)

### Tone vocabulary (`variant`)

| Value | Meaning | Token family |
|---|---|---|
| `neutral` *(default)* | No semantic meaning. The "this is just a chip / banner / toast" baseline. Covers all three appearances; `solid` reuses `--color-solid` (the same token Button primary uses) so visual identity is shared across the "main interactive fill" surfaces. | `foreground` / `border-strong` / `surface-hover` (subtle); `solid` / `solid-foreground` (solid) |
| `success` | Positive state (completed, saved). | `success-*` |
| `error` | Error state (form invalid, request failed). | `error-*` |
| `warning` | Caution state. | `warning-*` |
| `info` | Informational state. | `info-*` |

Tone vocabulary does **not** include `destructive` — Pattern B components
are not actions, so destructive intent doesn't apply.

Tone vocabulary intentionally does **not** include `accent` either —
Pattern B doesn't have a "brand-color but no state" tone. Designers
needing an emphatic non-state surface use `neutral + solid`; brand
expression on Pattern B happens through the theme layer (Mode × Special,
see [theme-architecture](theme-architecture.md)) and through state
variants like `error` (which uses vermillion). Adding an `accent` tone
that routes back to `--color-solid` (or to a brand-named token like
`--color-vermillion`) was considered and rejected because the visual
would have overlapped `neutral + solid` without adding a distinguishable
role (2026-05-17 review).

### Shape vocabulary (`appearance`)

| Value | Description |
|---|---|
| `solid` | Saturated background fill + `*-foreground` text. High visual weight. |
| `outline` | Transparent background + colored border. Medium weight. |
| `subtle` *(default for state surfaces)* | Tinted background (`*-subtle`) + tone-colored text. Low weight. |

The value names align 1:1 with the underlying token suffix — `solid` uses
`base + foreground` (and reaches for `--color-solid` / `bg-solid` in the
neutral case), `subtle` uses `*-subtle + base`, `outline` uses `base` for
border and text. This 1:1 alignment is deliberate: when a developer reads
`appearance="subtle"`, the CSS class they expect to see (`bg-{state}-subtle`)
matches the prop value without translation. Never hard-code primitive
colors; consume semantic tokens. See
[state-token-guideline](state-token-guideline.md).

Pattern B intentionally **does not** include `ghost` or `link` in the
`appearance` vocabulary — those belong to Pattern A (action) and don't make
sense for chips/banners.

## Per-component matrix

The authoritative table of which pattern (and which subset of values) each
component uses.

| Component | Pattern | Supported `variant` | Supported `appearance` | Notes |
|---|---|---|---|---|
| `Button` | A | `primary` · `secondary` · `tertiary` · `destructive` · `inverted` · `link` | — | No `appearance` prop. See Pattern A vocabulary. |
| `Badge` | B | `neutral` · `success` · `error` · `warning` · `info` | `solid` · `outline` · `subtle` | All three shapes meaningful (chip, ring, subtle fill). |
| `Callout` | B | `neutral` · `success` · `error` · `warning` · `info` | `solid` · `subtle` | No `outline` — Callouts need a tinted surface to convey state. |
| `Toast` | B | `neutral` · `success` · `error` · `warning` · `info` | `solid` · `subtle` | Same shape subset as `Callout`. |
| `Spinner` | — | `default` · `inverted` | — | Out of pattern. `default` for ordinary surfaces, `inverted` for use on saturated/colored surfaces (inside a solid Button, on a `*-foreground` background). Kept as a small special case rather than forced into Pattern A/B; revisit only if Spinner gains more color needs. |
| `Icon` | — | (none) | — | Out of pattern. A `lucide-react` wrapper with `size` (`sm`/`md`/`lg`) + a `color` prop — no `variant`/`appearance`. `color` reuses `Text`'s vocabulary; see the `color` row in Common props. |
| `Avatar` | — | (none) | — | Out of pattern. A `@radix-ui/react-avatar` wrapper with `size` (`sm`/`md`/`lg`) only — no `variant`/`appearance`. Flat API (`src` / `alt` / `fallback` as a `string` / `delayMs`) over the three Radix parts; the sanctioned flat-over-multi-part-Radix exception, see [component-architecture §2](component-architecture.md#2-compound-vs-flat). Circle shape fixed in v1. Also takes `status` (`online` / `away` / `busy` / `offline`) and `statusLabel`: an out-of-pattern single axis for a presence dot, not a `variant`. Pass them together, but the type does not enforce it: both are plain optional so `AvatarProps` stays an `interface` (a union would break `extends`, `Omit` and `{...props}` spreads, which is a major change), and a missing or blank `statusLabel` warns outside production and hides the dot from assistive technology. Each value has its own shape, so colour is not the only signal. |
| `Card` | — | `filled` · `plain` | — | Out of pattern. A surface container; `variant` toggles the background: `filled` (default — `surface` fill + `--shadow-card`) / `plain` (transparent, no fill or shadow, border only — for nested / low-emphasis grouping). Single axis like `Spinner`; no role and no state tone, so neither Pattern A nor B. No `appearance`. See #429. |
| `CellGroup` | — | `framed` · `unframed` | — | Out of pattern. A compound (`CellGroup` + `CellGroupItem`) over native elements, with no role of its own, no state tone and no `size` / `appearance`. `variant` is the outer frame only, as on `Card`: `framed` (default) / `unframed` (dividers only, for use inside a Card). Other axes: `direction` (`column` default / `row`, which wraps) and `labelPosition` (`top` default / `bottom`; visual order only, the label stays first in the DOM). `as` is a closed set `div` / `ul` / `ol` / `dl` and decides the elements of the items, which take no `as`. `CellGroupItem` takes `label` + `value` (both or neither, so the props are a `type`), `badge` (a `ReactNode` shown at the top right) and `children`. No `asChild`. See #853. |
| `Code` | — | (none) | — | Out of pattern. An inline word in a monospace face (`<code>`), with no `variant` / `appearance` / `size`: the colour and size follow the surrounding text (0.9375em). No `asChild` (use `codeVariants()`). Not a code block. See #865. |
| `Progress` | — | (none) | — | Out of pattern. A native `<progress>` (no Radix) with one single axis, `size` (`sm`/`md`/`lg`, 4 / 8 / 12px thick) — no `variant` / `appearance`, so no success / error colour: the amount is carried by the length, not by colour. `value` is a number or `null` / omitted for indeterminate (`value` clamps to `0`–`max`), `max` defaults to `100`. It shows no value text; the consumer adds a `<label>` and passes `aria-valuetext` to change the announcement. It reads no `FieldContext`: it submits nothing. The accessible name comes from `aria-label` / `aria-labelledby` / `<label htmlFor>`, and development warns when none is given (axe does not report a nameless native `<progress>`). |
| `Tag` | — | (none) | — | Out of pattern. A removable label for a value the user adds and removes, not a state surface, so it has no `variant` / `appearance`: always neutral. One single axis, `size` (`sm`/`md`/`lg`). `icon` (`LucideIcon`) is shown before the label. `onRemove` renders the remove button, and only then. `removeButtonProps` passes attributes such as `tabIndex` to it (#837). `removeLabel` replaces the whole accessible name of that button, which is "Remove" + the label by default. `disabled` dims the tag and disables the button. It is not `Badge`: `Badge` is a static marker for a state the system reports (Pattern B); `Tag` is a value the user added and can remove. When unsure, ask: "can the user take it away?" Yes → `Tag`; it describes the state of a thing → `Badge`. Never put a remove button on `Badge`, and never give `Tag` a state colour. Tag has square corners and no fill, only a border (`background-color: transparent`), while `Badge` is a pill with a fill, so the two read as different things side by side, and a Tag does not take the white surface of a Secondary `Button`. No `asChild`. Inside the field of `TagsInput` / `MultiSelect` it has a faint fill and no border, set by that field's CSS, not by a prop. See #835. |
| `TagsInput` | — | (none — always neutral) | — | Form control, no `variant` / `appearance`. One single axis, `size` (`sm`/`md`/`lg`), also passed to the `Tag`s inside. Error state via `isError`. The value is a `string[]` (`value` / `defaultValue` / `onValueChange`, the `Select` / `Combobox` names); the typed text is internal and has no prop yet (`inputValue` would be a `minor`). `delimiters` (default `[',']`; Enter always adds), `maxTags`, `allowDuplicates`, `validate` and `onReject` (reason `'duplicate' \| 'max' \| 'invalid'`) decide what is added; `addOnBlur` (default `true`) adds the typed text on blur. A refused word stays in the input (several from a paste are joined by the first delimiter, or `, ` when there is none) and is not retried until Enter, blur or another delimiter (#863). `labels` replaces the English wording read out by assistive technology (a `Partial` of five functions), as on `DatePicker`. `name` submits one entry per tag, not one joined string. `ref` and `...rest` go to the input and `className` to the field, as on `Input`. `readOnly` shows the tags without remove buttons. The remove buttons are in the Tab order and focus returns to the input after a removal; Enter with an empty input is not cancelled. Not a `Combobox`: it suggests nothing (a suggesting field is `MultiSelect` with `creatable`, #837). No `asChild`. See #836. |
| `MultiSelect` | — | (none — always neutral) | — | Form control and compound over a Radix Popover with a self-built listbox, no `variant` / `appearance`. One single axis on `MultiSelectTrigger`, `size` (`sm`/`md`/`lg`), also passed to the `Tag`s. Error state via `isError`. The value is a `string[]`; `filter` / `onSearchChange` / `name` / `required` mean what they do on `Combobox`, and `max` makes the unselected options unavailable. `name` submits one entry per value. The trigger also takes `placeholder` (`string`), `searchable`, `clearable` and `labels`; `ref` and `...rest` go to the field `<div>`, while `id` / `aria-label` / `aria-labelledby` / `aria-describedby` go to the input. The panel stays open while picking. There is no `MultiCombobox`: `searchable` covers it. The tags' remove buttons are not in the Tab order. See #837. |
| `Box` | — | (none) | — | Out of pattern. A padding container with no `variant` / `appearance` / `size`; no role of its own. Props: `padding` / `paddingX` / `paddingY` (spacing steps `0 \| 1 \| 2 \| 3 \| 4 \| 6 \| 8 \| 12 \| 16`, the `--spacing-<step>` token of the same number) and `as` (a closed set: `div` / `span` / `section` / `article` / `aside` / `nav` / `ul` / `ol`, default `div`; ADR-0009 carved-exception conditions). A prop that is not given emits no class. No `asChild` (use `boxVariants()`). On `as="ul"` / `"ol"` the consumer passes `role="list"`. See [ADR-0011](../../docs/decisions/ADR-0011-layout-primitives.md). |
| `Flex` | — | (none) | — | Out of pattern, same shape as `Box`. Props: `direction` (`row` default / `column`; no reverse, to keep the visual order equal to the DOM and focus order), `wrap`, `inline` (booleans, default `false`), `gap` (spacing step), `align` (`start` / `center` / `end` / `stretch` / `baseline` — CSS `align-items`) and `justify` (`start` / `center` / `end` / `between` — CSS `justify-content`), `as`. `align` here is **not** `Text`'s `align` (`text-align`); TSDoc says so, as `EmptyState`'s `align` does. |
| `Grid` | — | (none) | — | Out of pattern, same shape as `Box`. Props: `columns` (`1` / `2` / `3` / `4` / `6` / `12`), `autoFit` (`sm` 12rem / `md` 16rem / `lg` 20rem / `xl` 28rem — as many columns of at least that width as fit; wins over `columns`; the only responsive prop, no breakpoints), `gap` (spacing step), `align` (`start` / `center` / `end` / `stretch` — CSS `align-items`), `as`. |
| `EmptyState` (lv2) | — | (none) | — | Out of pattern. No tone — an empty state is not a state surface, so neither pattern fits. Two single axes: `size` (`sm`/`md`/`lg`) scales the whole composition, and `align` (`center`/`start`) places the column. `align` deliberately differs from `Text`'s `left`/`center`/`right`: `Text` sets `text-align` on one element, while this places a whole column, and `start` keeps its meaning in RTL. Also takes `headingLevel` (`1`–`6`, default `2`) — see [lv2-composition-guideline §4.5](lv2-composition-guideline.md#45-accessibility). |
| `AvatarGroup` (lv2) | — | (none) | — | Out of pattern. No tone — a group of avatars is not a state surface. One single axis: `size` (`sm`/`md`/`lg`) goes to every `Avatar` in the group, the "+N" chip included, and decides how far they overlap. Input is an `items` array (`name` / `src` / `fallback`), not children, so `size` and the folded count need no context or `cloneElement`. `max` counts avatars, not the chip. `overflowLabel` and `formatCount` replace the English defaults. The root is `role="group"` and takes its name from `aria-label` / `aria-labelledby`. See [lv2-composition-guideline §4](lv2-composition-guideline.md#4-api-shape). |
| `PageHeader` (lv2) | — | (none) | — | Out of pattern. No tone — a page header is not a state surface. One single axis: `size` (`sm`/`md`/`lg`) scales the title, the description and the spacing. Takes `headingLevel` (`1`–`6`, default `1`, the page title) — see [lv2-composition-guideline §4.5](lv2-composition-guideline.md#45-accessibility). Slots: `actions` and `breadcrumb`; no `border` prop, the page adds its own divider through `className`. |
| `Backdrop` (own entry, not lv1 / lv2) | — | `soft` · `vivid` | — | Out of pattern. A decorative animated background, not a component with a role or a tone: `variant` picks how the season's four colours are laid out. Also takes `duration` (seconds per loop, at least 6), `paused` / `defaultPaused` / `onPausedChange`, `showPauseButton` (default `true`) and `labels`. No `size`, `asChild` or `as`. See #878. |
| `Input` · `Textarea` · `Select` · `Combobox` · `Checkbox` · `Radio` · `Switch` | — | (none — always neutral) | — | Error state via the `isError` prop, not `variant`. |
| `DateCalendar` · `DateRangeCalendar` | — | (none — always neutral) | — | Form controls with no `size` axis: the cell size defaults to 2.25rem. Error state via `isError`. Values are `DateValue` strings (`YYYY-MM-DD`), never `Date` (a time zone would shift the day); a `string` from outside goes through `isDateValue` from `@yasmro/schatten/date`, which also converts to and from `Date`. Two components rather than a `mode` prop, because the value types differ (#567). `getDayInfo` adds to single days; its `description` is required, because the day button's `aria-label` hides `content` and a color says nothing to a screen reader. `--st-date-calendar-cell-size` changes the cell size (#595); for a picker, set it on `:root` or `.st-date-picker-panel`, since the panel is portaled. `.st-calendar` is deliberately not used: `EventCalendar` is the reserved name for a future schedule view. |
| `ConfirmDialog` (lv2) | A (action subset) | `primary` · `destructive` | — | The confirm button's role, taken from `Dialog`'s `actionButton.variant` — intent of an action, so `destructive`, not Pattern B `error`. No `appearance`, no `size`. Flat curated props (`title` / `description` / `confirmLabel` / `cancelLabel`), no `children` and no slot. State it owns: the pending state of an async `onConfirm`, so there is no `isLoading` prop, and the failure of it: `errorMessage` (a `string`, not a slot) is shown inside the dialog as `role="alert"` and cleared on retry, success or close. Focus starts on Cancel, a frozen rule and not a prop. See [lv2-composition-guideline §4](lv2-composition-guideline.md#4-api-shape). |
| `DatePicker` · `DateRangePicker` (lv2) | — | (none — always neutral) | — | Form controls, like the calendars they compose. `size` (`sm`/`md`/`lg`) goes to the inputs and the calendar button. Error state via `isError`. Values are ISO strings; a range submits through `startName` / `endName`, not one derived `name`. `granularity` (`day`/`minute`) is an out-of-pattern single axis, not a separate `DateTimePicker`: the value stays a string, `YYYY-MM-DDTHH:mm` at `minute`, the format of `datetime-local`, and the input stays one `YYYY-MM-DD HH:mm` text with the time input in the panel. `min` / `max` take the format of the value. The types follow `granularity`: the props are a union on it, `DateValue` by default and `DateTimeValue` at `minute`, so the props are a `type`, not an `interface`. |
| `Text` | (exception) | re-used for typography role: `body` \| `label` \| `heading` | — | Typography is structural, not chrome — color lives on a separate `color` prop. The **only** approved re-use of the `variant` prop name with different semantics. |
| `DropdownMenuItem` | A (menu-item subset) | `default` · `destructive` | — | A menu **item** is an action, not a state surface. It takes a reduced Pattern A vocabulary: `default` (the resting action, no extra modifier) and `destructive` (delete/remove intent, → `--color-destructive`, mirroring `Button`'s `destructive`). No `appearance` prop. `default` is the menu-item resting role and does **not** reintroduce the removed Pattern B `default` tone. Other DropdownMenu parts (`Content` / `CheckboxItem` / `RadioItem` / `Label` / `Separator` / `Sub*`, including `SubTrigger`) carry no `variant`. |
| `Tooltip` · `Dialog` · `Separator` · `Field` · `FieldSet` | — | n/a — no color variants by design | — | Tooltip/Dialog are surfaces; Separator/Field/FieldSet are layout. |
| `Breadcrumb` | — | (none) | — | Out of pattern. A compound over native elements (`nav` / `ol` / `li` / `a`, no Radix) with no `variant` / `appearance` / `size`. The separator is drawn by CSS and has no element or prop (#728). A router link takes its look from `breadcrumbLinkVariants()`. |
| `Sidebar` | — | (none) | — | Out of pattern. A compound over native `<nav>` / `<ul>` / `<li>` / `<a>` with no `variant` / `appearance` / `size` (#729). The current page is the native `aria-current="page"` on the link, not a prop; a router link takes `sidebarLinkVariants()`. `SidebarLink` is flat inside the compound: `label` / `icon` props and no `children`, plus one indicator on the right — `notificationCount` (`0` shows nothing) or `hasDot` with a required `dotLabel`; the two cannot be combined. |
| `Accordion` | — | (none) | — | Out of pattern. A compound over `@radix-ui/react-accordion` with no `variant` / `appearance` / `size` — one line-separated style (#47); a boxed style would be an additive single axis. The root's props are a union on `type` (`single` / `multiple`): `value` is a `string` or a `string[]`, and `collapsible` exists only on `single`, so the props are a `type`, not an `interface`. `AccordionTrigger` takes `headingLevel` (`1`–`6`, default `3`). |

If a new component doesn't fit any pattern, **stop and discuss first** —
either it really wants Pattern A (add to the table) or it's signaling that
the component should be decomposed into smaller primitives.

## Removed legacy variants

These names appeared in pre-v0.7.0 components and will be removed by
[#108](https://github.com/yasmro/schatten/issues/108). They must not be
reintroduced.

| Legacy | Replacement | Notes |
|---|---|---|
| `Badge/Callout/Toast variant="default"` | `variant="neutral"` | Pure rename. All `default` callsites map 1:1 to `neutral` regardless of treatment — no visual change. Pattern B has no separate brand-accent tone. |
| `treatment` (prop name) | `appearance` | Across the board. Values (`solid` / `subtle` / `outline`) are unchanged — only the prop name moves. |

The shape values (`solid` / `subtle` / `outline`) are **kept as-is** from
the legacy `treatment` vocabulary — they already align with the semantic
token suffixes (`--color-solid`, `--color-{state}-subtle`) and CSS class
names (`bg-solid`, `bg-{state}-subtle`), so renaming them would only
introduce a translation layer between prop values and tokens.

`Button`'s vocabulary (`primary` / `secondary` / `tertiary` / `destructive` /
`inverted` / `link`) is **kept as-is**. That was the original intent of
single-axis Pattern A: the existing role names are already correct, so
#108's Button scope shrinks to "remove ad-hoc `appearance` mentions in
TSDoc / stories" (none to remove today).

## Common props (across all components)

These prop names and types are reserved and must not be reused with
different semantics in any component.

| Prop | Type | Semantics | Where it applies |
|---|---|---|---|
| `variant` | union — vocabulary depends on the component's pattern | Pattern A: role. Pattern B: tone. | Components that have a variant axis. |
| `appearance` | union (see Pattern B shape vocabulary) | Visual weight / shape. | **Pattern B components only.** Never on Pattern A. |
| `size` | `'sm' \| 'md' \| 'lg'` | Sizing. Always these three; never `xs` / `xl` on chrome (typography has its own scale). Default `'md'`. | Universal where applicable. |
| `isError` | `boolean` | Form-state error indication. | Form components only — `Input`, `Textarea`, `Select`, `Combobox`, `MultiSelect`, `TagsInput`, `Checkbox`, `Radio`, `Switch`, `RadioGroup`. |
| `isLoading` | `boolean` | Async action in flight; component disables itself and shows a spinner. | Action components — `Button`. `Dialog` exposes the same semantics nested as `actionButton.isLoading` / `subActionButton.isLoading`. |
| `disabled` | `boolean` | HTML standard. No `is` prefix. | All interactive components. |
| `readOnly` | `boolean` | HTML standard. No `is` prefix. | Form components that can be displayed without editing. |
| `required` | `boolean` | HTML standard. No `is` prefix. Inside a `<Field required>`, the field's `required` propagates to the control as `aria-required` (announce-only — it does **not** enable native validation; form-submission blocking comes only from a `required` prop set directly on the control). See [field-context-guideline](field-context-guideline.md#required-propagation-via-aria-required-announce-only). `Field` also takes `requiredLabel` / `optionalLabel` badges; a form uses one of the two — see [field-context-guideline](field-context-guideline.md#required-and-optional-indicators-one-convention-per-form). | Form components — `Input` / `Textarea` / `Select` / `Checkbox` / `Switch` / `Radio` (`RadioGroup`), standalone or inside a `<Field>`. |
| `id` | `string` | HTML standard. When inside `<Field>`, the field's `id` wins for label-association components (`Input` / `Textarea` / `Select`). `Checkbox` / `Switch` are the reverse: they take the field's `id` only when the Field label names them, and an `id` prop still wins — see [field-context-guideline](field-context-guideline.md#naming-via-labelid-self-labelled--group-components). |
| `asChild` | `boolean` | Delegates rendering to the child via Radix `Slot`. **Adoption criteria below.** | Public on `Button` only. For "styling on my own element" prefer `*Variants()` — see [asChild vs `*Variants()`](#aschild-vs-variants--which-to-reach-for). |
| `icon` | `LucideIcon` (from `lucide-react`) | A Lucide **icon component** rendered alongside content. Passed as a component, never a name string, so consumer bundles tree-shake icons. The icon vendor is fixed to Lucide; widening to a vendor-agnostic type later is non-breaking. | `Button` / `Badge` / `Tag` (`icon`); `Input` (`iconLeft` / `iconRight`); `Dialog` footer-button slots (`actionButton.icon` / `cancelButton.icon` / `subActionButton.icon`); `DropdownMenuItem` / `DropdownMenuSubTrigger` (`icon` — leading); the standalone `Icon` component (`icon`). |
| `color` | union — the shared `Text` / `Icon` color vocabulary (`default` / `muted` / `subtle` · `error` / `success` / `warning` / `info` · `inverted` / `inverted-muted` / `inverted-subtle` · `vermillion` / `indigo` · `inherit`) | A foreground / state / inverted / brand color token. Distinct from `variant` (role/tone) and `appearance` (weight). | `Text` and `Icon` only — both share one vocabulary. Defaults differ by component: `Text` → `default`, `Icon` → `inherit` (composition-safe, takes the surrounding `currentColor`). |

### Boolean prop naming

- **`is*` prefix** for schatten-specific state booleans: `isError`,
  `isLoading`. These describe a component state we own, where adding the
  prefix makes the flag read clearly as state (`error?: boolean` vs
  `isError?: boolean`).
- **No prefix** for HTML-native attributes: `disabled`, `readOnly`,
  `required`, `checked`, `open`. Matching the HTML name lets developers
  and AI tools rely on prior knowledge.

If a new boolean prop is needed and doesn't map to an HTML attribute,
prefer the `is*` form unless the unprefixed name is unambiguous and
idiomatic in React (e.g. `multiline`, not `isMultiline`).

## `asChild` adoption criteria

`asChild` (Radix `Slot`) lets a component delegate its rendering to its
child, merging props onto the child element. It is powerful but introduces
an invisible API contract: every consumer needs to remember which props
are *forwarded* and which are *consumed* by the wrapper.

Adopt `asChild` **only** when the component satisfies all three:

1. **There is a real reason to render as a different element.** The most
   common case is a `<Button>` that should actually be a Next.js `<Link>`
   or an `<a>` for accessibility / SEO — the *behavior* is button-like
   but the *element* must be an anchor. Without this need, `asChild` is
   just ceremony.
2. **The component's internal state does not break when the element
   changes.** A component that injects a `<Spinner>` overlay or renders
   multiple children internally (icon + label + spinner) **must**
   disable `asChild` features that don't compose — see how
   [`Button.tsx`](../../src/components/lv1/Button/Button.tsx) ignores
   `isLoading` when `asChild` is true and emits a `console.warn` to tell
   the developer.
3. **The component is a leaf-ish primitive.** `asChild` on structural /
   container components (a Field, a Dialog body) tends to break layout
   assumptions. Keep it on small primitives (`Button`).

Components that expose `asChild` as **public, consumer-facing API**:
`Button` only.

`Text` exposed `asChild` before v0.11.0 but no longer does — its
polymorphism is covered by `as` (a closed enum of semantic tags) and
`textVariants()` (an arbitrary element), so `asChild` was redundant. See
[asChild vs `*Variants()` — which to reach for](#aschild-vs-variants--which-to-reach-for)
below.

Components that use `asChild` **internally but do not expose it** (the
prop is not part of their public type, so a consumer cannot pass it):

- `Tooltip.Trigger` — hides `asChild` via `Omit<…, 'asChild'>` and decides
  internally from `isTextOnly` (string child → Radix renders its own
  `<button>`; element child → `asChild` is set for you). The consumer never
  passes `asChild`.
- `Dialog` — has no public `Trigger` / `Close` export at all (it is a
  curated-props component driven by controlled `isOpen` / `onOpenChange`).
  The `DialogPrimitive.Close asChild` usage inside it is implementation
  detail.
- `Select.Trigger` — does **not** expose `asChild` (the prop is excluded
  via `Omit<…, 'size' | 'asChild'>`). `Select` triggers are form controls
  and fall under the hard exclusion below.

**Do not** add `asChild` to: `Input`, `Textarea`, `Select` trigger,
`Checkbox`, `Radio`, `Switch`, `Badge`, `Callout`, `Toast` — none of them
need to render as a non-default element, and Radix Slot composition with
form-control internals is a footgun.

### asChild vs `*Variants()` — which to reach for

Both `asChild` and the exported CVA functions (`buttonVariants()` /
`textVariants()`) let a consumer apply Schatten styling to a non-default
element. They are **not** interchangeable — they hand the consumer
different things:

| | `asChild` (Radix `Slot`) | `*Variants()` (class function) |
|---|---|---|
| What the consumer gets | Button's resolved `className` **plus its forwarded props** (`onClick`, `type`, `data-*`, `ref`, …) merged onto a **single child** element via Slot — the child *becomes* the button | **Only the class string** |
| Context | React only (Slot is a React construct) | Any context — server-rendered HTML, email, framework `<Link>` |
| Typing | Schatten merges props onto the child (the child's own props are partly shadowed) | The consumer's element keeps its **own native typing**, no prop-forwarding ambiguity |
| Reach for it when | "Make this element **behave as** the Button — forward its events / ref / class onto my element" (the shadcn idiom) | "Put the Button **look** on my own element, nothing else" |

**Important — `asChild` does not project Button's inner content.** In
`asChild` mode Button renders **only `children`**; its `icon` and
`isLoading` are *not* rendered (see the `asChild` branch in
[`Button.tsx`](../../src/components/lv1/Button/Button.tsx) — it returns
`<Comp …>{children}</Comp>` with no icon slot or spinner overlay). So
`asChild` is "make my element a button-styled, button-behaving element,"
**not** "render Button's internals onto my element." If you want an icon,
author it inside your child yourself.

The framework-`<Link>` case is the canonical fork, and **both answers are
valid depending on intent**:

```tsx
// Want events / ref / class forwarded onto the Link (shadcn idiom):
<Button asChild><NextLink href="/docs">Docs</NextLink></Button>

// Want only the visual skin — fully-typed Link, no prop-forwarding:
<NextLink href="/docs" className={buttonVariants({ variant: 'primary' })}>Docs</NextLink>
```

The two outputs are nearly identical DOM (`<a class="st-btn st-btn--primary …">`);
the difference is that `asChild` *also* forwards Button's props / ref onto
the child, whereas `*Variants()` hands back only the string and leaves the
element entirely to the consumer. The one-line rule: **want prop / event /
ref forwarding onto your element → `asChild`; want only the classes →
`*Variants()`.** This is also why new lv1s default to *not* exposing
`asChild` — see
[component-architecture.md §3](component-architecture.md#3-aschild--no-new-lv1-additions).

## TSDoc on Props

Every public prop on the `Props` interface MUST carry a TSDoc comment
(`/** ... */`). TSDoc is the source of truth — Storybook
`argTypes.description` mirrors it. For full guidance see
[storybook-guideline](storybook-guideline.md#tsdoc-on-props-source-of-truth).

For `variant` (both patterns) and `appearance` (Pattern B), list each
option's purpose with a bullet list inside the TSDoc, and add `@default`
matching the CVA `defaultVariants` value.

## Defaults

| Prop | Default |
|---|---|
| `variant` (Pattern A — Button) | `'primary'`. |
| `variant` (Pattern B — Badge/Callout/Toast) | `'neutral'`. |
| `appearance` (Pattern B) | `'subtle'` for state surfaces (Callout, Toast). `Badge` also defaults to `'subtle'` (current behavior). |
| `size` | `'md'`. |
| `isError`, `isLoading`, `disabled`, `readOnly`, `required` | `false`. |

Defaults are encoded in the CVA `defaultVariants` for visual props, and
in the destructuring default of the React component for booleans. Keep
the two in sync — when you change the CVA default, update the
component's destructuring default in the same commit.

## When adding a new component

1. **Pick a pattern first.** Run the "does color move independently of
   weight?" test from the *Two patterns* section. Document the decision
   in the component's TSDoc header.
2. **Look up vocabularies, don't invent.** For Pattern A: re-use existing
   roles where possible (`primary` / `secondary` / …). For Pattern B:
   use the canonical tone (`neutral` / `success` / `error` / `warning` /
   `info`) and shape (`solid` / `subtle` / `outline`) vocabularies.
   **Subsetting is encouraged; extending requires discussion.**
3. **Reuse existing tokens.** Never reach for primitive scales — go
   through semantic tokens (`bg-error`, `text-error-foreground`, …). See
   [state-token-guideline](state-token-guideline.md).
4. **Reuse existing common-prop names.** `size` is `'sm' | 'md' | 'lg'`,
   not `'small' | 'medium' | 'large'`. Boolean error is `isError`, not
   `error`.
5. **Write the Props interface with TSDoc first.** Storybook `argTypes`,
   tests, and stories all hang off the same prop names — getting them
   right the first time saves churn.
6. **Add stories per the [storybook-guideline](storybook-guideline.md).**
   Always include a `Playground` story; group the rest by prop axis
   (`AllVariants` for Pattern A; `Variants`, `Appearances`, `Combinations`
   for Pattern B).
7. **If the new component genuinely needs vocabulary not in this
   document** (e.g. a `pulse` shape for an animated badge), update this
   document in the same PR. Don't introduce dialect.
