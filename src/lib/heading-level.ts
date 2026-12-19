export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

const warned = new Set<string>()

/**
 * Turns a `headingLevel` prop into a level that is safe to build `h${level}`
 * from. The type allows only 1–6, but a JavaScript caller can pass anything,
 * and `<h7>` is an unknown element: the heading would disappear.
 *
 * - A number, or a numeric string such as `"2"` (read as before), is converted
 *   first. A whole number from 1 to 6 is used as it is.
 * - A whole number or an infinity outside 1–6 is clamped to the nearest end.
 * - Anything else (`NaN`, `2.5`, `"abc"`, `null`) falls back to `fallback`.
 *
 * A converted or clamped or fallen-back value warns once per component and value
 * outside production, except a numeric string already inside 1–6. The warning
 * is raised while rendering, not in an effect: the set of seen values keeps it
 * to one line even under StrictMode's double render.
 */
export function resolveHeadingLevel(
  value: number,
  fallback: HeadingLevel,
  component: string,
): HeadingLevel {
  const raw: unknown = value
  const n =
    typeof raw === 'number'
      ? raw
      : typeof raw === 'string' && raw.trim() !== ''
        ? Number(raw)
        : Number.NaN
  if (Number.isInteger(n) && n >= 1 && n <= 6) return n as HeadingLevel
  const isClampable =
    Number.isInteger(n) || n === Number.POSITIVE_INFINITY || n === Number.NEGATIVE_INFINITY
  const resolved: HeadingLevel = isClampable ? (n < 1 ? 1 : 6) : fallback
  if (process.env.NODE_ENV !== 'production') {
    const key = `${component}:${String(value)}`
    if (!warned.has(key)) {
      warned.add(key)
      console.warn(
        `${component}: \`headingLevel\` ${String(value)} is not a whole number from 1 to 6, so it is rendered as h${resolved}.`,
      )
    }
  }
  return resolved
}
