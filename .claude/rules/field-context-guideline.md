# Field Context Guideline

## Overview

The `FieldContext` (`src/contexts/field.ts`) provides form field state to child components. This enables consistent error handling, disabled states, and accessibility across form components.

## Context Values

```typescript
interface FieldContextValue {
  id: string           // Generated id for label association
  labelId?: string     // Id of the Field-rendered <label> (undefined when Field has no label)
  isError: boolean     // Error state
  disabled: boolean    // Disabled state
  required: boolean    // Required state — consumed as aria-required (announce-only)
  describedBy?: string // aria-describedby value (description/error ids)
}
```

## Component Integration Patterns

### Components WITHOUT internal labels (Input, Textarea, Select)

These components should use the Field's `id` for label association:

```typescript
const field = useFieldContext()
const id = field?.id ?? idProp ?? autoId
const isError = field?.isError || isErrorProp
const disabled = field?.disabled || disabledProp
const ariaDescribedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
```

### Components WITH internal labels (Checkbox, Switch, Radio)

These components have their own `<label>` and need unique ids per instance. They take `field?.id` only when the Field label is what names them, for `Checkbox` and `Switch`:

```typescript
const field = useFieldContext()
const isError = field?.isError || isErrorProp
const disabled = field?.disabled || disabledProp
const ariaDescribedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
// When no own `label` (and no explicit naming) is given, the Field-rendered
// label names the control via aria-labelledby — see "Naming via labelId".
const ariaLabelledBy =
  ariaLabelledByProp ?? (label || props['aria-label'] ? undefined : field?.labelId)
// The label that names the control is also the label that activates it.
const isNamedByField = ariaLabelledBy !== undefined && ariaLabelledBy === field?.labelId
const id = idProp ?? (isNamedByField ? field?.id : undefined) ?? autoId
```

`Radio` never takes `field?.id`: the Field label names its `RadioGroup`, not one item.

### Group components (RadioGroup)

Group components should consume Field context at the group level and provide their own internal context for child items:

```typescript
const field = useFieldContext()
const isError = field?.isError || isErrorProp
const disabled = field?.disabled || disabledProp
const ariaDescribedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
// Do NOT use field?.id - RadioGroup doesn't need label association.
// The group IS named by the Field label, via aria-labelledby — a
// role="radiogroup" div cannot be reached by htmlFor.
const ariaLabelledBy =
  ariaLabelledByProp ?? (props['aria-label'] ? undefined : field?.labelId)
```

## Required propagation via `aria-required` (announce-only)

`Field.required` propagates to the wrapped control as `aria-required`,
mirroring `isError → aria-invalid`. It is **announce-only**: it adds the
ARIA flag so assistive tech announces "required", but it does **not** enable
native validation. Native form-submission blocking (`<input required>`, the
Radix hidden input) comes **only** from a `required` prop set directly on the
control — Field never enables it. (Same philosophy as `isError`, which sets
`aria-invalid` but never forces native `:invalid`.)

Because of that split, **no control destructures `required`** — a direct
`required` prop keeps flowing through `...props` to the native element / Radix
Root (so native validation is preserved). The field-derived value is wired
separately, with **two idioms depending on the control's substrate**:

### native controls (Input, Textarea)

A native `<input required>` already maps to the implicit ARIA required state,
so a plain `|| undefined` next to `aria-invalid` is safe:

```tsx
aria-invalid={isError || undefined}
aria-required={field?.required || undefined}   // omitted when falsy
{...props}                                       // direct required → native
```

### Radix controls (Checkbox, Switch, RadioGroup, Select trigger) — conditional injection

Radix's Checkbox / Switch / RadioGroup / Select **set their own
`aria-required` from the `required` (/ `context.required`) prop and then spread
consumer props *after* it**. That means a consumer-supplied
`aria-required={undefined}` would **overwrite** (clobber) Radix's correct
value. So these controls must **never emit `undefined`** — inject the attribute
only when the field provides it:

```tsx
aria-invalid={isError || undefined}
{...(field?.required ? { 'aria-required': true } : null)}   // never undefined
{...props}                                                   // direct required → Radix
```

Worked example (Checkbox; the other three behave identically):

| markup | field.required | direct `required` | injected | Radix's own | final `aria-required` | native validation |
|---|---|---|---|---|---|---|
| `<Checkbox required>` | — | true | nothing | `true` | **true** (Radix kept) | yes |
| `<Field required><Checkbox/>` | true | — | `true` | false | **true** | no (announce-only) |
| `<Field required={false}><Checkbox required/>` | false | true | nothing | `true` | **true** (not clobbered) | yes |
| `<Checkbox/>` | false | — | nothing | false | omitted | no |

The naive `aria-required={field?.required || undefined}` form (used for native
controls) would fail rows 1 and 3 on a Radix control — the injected `undefined`
clobbers Radix's `true`. A regression-guard unit test pins this for all four
Radix controls. **Do not "unify" the two idioms onto the naive form.**

`RadioGroup` wires `aria-required` at the **group root only** (the
`role="radiogroup"` element); individual `Radio` items never carry it —
`required` is a group-level concept. `Select` has no native `required` on the
trigger button; its standalone path is `<Select required>` on the Root, which
Radix reflects onto the combobox via `context.required`.

## Required and optional indicators (one convention per form)

`Field` can show whether a field is required through `requiredLabel` or
`optionalLabel`. These are visual aids. A form uses **one convention**, never
both.

- **Pick one per form.** Either mark the required fields (`required` +
  `requiredLabel`) or mark the optional fields (`optionalLabel`). Do not mix them
  in the same form: a reader could not tell whether an unmarked field is required
  or optional.
- **Mark the smaller group.** In a form where most fields are required, put
  `optionalLabel` on the few optional ones. In a form where most are optional, put
  `required` + `requiredLabel` on the few required ones.
- **The wording comes from the caller.** `requiredLabel` and `optionalLabel` take
  a `string` (`"必須"` / `"Required"` / `"任意"` / `"Optional"`). `Field` embeds
  no wording, so the language and the term stay under the product's control.
- **`required` wins.** When `required` is true, `optionalLabel` is not shown, so
  one field never shows both badges. Without `requiredLabel`, a required field
  shows the `*`, as before.
- **An empty label counts as not given.** `''` and `undefined` are "not given": an
  empty `requiredLabel` on a required field falls back to the `*`, and an empty
  `optionalLabel` shows nothing. Both props are text only (`string`); widening to
  `ReactNode` later is backward compatible.
- **The badges are visual only; the `*` is part of the name.** The badges
  (`requiredLabel` / `optionalLabel`) are `aria-hidden` and sit outside the
  `<label>`, so they are not part of the accessible name. The `*` stays inside the
  `<label>` and is not hidden, so it is part of the name ("Email*"), as before.
  Assistive technology learns that a field is required from `aria-required`
  ([above](#required-propagation-via-aria-required-announce-only)). An optional
  field announces nothing extra of its own; in the optional convention, the
  required fields are announced through the control's own `required` (next item).
- **In the optional convention, put `required` on the control, not on `Field`.**
  `Field`'s `required` shows the `*`, which the optional convention does not want
  on the required fields. Without it the control gets no `aria-required` from the
  Field, and "required" would not reach assistive technology. Set `required`
  directly on the control instead (`<Input required>`, `<Select required>`,
  `<Checkbox required>`). That sets `aria-required` (Radix controls set their
  equivalent) **and** turns on native validation. The two differ: `Field`'s
  `required` is announce-only and never enables validation, while the control's own
  `required` does both. The optional fields carry only `optionalLabel`.
- **`DateCalendar` / `DateRangeCalendar` cannot carry `aria-required`.** Their
  root is `role="group"` and their table is `role="grid"`, and ARIA does not
  allow `aria-required` on either. The `*` is part of the group's name through the
  Field label, so it still reaches assistive technology. A `requiredLabel` badge is
  `aria-hidden` and not in the name: when you use the badge on a calendar, pass the
  required wording yourself through `aria-describedby`. The lv2 pickers carry
  `aria-required` on their inputs, so they need nothing extra.
- **No `requiredLabel` is not an "optional" mark.** A field without `required` and
  without `optionalLabel` shows nothing. Use `optionalLabel` to mark optional
  fields.

## Naming via `labelId` (self-labelled / group components)

`Field` renders its `<label>` with `id={labelId}` and exposes that id through
context. This closes the gap where `<Field label="…"><Switch /></Field>` left
the Switch unnamed: a self-labelled control keeps a per-instance id, so the
Field label's `htmlFor` alone did not reach it (axe `button-name`, found in
#345).

| Consumer | When `field?.labelId` is applied |
|---|---|
| `Checkbox` / `Switch` | Only when the component has **no own `label`** and the consumer passed neither `aria-label` nor `aria-labelledby` |
| `RadioGroup` | At the group root, unless the consumer passed `aria-label` / `aria-labelledby` (items keep their own labels) |
| `DateCalendar` / `DateRangeCalendar` | At the `role="group"` root, same rule as `RadioGroup`. `Field.required` is **not** wired: `aria-required` is not allowed on `group` / `grid` (ARIA 1.2; axe `aria-allowed-attr`), and the calendar submits no value of its own. The `*` reaches the name through the Field label; a `requiredLabel` badge does not, so pass the wording with `aria-describedby` (see [Required and optional indicators](#required-and-optional-indicators-one-convention-per-form)). The lv2 pickers (#568) carry it on their inputs |
| `Input` / `Textarea` / `Select` / `Combobox` | Never — they consume `field.id` and are named natively via `htmlFor` |
| `MultiSelect` | On the tag list, the panel and the listbox: the input consumes `field.id` and is named via `htmlFor`. The panel is not named through the input, because a `combobox` referenced by `aria-labelledby` lends its value |
| `TagsInput` | Only on its tag list (`<ul role="list">`): the input consumes `field.id` and is named via `htmlFor`, and the list takes `aria-labelledby={field.labelId}` so it reads "Keywords, list, 3 items". The field's `<div>` has no name |
| `DatePicker` (lv2) | Never — its inner `Input` consumes `field.id`, like a bare `Input` |
| `DateRangePicker` (lv2) | At the `role="group"` root, same rule as `RadioGroup`. See [Range input](#range-input-two-inputs-in-one-group) |

Precedence (per component-architecture §5): explicit `aria-label` /
`aria-labelledby` prop > own `label` prop > `field?.labelId`.

`Checkbox` / `Switch` resolve `id` from the same decision: when `field?.labelId`
is applied they take `field.id`, so the Field label both names the control and
activates it. An explicit `id` prop still wins, and then the Field label names
the control without activating it. That order is the reverse of `Input`, where
`field.id` wins: a Checkbox's `id` has always been honoured, and dropping it
would break consumers who rely on it.

A Field `description` is not a `<label>`, so clicking it neither toggles a
Checkbox / Switch nor focuses an Input — see
[Description is not a label](#description-is-not-a-label).

### Known limitations (accepted, documented)

- **Multiple bare controls share the name and the id.** Field is a wrapper
  around a single form input; several label-less Checkboxes inside one Field
  get the same accessible name and the same duplicate `id`, and a click on the
  Field label reaches only the first. Give each its own `label` / `aria-label`
  instead.
- **A bare control ahead of another control takes its label.** In
  `<Field label="Email"><Checkbox /><Input /></Field>` both get `field.id`, and
  a `<label for>` resolves to the first match in document order, so the `Input`
  loses its name (the same goes for `Select`, and `DatePicker` falls back to its
  placeholder) and the label toggles the Checkbox instead of focusing the input.
  axe does not report it, so `Field` warns through `console.warn` outside
  production when one id lands on more than one element.

## Range input (two inputs in one group)

A control with two inputs cannot take `field.id`: one `<label htmlFor>` reaches
one element, and `Input` would put the same id on both. `DateRangePicker` (#568)
is the pattern:

```tsx
const field = useFieldContext()
const isError = field?.isError || isErrorProp
const disabled = field?.disabled || disabledProp || false
const ariaDescribedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
const ariaLabelledBy = ariaLabelledByProp ?? (ariaLabel ? undefined : field?.labelId)

<div role="group" aria-label={ariaLabel} aria-labelledby={ariaLabelledBy}>
  {/* Input reads Field first, so it has to be cut off from it. */}
  <FieldContext.Provider value={null}>
    <Input aria-label="Start date" disabled={disabled} aria-describedby={ariaDescribedBy}
      aria-required={field?.required || undefined} aria-invalid={isError || undefined} />
    <Input aria-label="End date" … />
  </FieldContext.Provider>
</div>
```

- **The group is named, each input is named on its own.** The Field label names
  the group; "Start date" / "End date" name the inputs.
- **`aria-required`, `aria-invalid` and `aria-describedby` go on each input.**
  `aria-required` is not allowed on `group`, and a description on the group is
  not read when focus lands on an input.
- **Clicking the Field label does nothing.** `htmlFor` points at `field.id`,
  which neither input takes.
- **`value={null}` is a reset, not a new context.** See
  [lv2-composition-guideline §4.4](lv2-composition-guideline.md#44-field-context).

## Accessibility Patterns

### Description is not a label

The description is a `<div>` linked to the control by `aria-describedby` only:

```tsx
{description && (
  <div id={descriptionId} className="st-field__description">
    {description}
  </div>
)}
```

- **Not a `<label htmlFor>`.** A control with two `<label for>` elements takes
  both into its accessible name, so the description was read twice — once in
  the name ("Email Used when you sign in") and once as the description. With no
  Field `label`, the description became the whole name (#646).
- **Not a `<p>`.** `description` is a `ReactNode`, and block content inside a
  `<p>` is invalid HTML that an SSR parser closes early.
- **Clicking it does nothing.** It neither focuses an Input nor toggles a
  Checkbox / Switch. Keyboard and screen reader users never relied on it.
- **A Field with a description but no `label` leaves the control unnamed.** The
  description is not a name; pass `aria-label` to the control. axe reports the
  missing name, so it cannot ship unnoticed.

### Error messages

Error messages use `aria-describedby` but remain as `<p>` elements (not clickable):

```tsx
{error && (
  <p id={errorId} className="text-sm text-destructive">
    {error}
  </p>
)}
```

## Fallback Pattern

All components must work both standalone and within Field. How a Field value
meets the control's own prop depends on the value:

```typescript
// State booleans: either side turns the state on.
const isError = field?.isError || isErrorProp
const disabled = field?.disabled || disabledProp
// Description ids: both are read, the Field's first.
const ariaDescribedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
// The id of an externally-labelled control: the Field's, then the prop, then a default.
const id = field?.id ?? idProp ?? autoId
```

This ensures:
1. Inside a Field, the Field adds its state and description to the control's own props without dropping them
2. Direct props work when used standalone
3. Sensible defaults when neither is provided

Never write `field?.isError ??`, `field?.disabled ??` or `field?.describedBy ??`.
Field always provides a boolean, and `false` is not nullish, so the Field's
`false` would override a direct `true`; a Field with a description would drop
the control's own ids (#615). The full rule per value is in
[component-architecture §5 Precedence](component-architecture.md#precedence).
