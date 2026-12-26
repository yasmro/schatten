import { cva } from 'class-variance-authority'

/**
 * Class-name helper for `Code`. It has no variant axis: size and colour follow
 * the surrounding text.
 *
 * `codeVariants()` is the styling hook for a consumer's own `<code>` element —
 * the `*Variants()` pattern preferred over `asChild` for new lv1s
 * (component-architecture §3).
 *
 * The visual rules live in `src/components/lv1/Code/Code.css`.
 */
export const codeVariants = cva('st-code')
