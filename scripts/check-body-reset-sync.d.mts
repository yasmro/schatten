// TypeScript declarations for scripts/check-body-reset-sync.mjs (same
// pattern as check-harness-sync.d.mts).

/** Body declarations that must be identical in the dist reset and Storybook. */
export const PROPERTIES: readonly string[]

/**
 * Value of `property` declared in a rule whose selector is exactly `body`
 * (also inside `@layer` / `@media`), comments ignored, whitespace normalized.
 * `null` when no such declaration exists.
 */
export function extractBodyDeclaration(source: string, property: string): string | null

/** Messages describing every drift between the two sources; empty when in sync. */
export function checkBodyReset(entrySource: string, globalsSource: string): string[]
