import { cva, type VariantProps } from 'class-variance-authority'

/**
 * Variants for the `TagsInput` component — class-name concatenation only.
 *
 * The visual rules live in `src/components/lv1/TagsInput/TagsInput.css` under
 * `@layer components`. `TagsInput` has a single `size` axis. State (`isError` /
 * `readOnly` / `disabled`) is read off the inner `<input>`'s native attributes
 * by `:has()` selectors, so no state class flows through CVA.
 *
 * See: .claude/rules/css-api.md, #836.
 */
export const tagsInputVariants = cva('st-tags-input', {
  variants: {
    size: {
      sm: 'st-tags-input--sm',
      md: 'st-tags-input--md',
      lg: 'st-tags-input--lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type TagsInputVariants = VariantProps<typeof tagsInputVariants>
