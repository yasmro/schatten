import { cva, type VariantProps } from 'class-variance-authority'

/**
 * Class-name connector — actual visual rules live in
 * [src/components/lv1/MultiSelect/MultiSelect.css](../components/lv1/MultiSelect/MultiSelect.css)
 * (`@layer components`). See css-api.md.
 */
export const multiSelectTriggerVariants = cva('st-multi-select__trigger', {
  variants: {
    size: {
      sm: 'st-multi-select__trigger--sm',
      md: 'st-multi-select__trigger--md',
      lg: 'st-multi-select__trigger--lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type MultiSelectTriggerVariants = VariantProps<typeof multiSelectTriggerVariants>
