import { cva, type VariantProps } from 'class-variance-authority'

/**
 * Variants for the `AvatarGroup` lv2 component — class-name concatenation only.
 *
 * One **out-of-pattern** single axis: `size` (sm/md/lg) is the size of every
 * avatar in the group and decides how far they overlap. There is no tone — a
 * group of avatars is not a state surface, so neither Pattern A nor Pattern B
 * fits.
 *
 * Deliberately NOT re-exported from `src/variants/index.ts`: lv2 is React-only
 * (lv2-composition-guideline §5.0). Exporting it later is additive (`minor`).
 *
 * The actual rules live in `src/components/lv2/AvatarGroup/AvatarGroup.css`
 * under `@layer components`.
 *
 * See: .claude/rules/lv2-composition-guideline.md, #431.
 */
export const avatarGroupVariants = cva('st-avatar-group', {
  variants: {
    size: {
      sm: 'st-avatar-group--sm',
      md: 'st-avatar-group--md',
      lg: 'st-avatar-group--lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type AvatarGroupVariants = VariantProps<typeof avatarGroupVariants>
