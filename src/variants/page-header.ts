import { cva, type VariantProps } from 'class-variance-authority'

/**
 * Variants for the `PageHeader` lv2 component — class-name concatenation only.
 *
 * One **out-of-pattern** single axis: `size` scales the title, the description
 * and the spacing together. There is no tone — a page header is not a state
 * surface, so neither Pattern A nor Pattern B fits.
 *
 * Deliberately NOT re-exported from `src/variants/index.ts`: lv2 is React-only
 * (lv2-composition-guideline §5.0). Exporting it later is additive (`minor`).
 *
 * The actual rules live in `src/components/lv2/PageHeader/PageHeader.css`
 * under `@layer components`.
 *
 * See: .claude/rules/lv2-composition-guideline.md, #126.
 */
export const pageHeaderVariants = cva('st-page-header', {
  variants: {
    size: {
      sm: 'st-page-header--sm',
      md: 'st-page-header--md',
      lg: 'st-page-header--lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type PageHeaderVariants = VariantProps<typeof pageHeaderVariants>
