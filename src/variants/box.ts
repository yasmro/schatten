import { cva, type VariantProps } from 'class-variance-authority'
import { spacingClasses } from './layout'

/**
 * Variants for the `Box` component — class-name concatenation only.
 *
 * Box is padding only: one axis per modifier (`padding` for all four sides,
 * `paddingX` / `paddingY` for the pairs), each taking a spacing step. A prop
 * that is not given emits no class. Apply the same look to your own element
 * with `boxVariants({ padding: 4 })`.
 *
 * Rules live in `src/components/lv1/Box/Box.css` under `@layer components`.
 *
 * See: .claude/rules/css-api.md, ADR-0011, #823.
 */
export const boxVariants = cva('st-box', {
  variants: {
    padding: spacingClasses('st-box--p'),
    paddingX: spacingClasses('st-box--px'),
    paddingY: spacingClasses('st-box--py'),
  },
})

export type BoxVariants = VariantProps<typeof boxVariants>
