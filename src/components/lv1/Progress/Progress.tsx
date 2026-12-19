import { type ComponentPropsWithoutRef, forwardRef } from 'react'
import { cn } from '../../../lib/utils'
import { type ProgressVariants, progressVariants } from '../../../variants/progress'
import './Progress.css'

/**
 * Props for the {@link Progress} component.
 *
 * The base is the native `<progress>` element, so `className`, `ref`,
 * `data-*`, `aria-*` and `id` land on the root. `children` (the fallback text
 * for very old browsers) is not accepted.
 */
export interface ProgressProps
  extends Omit<ComponentPropsWithoutRef<'progress'>, 'value' | 'max' | 'children'>,
    ProgressVariants {
  /**
   * Current value, from 0 to `max`. When omitted or `null`, the bar is
   * indeterminate: the amount is unknown and the bar shows ongoing work.
   * A value outside 0–`max` is clamped; a non-finite value is treated as
   * indeterminate (both warn in development).
   */
  value?: number | null
  /**
   * Maximum value. Must be greater than 0; anything else falls back to the
   * default and warns in development.
   * @default 100
   */
  max?: number
  /**
   * Thickness of the bar.
   * - `sm` — 4px
   * - `md` — 8px
   * - `lg` — 12px
   * @default 'md'
   */
  size?: ProgressVariants['size']
}

const DEFAULT_MAX = 100

function warn(message: string) {
  if (process.env.NODE_ENV !== 'production') console.warn(`Progress: ${message}`)
}

/**
 * A bar that shows how far a task has got, built on the native `<progress>`
 * element. The browser supplies the `progressbar` role and the value; Schatten
 * adds the look.
 *
 * **Give it a name.** Unlike a `div role="progressbar"`, a native `<progress>`
 * with no name is not reported by axe, so the check is ours: pass `aria-label`
 * or `aria-labelledby`, or point a `<label htmlFor>` at its `id`. It warns in
 * development when none of `aria-label`, `aria-labelledby` and `id` is given.
 *
 * - **Determinate** — `<Progress aria-label="Upload" value={60} />`.
 * - **Steps** — the default announcement is a percentage ("60%"). To read it as
 *   steps, pass `aria-valuetext`:
 *   `<Progress value={3} max={5} aria-valuetext="3 of 5 steps" aria-label="Setup" />`.
 * - **Indeterminate** — leave `value` out (or `null`). The bar moves until
 *   something finishes.
 *
 * Progress shows no text of its own. Put a `<label>` or `Text` beside it for a
 * visible "60%". It does not announce changes either: for a completion
 * message, place a `role="status"` region that stays mounted.
 *
 * Under `prefers-reduced-motion: reduce` the indeterminate bar pulses in place
 * instead of sliding.
 */
export const Progress = forwardRef<HTMLProgressElement, ProgressProps>(
  ({ className, size, value, max, ...props }, ref) => {
    let resolvedMax = DEFAULT_MAX
    if (max !== undefined) {
      if (Number.isFinite(max) && max > 0) {
        resolvedMax = max
      } else {
        warn(`\`max\` must be a number greater than 0 (got ${String(max)}); using ${DEFAULT_MAX}.`)
      }
    }

    let resolvedValue: number | undefined
    if (value !== undefined && value !== null) {
      if (!Number.isFinite(value)) {
        warn(`\`value\` must be a finite number (got ${String(value)}); showing indeterminate.`)
      } else if (value < 0 || value > resolvedMax) {
        warn(`\`value\` ${value} is outside 0–${resolvedMax}; clamped.`)
        resolvedValue = Math.min(Math.max(value, 0), resolvedMax)
      } else {
        resolvedValue = value
      }
    }

    // Native <progress> with no name is invisible to axe, so check it here.
    if (!props['aria-label'] && !props['aria-labelledby'] && !props.id) {
      warn(
        'no accessible name. Pass `aria-label` or `aria-labelledby`, or give it an `id` and point a `<label htmlFor>` at it.',
      )
    }

    return (
      <progress
        ref={ref}
        className={cn(progressVariants({ size }), className)}
        value={resolvedValue}
        max={resolvedMax}
        {...props}
      />
    )
  },
)

Progress.displayName = 'Progress'
