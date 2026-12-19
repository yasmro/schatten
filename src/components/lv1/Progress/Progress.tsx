import { type ComponentPropsWithoutRef, forwardRef, useEffect, useRef } from 'react'
import { mergeRefs } from '../../../lib/merge-refs'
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

/**
 * A bar that shows how far a task has got, built on the native `<progress>`
 * element. The browser supplies the `progressbar` role and the value; Schatten
 * adds the look.
 *
 * **Give it a name.** Unlike a `div role="progressbar"`, a native `<progress>`
 * with no name is not reported by axe, so the check is ours: pass `aria-label`
 * or `aria-labelledby`, or point a `<label htmlFor>` at its `id`. It warns once,
 * in development, when no `aria-label`, `aria-labelledby` or `<label>` names it.
 * (The check runs after the first render, so a `<label>` added later still
 * triggers it.)
 *
 * - **Determinate** — `<Progress aria-label="Upload" value={60} />`.
 * - **Steps** — the default announcement is a percentage ("60%"). To read it as
 *   steps, pass `aria-valuetext`:
 *   `<Progress value={3} max={5} aria-valuetext="3 of 5 steps" aria-label="Setup" />`.
 * - **Indeterminate** — leave `value` out (or `null`). The bar moves until
 *   something finishes.
 *
 * The track is a faint tint, so at `value={0}` the bar's full length is hard to
 * see. Put a label beside it where that matters.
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
    const warnings: string[] = []

    let resolvedMax = DEFAULT_MAX
    if (max !== undefined) {
      if (Number.isFinite(max) && max > 0) {
        resolvedMax = max
      } else {
        warnings.push(
          `\`max\` must be a number greater than 0 (got ${String(max)}); using ${DEFAULT_MAX}.`,
        )
      }
    }

    let resolvedValue: number | undefined
    if (value !== undefined && value !== null) {
      if (!Number.isFinite(value)) {
        warnings.push(
          `\`value\` must be a finite number (got ${String(value)}); showing indeterminate.`,
        )
      } else if (value < 0 || value > resolvedMax) {
        warnings.push(`\`value\` ${value} is outside 0–${resolvedMax}; clamped.`)
        resolvedValue = Math.min(Math.max(value, 0), resolvedMax)
      } else {
        resolvedValue = value
      }
    }

    // Development warnings run in an effect, so a re-render with the same
    // input does not repeat them. The key is the message list.
    const innerRef = useRef<HTMLProgressElement>(null)
    const named = Boolean(props['aria-label'] || props['aria-labelledby'])
    const warningKey = warnings.join('\n')
    useEffect(() => {
      if (process.env.NODE_ENV === 'production') return
      for (const message of warningKey ? warningKey.split('\n') : []) {
        console.warn(`Progress: ${message}`)
      }
    }, [warningKey])
    useEffect(() => {
      if (process.env.NODE_ENV === 'production' || named) return
      // A native <progress> with no name is invisible to axe, so check it here.
      // `labels` lists every <label> that points at it, by `for` or by nesting.
      if (innerRef.current?.labels?.length === 0) {
        console.warn(
          'Progress: no accessible name. Pass `aria-label` or `aria-labelledby`, or give it an `id` and point a `<label htmlFor>` at it.',
        )
      }
    }, [named])

    return (
      <progress
        ref={mergeRefs(ref, innerRef)}
        className={cn(progressVariants({ size }), className)}
        value={resolvedValue}
        max={resolvedMax}
        {...props}
      />
    )
  },
)

Progress.displayName = 'Progress'
