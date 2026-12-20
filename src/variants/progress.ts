import { cva, type VariantProps } from 'class-variance-authority'

/**
 * Variants for the `Progress` component — class-name concatenation only.
 *
 * `size` is the only axis: it sets the thickness of the bar (4 / 8 / 12px).
 * Progress is out of Pattern A / B — it is not a state surface, so there is no
 * `variant` / `appearance`, and no success / error colour. The visual rules
 * live in `src/components/lv1/Progress/Progress.css` under `@layer components`.
 *
 * See: .claude/rules/css-api.md, #39.
 */
export const progressVariants = cva('st-progress', {
  variants: {
    size: {
      sm: 'st-progress--sm',
      md: 'st-progress--md',
      lg: 'st-progress--lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type ProgressVariants = VariantProps<typeof progressVariants>
