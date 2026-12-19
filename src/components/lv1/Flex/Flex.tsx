import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../../lib/utils'
import { flexVariants } from '../../../variants/flex'
import type { LayoutElement, SpacingStep } from '../../../variants/layout'
import './Flex.css'

export interface FlexProps extends HTMLAttributes<HTMLElement> {
  /**
   * Main axis.
   * - `row` — children side by side
   * - `column` — children stacked
   *
   * There is no reverse value: it would split the visual order from the DOM
   * and focus order (WCAG 1.3.2, 2.4.3).
   * @default 'row'
   */
  direction?: 'row' | 'column'
  /**
   * Let children wrap onto further lines.
   * @default false
   */
  wrap?: boolean
  /**
   * Render as `inline-flex` instead of `flex`.
   * @default false
   */
  inline?: boolean
  /** Space between children, as a spacing step (`--spacing-<step>`). */
  gap?: SpacingStep
  /**
   * Cross-axis alignment — CSS `align-items`, not `text-align`.
   * - `start` / `center` / `end` — pack to that edge
   * - `stretch` — fill the cross axis
   * - `baseline` — align text baselines
   */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  /**
   * Main-axis distribution — CSS `justify-content`.
   * - `start` / `center` / `end` — pack to that edge
   * - `between` — first and last at the edges, space between the rest
   */
  justify?: 'start' | 'center' | 'end' | 'between'
  /**
   * The element to render. A closed set — not `ElementType` (ADR-0009).
   * To put the Flex look on another element, apply `flexVariants()` to it.
   * @default 'div'
   */
  as?: LayoutElement
}

/**
 * A flex container whose direction, gap, alignment and wrapping are props.
 * It has no role, name or keyboard behaviour of its own: those come from the
 * element it renders.
 *
 * ```tsx
 * <Flex direction="column" gap={4}>…</Flex>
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
export const Flex = forwardRef<HTMLElement, FlexProps>(
  ({ className, direction, wrap, inline, gap, align, justify, as, ...props }, ref) => {
    const Comp = as ?? 'div'
    return (
      <Comp
        ref={ref as React.Ref<never>}
        className={cn(flexVariants({ direction, wrap, inline, gap, align, justify }), className)}
        {...props}
      />
    )
  },
)

Flex.displayName = 'Flex'
