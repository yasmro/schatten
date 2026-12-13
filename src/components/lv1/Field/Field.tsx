import { Info } from 'lucide-react'
import { type ReactNode, useEffect, useId, useMemo, useRef } from 'react'
import { FieldContext, type FieldContextValue } from '../../../contexts/field'
import { useFieldSetContext } from '../../../contexts/fieldset'
import { cn } from '../../../lib/utils'
import { fieldVariants } from '../../../variants/field'
import { Badge } from '../Badge/Badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip/Tooltip'
import './Field.css'

export interface FieldProps {
  /** Label text for the field. Associated with the input via `htmlFor`. */
  label?: ReactNode
  /** Description text displayed above the input. Linked via `aria-describedby`. */
  description?: ReactNode
  /** Tooltip content displayed on hover of an info icon next to the label. */
  tooltip?: ReactNode
  /** Error message displayed below the input. Setting this also implies `isError`. */
  error?: string
  /**
   * Explicitly set error state.
   * If not provided, derived from `error` prop presence (or inherited from a parent `FieldSet`).
   */
  isError?: boolean
  /**
   * Show required indicator (`*`) next to the label.
   * @default false
   */
  required?: boolean
  /**
   * Replaces the `*` with a red (`error`) Badge in the label row when `required` is true
   * (e.g. `"必須"` / `"Required"`). Without it, or with an empty value
   * (`''` / `null` / `false`), the `*` is shown as before.
   * Visual only: the badge is `aria-hidden`, because the control already
   * announces "required" through `aria-required`.
   * Where `Field` does not wire `aria-required` (`DateCalendar` /
   * `DateRangeCalendar`, or a custom control), swapping the `*` for the badge
   * leaves "required" out of the name; pass the wording with `aria-describedby`.
   */
  requiredLabel?: ReactNode
  /**
   * Shows a neutral Badge in the label row (e.g. `"任意"` / `"Optional"`) when
   * `required` is false. Ignored when `required` is true: only the required
   * indicator (`requiredLabel` or `*`) is shown, never both. Visual only: the
   * badge is `aria-hidden`.
   */
  optionalLabel?: ReactNode
  /**
   * Disable the field. Propagates to child components via context.
   * @default false
   */
  disabled?: boolean
  /** Flex grow factor for layout within a `FieldSet`. */
  flexGrow?: 0 | 1
  /** Flex shrink factor for layout within a `FieldSet`. */
  flexShrink?: 0 | 1
  /** Flex basis for layout within a `FieldSet` (CSS value, e.g. `"12rem"`). */
  flexBasis?: string
  /** Field content — typically a single input element (Input / Select / Textarea / Switch / RadioGroup). */
  children: ReactNode
  /** Additional CSS classes applied to the outer wrapper. */
  className?: string
}

const flexGrowClasses = { 0: 'st-field--grow-0', 1: 'st-field--grow' } as const
const flexShrinkClasses = { 0: 'st-field--shrink-0', 1: 'st-field--shrink' } as const

export function Field({
  label,
  description,
  tooltip,
  error,
  isError: isErrorProp,
  required = false,
  requiredLabel,
  optionalLabel,
  disabled = false,
  flexGrow,
  flexShrink,
  flexBasis,
  children,
  className,
}: FieldProps) {
  const fieldSet = useFieldSetContext()
  const id = useId()
  const labelId = `${id}-label`
  const descriptionId = `${id}-description`
  const errorId = `${id}-error`

  const isError = isErrorProp ?? (error ? true : undefined) ?? fieldSet?.isError ?? false
  const effectiveDisabled = disabled || fieldSet?.disabled || false

  const describedBy = useMemo(() => {
    const ids: string[] = []
    if (description) ids.push(descriptionId)
    if (error) ids.push(errorId)
    return ids.length > 0 ? ids.join(' ') : undefined
  }, [description, error, descriptionId, errorId])

  // field.id can only land on one element. A second one takes the label away
  // from the control it belongs to, and axe does not report it.
  const warnedDuplicateId = useRef(false)
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' || warnedDuplicateId.current) return
    const count = document.querySelectorAll(`[id="${id}"]`).length
    if (count > 1) {
      warnedDuplicateId.current = true
      console.warn(
        `Field: ${count} controls share one id. A Field wraps a single control, so give the others their own \`label\` or \`aria-label\`.`,
      )
    }
  })

  // A badge label counts only when it renders something: `0` is a real label,
  // while `''`, `null`, `undefined` and `false` are "not given". An empty
  // `requiredLabel` therefore falls back to the `*`, and an empty
  // `optionalLabel` shows nothing.
  const hasBadgeLabel = (node: ReactNode) => node != null && node !== false && node !== ''
  const showRequiredBadge = required && hasBadgeLabel(requiredLabel)
  const showOptionalBadge = !required && hasBadgeLabel(optionalLabel)

  const hasLabel = !!label
  const contextValue = useMemo<FieldContextValue>(
    () => ({
      id,
      labelId: hasLabel ? labelId : undefined,
      isError,
      disabled: effectiveDisabled,
      required,
      describedBy,
    }),
    [id, labelId, hasLabel, isError, effectiveDisabled, required, describedBy],
  )

  return (
    <FieldContext.Provider value={contextValue}>
      <div
        className={cn(
          fieldVariants(),
          flexGrow !== undefined && flexGrowClasses[flexGrow],
          flexShrink !== undefined && flexShrinkClasses[flexShrink],
          className,
        )}
        style={flexBasis ? { flexBasis } : undefined}
        data-disabled={effectiveDisabled || undefined}
        data-error={isError || undefined}
      >
        {label && (
          <div className="st-field__label-row">
            {/* `id` makes this label referenceable via aria-labelledby for
             * children named by it without htmlFor: RadioGroup, and a Checkbox
             * or Switch with no own label — see field-context-guideline. */}
            <label id={labelId} htmlFor={id} className="st-field__label">
              {label}
              {required && !showRequiredBadge && (
                <span className="st-field__required-marker">*</span>
              )}
            </label>
            {showRequiredBadge && (
              <Badge
                variant="error"
                size="sm"
                className="st-field__required-badge"
                aria-hidden="true"
              >
                {requiredLabel}
              </Badge>
            )}
            {showOptionalBadge && (
              <Badge size="sm" className="st-field__optional-badge" aria-hidden="true">
                {optionalLabel}
              </Badge>
            )}
            {tooltip && (
              <Tooltip>
                <TooltipTrigger>
                  <Info className="st-field__info" aria-label="More information" />
                </TooltipTrigger>
                <TooltipContent>{tooltip}</TooltipContent>
              </Tooltip>
            )}
          </div>
        )}
        {description && (
          // Not a <label for>: a second label would add the description to the
          // control's accessible name as well as its description (#646). A
          // <div>, not a <p>, so a ReactNode description may hold block content.
          <div id={descriptionId} className="st-field__description">
            {description}
          </div>
        )}
        {children}
        {error && (
          <p id={errorId} className="st-field__error">
            {error}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  )
}

Field.displayName = 'Field'
