import { cva, type VariantProps } from 'class-variance-authority'
import { spacingClasses } from './layout'

/**
 * Variants for the `Flex` component — class-name concatenation only.
 *
 * One axis per modifier. `direction` is the only axis with a default, and the
 * default carries its own class (`st-flex--row`), as `.st-icon--inherit` does.
 * `gap` / `align` / `justify` / `wrap` / `inline` emit no class when not given.
 * `row-reverse` / `column-reverse` are deliberately absent: they split the
 * visual order from the DOM and focus order (WCAG 1.3.2, 2.4.3).
 *
 * Rules live in `src/components/lv1/Flex/Flex.css` under `@layer components`.
 *
 * See: .claude/rules/css-api.md, ADR-0011, #823.
 */
export const flexVariants = cva('st-flex', {
  variants: {
    direction: {
      row: 'st-flex--row',
      column: 'st-flex--column',
    },
    wrap: {
      true: 'st-flex--wrap',
    },
    inline: {
      true: 'st-flex--inline',
    },
    gap: spacingClasses('st-flex--gap'),
    align: {
      start: 'st-flex--align-start',
      center: 'st-flex--align-center',
      end: 'st-flex--align-end',
      stretch: 'st-flex--align-stretch',
      baseline: 'st-flex--align-baseline',
    },
    justify: {
      start: 'st-flex--justify-start',
      center: 'st-flex--justify-center',
      end: 'st-flex--justify-end',
      between: 'st-flex--justify-between',
    },
  },
  defaultVariants: {
    direction: 'row',
  },
})

export type FlexVariants = VariantProps<typeof flexVariants>
