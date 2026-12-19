// TypeScript declarations for scripts/check-theme-allowlist.mjs. Mirrors the
// check-harness-sync.d.mts pattern: the .mjs stays plain JS, typed consumers
// (scripts/__tests__/check-theme-allowlist.test.ts) get a typed view.

/** A Special's contract, as read from `SEASONAL_THEME_METADATA`. */
export interface SpecialAllowlist {
  /** `data-theme` value, e.g. `season--spring-early`. */
  name: string
  /** Exact token names or globs ending in `*`, e.g. `--color-theme-*`. */
  allowedTokens: readonly string[]
}

/** One rule that writes at least one custom property. */
export interface CustomPropertyBlock {
  selectors: string[]
  /** Names of the custom properties declared in the rule body. */
  tokens: string[]
  declarations: { token: string; value: string }[]
}

export interface AllowlistViolation {
  selector: string
  token: string
  reason: string
}

/** The solid family a bare `[data-theme]` block may re-declare (#689). */
export const SOLID_FAMILY_TOKENS: readonly string[]

export function stripComments(css: string): string
export function parseCustomPropertyBlocks(css: string): CustomPropertyBlock[]
export function matchesAllowedToken(token: string, allowedTokens: readonly string[]): boolean
export function parseSpecialMetadata(source: string): SpecialAllowlist[]
export function parseForbiddenTokens(source: string): string[]
export function checkThemeAllowlist(input: {
  css: string
  specials: readonly SpecialAllowlist[]
  forbidden: readonly string[]
  /** Globs every Special block in this stylesheet may also write. */
  extraAllowedTokens?: readonly string[]
  /** Skip rules that name no Special. */
  ignoreUnnamed?: boolean
}): AllowlistViolation[]
