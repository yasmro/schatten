import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../../lib/utils'
import { gridVariants } from '../../../variants/grid'
import type { LayoutElement, SpacingStep } from '../../../variants/layout'
import './Grid.css'

export interface GridProps extends HTMLAttributes<HTMLElement> {
  /**
   * A fixed number of equal columns. Another number (5, 7, …) is a type
   * error: write `style={{ gridTemplateColumns }}` for it.
   * Ignored when `autoFit` is set.
   */
  columns?: 1 | 2 | 3 | 4 | 6 | 12
  /**
   * Fit as many columns as the container allows, each at least this wide, and
   * stretch them to fill the row. The grid reflows as its container resizes,
   * with no breakpoint. Wins over `columns`. With few items the columns grow
   * to fill the row (`auto-fit`); for columns of one fixed width, `auto-fill`
   * would fit, and this component does not offer it.
   * - `sm` — 12rem
   * - `md` — 16rem
   * - `lg` — 20rem
   * - `xl` — 28rem
   */
  autoFit?: 'sm' | 'md' | 'lg' | 'xl'
  /** Space between rows and columns, as a spacing step (`--spacing-<step>`). */
  gap?: SpacingStep
  /**
   * Cross-axis alignment of items within their cell — CSS `align-items`, not
   * `text-align`.
   */
  align?: 'start' | 'center' | 'end' | 'stretch'
  /**
   * The element to render. A closed set — not `ElementType` (ADR-0009).
   * To put the Grid look on another element, apply `gridVariants()` to it.
   * @default 'div'
   */
  as?: LayoutElement
}

/**
 * A grid container whose columns, gap and alignment are props. It has no role,
 * name or keyboard behaviour of its own: those come from the element it
 * renders.
 *
 * ```tsx
 * <Grid columns={3} gap={4}>…</Grid>
 * <Grid autoFit="md" gap={4}>…</Grid>
 * ```
 *
 * **Lists.** `as="ul"` / `as="ol"` renders a list, but the preflight sets
 * `list-style: none`, and Safari (VoiceOver) then drops the list semantics.
 * Pass `role="list"` yourself to keep them; the component does not add it, so
 * `as` behaves the same for every element. Children of a list must be `<li>`.
 *
 * **Landmarks.** `as="section"` is a landmark only when it has an accessible
 * name (`aria-label` / `aria-labelledby`), and `as="nav"` needs an
 * `aria-label` when the page has more than one navigation.
 */
export const Grid = forwardRef<HTMLElement, GridProps>(
  ({ className, columns, autoFit, gap, align, as, ...props }, ref) => {
    const Comp = as ?? 'div'
    return (
      <Comp
        ref={ref as React.Ref<never>}
        className={cn(
          gridVariants({ columns: autoFit ? undefined : columns, autoFit, gap, align }),
          className,
        )}
        {...props}
      />
    )
  },
)

Grid.displayName = 'Grid'
