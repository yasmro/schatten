const warned = new Set<string>()

/**
 * `console.warn` once per `key`, and never in production. Use it for a
 * development-time misuse warning raised while rendering: the set of seen keys
 * keeps it to one line however many instances share the mistake, and under
 * StrictMode's double render and on re-renders. Pick a key per cause, not per
 * instance (`'Avatar:statusLabel'`, or `${component}:${value}` when the value
 * is the cause).
 */
export function warnOnce(key: string, message: string): void {
  if (process.env.NODE_ENV === 'production' || warned.has(key)) return
  warned.add(key)
  console.warn(message)
}

/** Forget every seen key. For tests only; it is not exported from the package. */
export function resetWarnOnce(): void {
  warned.clear()
}
