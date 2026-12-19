import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../../lib/utils'
import { boxVariants } from '../../../variants/box'
import type { LayoutElement, SpacingStep } from '../../../variants/layout'
import './Box.css'

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  /**
   * Padding on all four sides, as a spacing step (`--spacing-<step>`).
   * `paddingX` / `paddingY` win over it on their own axis.
   * No class is emitted when unset.
   */
  padding?: SpacingStep
  /** Left and right padding, as a spacing step. */
  paddingX?: SpacingStep
  /** Top and bottom padding, as a spacing step. */
  paddingY?: SpacingStep
  /**
   * The element to render. A closed set — not `ElementType` (ADR-0009).
   * To put the Box look on another element, apply `boxVariants()` to it.
   * @default 'div'
   */
  as?: LayoutElement
}

/**
 * A container that sets padding from the spacing scale. It has no role, name
 * or keyboard behaviour of its own: those come from the element it renders.
 *
 * ```tsx
 * <Box padding={4} paddingY={2}>…</Box>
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
export const Box = forwardRef<HTMLElement, BoxProps>(
  ({ className, padding, paddingX, paddingY, as, ...props }, ref) => {
    const Comp = as ?? 'div'
    return (
      <Comp
        ref={ref as React.Ref<never>}
        className={cn(boxVariants({ padding, paddingX, paddingY }), className)}
        {...props}
      />
    )
  },
)

Box.displayName = 'Box'
