import { cva, type VariantProps } from 'class-variance-authority'
import { spacingClasses } from './layout'

/**
 * Variants for the `Grid` component — class-name concatenation only.
 *
 * `columns` is a fixed number of equal columns; `autoFit` instead fits as many
 * columns of at least a given width as the container allows, so the grid
 * reflows without a breakpoint. The two are alternatives: when both are given,
 * the component emits `autoFit` only. A prop that is not given emits no class.
 *
 * Rules live in `src/components/lv1/Grid/Grid.css` under `@layer components`.
 *
 * See: .claude/rules/css-api.md, ADR-0011, #823.
 */
export const gridVariants = cva('st-grid', {
  variants: {
    columns: {
      1: 'st-grid--cols-1',
      2: 'st-grid--cols-2',
      3: 'st-grid--cols-3',
      4: 'st-grid--cols-4',
      6: 'st-grid--cols-6',
      12: 'st-grid--cols-12',
    },
    autoFit: {
      sm: 'st-grid--fit-sm',
      md: 'st-grid--fit-md',
      lg: 'st-grid--fit-lg',
      xl: 'st-grid--fit-xl',
    },
    gap: spacingClasses('st-grid--gap'),
    align: {
      start: 'st-grid--align-start',
      center: 'st-grid--align-center',
      end: 'st-grid--align-end',
      stretch: 'st-grid--align-stretch',
    },
  },
})

export type GridVariants = VariantProps<typeof gridVariants>
