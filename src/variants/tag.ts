import { cva, type VariantProps } from 'class-variance-authority'

/**
 * Variants for the `Tag` component — class-name concatenation only.
 *
 * The visual rules live in `src/components/lv1/Tag/Tag.css` under
 * `@layer components`. `Tag` has a single `size` axis: it never signals a state,
 * so it has no `variant` / `appearance` (component-api-conventions.md).
 *
 * See: .claude/rules/css-api.md, #835.
 */
export const tagVariants = cva('st-tag', {
  variants: {
    size: {
      sm: 'st-tag--sm',
      md: 'st-tag--md',
      lg: 'st-tag--lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type TagVariants = VariantProps<typeof tagVariants>
