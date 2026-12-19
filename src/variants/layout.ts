/**
 * Shared vocabulary for the layout primitives `Box` / `Flex` / `Grid` (#823,
 * ADR-0011). Types and a class-map helper only — no variant of its own.
 */

/**
 * A step of the spacing scale. The number is the `--spacing-<step>` token it
 * resolves to (`4` → `--spacing-4` → 1rem). A subset of the public scale:
 * adding a step later is `minor`, removing one is `major`.
 */
export type SpacingStep = 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16

/**
 * The elements a layout primitive may render as. A closed set of elements that
 * share one attribute surface (ADR-0009 carved-exception conditions); never
 * `ElementType`.
 */
export type LayoutElement = 'div' | 'span' | 'section' | 'article' | 'aside' | 'nav' | 'ul' | 'ol'

/** Builds `{ 0: 'st-flex--gap-0', 1: 'st-flex--gap-1', … }` for one prefix. */
export function spacingClasses(prefix: string): Record<SpacingStep, string> {
  return {
    0: `${prefix}-0`,
    1: `${prefix}-1`,
    2: `${prefix}-2`,
    3: `${prefix}-3`,
    4: `${prefix}-4`,
    6: `${prefix}-6`,
    8: `${prefix}-8`,
    12: `${prefix}-12`,
    16: `${prefix}-16`,
  }
}
