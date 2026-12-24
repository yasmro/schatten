import { cva, type VariantProps } from 'class-variance-authority'

/**
 * Variants for the `CellGroup` component — class-name concatenation only.
 *
 * Three single axes, out of both variant patterns like `Card` / `Box`:
 * `direction` (which way the items are laid out), `variant` (the outer frame)
 * and `labelPosition` (where each item shows its label). The defaults carry
 * their own classes. The visual rules live in
 * `src/components/lv1/CellGroup/CellGroup.css`; the sub-element classes
 * (`__item` / `__label` / …) are written by CellGroup.tsx.
 *
 * See: .claude/rules/css-api.md, #853.
 */
export const cellGroupVariants = cva('st-cell-group', {
  variants: {
    direction: {
      column: 'st-cell-group--column',
      row: 'st-cell-group--row',
    },
    variant: {
      framed: 'st-cell-group--framed',
      unframed: 'st-cell-group--unframed',
    },
    labelPosition: {
      top: 'st-cell-group--label-top',
      bottom: 'st-cell-group--label-bottom',
    },
  },
  defaultVariants: {
    direction: 'column',
    variant: 'framed',
    labelPosition: 'top',
  },
})

export type CellGroupVariants = VariantProps<typeof cellGroupVariants>
