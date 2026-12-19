export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

const warned = new Set<string>()

/**
 * Turns a `headingLevel` prop into a level that is safe to build `h${level}`
 * from. The type allows only 1–6, but a JavaScript caller can pass anything,
 * and `<h7>` is an unknown element: the heading would disappear.
 *
 * - A whole number outside 1–6 is clamped to the nearest end.
 * - Anything else (`NaN`, `2.5`, a string) falls back to `fallback`.
 *
 * Either case warns once per component and value outside production.
 */
export function resolveHeadingLevel(
  value: number,
  fallback: HeadingLevel,
  component: string,
): HeadingLevel {
  if (Number.isInteger(value) && value >= 1 && value <= 6) return value as HeadingLevel
  const resolved: HeadingLevel =
    Number.isInteger(value) && typeof value === 'number' ? (value < 1 ? 1 : 6) : fallback
  if (process.env.NODE_ENV !== 'production') {
    const key = `${component}:${String(value)}`
    if (!warned.has(key)) {
      warned.add(key)
      console.warn(
        `${component}: \`headingLevel\` ${String(value)} is outside 1–6, so it is rendered as h${resolved}.`,
      )
    }
  }
  return resolved
}
