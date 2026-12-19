import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  checkThemeAllowlist,
  matchesAllowedToken,
  parseCustomPropertyBlocks,
  parseForbiddenTokens,
  parseSpecialMetadata,
  SOLID_FAMILY_TOKENS,
  type SpecialAllowlist,
} from '../check-theme-allowlist.mjs'

// Unit tests for the pure helpers behind `pnpm check:theme-allowlist` (#664).
// Fixtures are inline CSS strings, so each violation shape is pinned without
// touching the real themes.css; the last block runs the real files.

const SPRING: SpecialAllowlist = {
  name: 'season--spring-early',
  allowedTokens: ['--color-theme-*'],
}
const FORBIDDEN = ['--color-surface', '--color-solid', '--color-info']

const check = (css: string, specials: SpecialAllowlist[] = [SPRING]) =>
  checkThemeAllowlist({ css, specials, forbidden: FORBIDDEN })

describe('matchesAllowedToken', () => {
  it('matches a glob prefix', () => {
    expect(matchesAllowedToken('--color-theme-500', ['--color-theme-*'])).toBe(true)
  })

  it('matches an exact name only exactly', () => {
    expect(matchesAllowedToken('--color-vermillion', ['--color-vermillion'])).toBe(true)
    expect(matchesAllowedToken('--color-vermillion-foreground', ['--color-vermillion'])).toBe(false)
  })

  it('rejects a token outside every entry', () => {
    expect(matchesAllowedToken('--color-surface', ['--color-theme-*'])).toBe(false)
  })
})

describe('parseCustomPropertyBlocks', () => {
  it('ignores comments, so a commented-out declaration is not a write', () => {
    const blocks = parseCustomPropertyBlocks(
      'a { /* --color-surface: red; */ --color-theme-50: red; }',
    )
    expect(blocks).toMatchObject([{ selectors: ['a'], tokens: ['--color-theme-50'] }])
  })

  it('reads rules inside @media', () => {
    const css = '@media (x) { :root [data-theme] { --color-solid: var(--color-theme-300); } }'
    expect(parseCustomPropertyBlocks(css)).toMatchObject([
      { selectors: [':root [data-theme]'], tokens: ['--color-solid'] },
    ])
  })

  it('skips a rule that declares no custom property', () => {
    expect(parseCustomPropertyBlocks(':root { transition: --color-theme-50 0.6s; }')).toEqual([])
  })
})

describe('checkThemeAllowlist', () => {
  const palette = (body: string) =>
    `[data-theme="season--spring-early"], :root[data-theme="season--spring-early"] { ${body} }`

  it('passes a Special that writes only its allowed tokens', () => {
    expect(check(palette('--color-theme-50: red; --color-theme-950: blue;'))).toEqual([])
  })

  it('fails a Special that writes a Mode-owned token', () => {
    const violations = check(palette('--color-theme-50: red; --color-surface: white;'))
    expect(violations).toHaveLength(1)
    expect(violations[0]).toMatchObject({ token: '--color-surface' })
    expect(violations[0].reason).toMatch(/Mode-owned/)
  })

  it('fails a Special that writes a token outside its allowlist', () => {
    const violations = check(palette('--color-brand-extra: red;'))
    expect(violations).toMatchObject([{ token: '--color-brand-extra' }])
  })

  it('fails a Special that writes solid directly', () => {
    expect(check(palette('--color-solid: red;'))).toMatchObject([{ token: '--color-solid' }])
  })

  it('fails a block for a Special with no metadata', () => {
    const css = '[data-theme="season--ghost"] { --color-theme-50: red; }'
    expect(check(css)).toMatchObject([{ token: '--color-theme-50' }])
  })

  it('fails a custom property in a block that names no Special', () => {
    expect(check('.foo { --color-theme-50: red; }')).toMatchObject([{ token: '--color-theme-50' }])
  })

  describe('solid re-declaration (#689, #803)', () => {
    it('allows the solid family on bare [data-theme] selectors', () => {
      const decls = SOLID_FAMILY_TOKENS.map((t) => `${t}: var(--color-theme-700);`).join(' ')
      const css = `[data-theme] { ${decls} } .dark[data-theme], .dark [data-theme] { ${decls} }`
      expect(check(css)).toEqual([])
    })

    it('allows it inside the system dark @media block', () => {
      const css = `@media (prefers-color-scheme: dark) {
        :root:not(.light)[data-theme], :root:not(.light) [data-theme] { --color-solid: var(--color-theme-300); }
      }`
      expect(check(css)).toEqual([])
    })

    it('still fails a non-solid token on the same bare selector', () => {
      const css = '[data-theme] { --color-solid: var(--color-theme-700); --color-surface: red; }'
      expect(check(css)).toMatchObject([{ token: '--color-surface' }])
    })

    it('fails a solid value that is not a theme-ramp rung', () => {
      const css = '[data-theme] { --color-solid: red; }'
      expect(check(css)).toMatchObject([{ token: '--color-solid' }])
    })

    it('does not extend the exception to a named Special block', () => {
      const css = '[data-theme="season--spring-early"] { --color-solid: var(--color-theme-700); }'
      expect(check(css)).toMatchObject([{ token: '--color-solid' }])
    })
  })
})

describe('a stylesheet that is not themes.css (backdrop.css)', () => {
  const opts = { extraAllowedTokens: ['--schatten-backdrop-season-*'], ignoreUnnamed: true }
  const run = (css: string) =>
    checkThemeAllowlist({ css, specials: [SPRING], forbidden: FORBIDDEN, ...opts })
  const season = (body: string) => `[data-theme="season--spring-early"] { ${body} }`

  it('allows the extra private tokens in a Special block', () => {
    expect(run(season('--schatten-backdrop-season-1: oklch(0.1 0 0);'))).toEqual([])
  })

  it('fails a Mode-owned token in a Special block (the --color-error case)', () => {
    expect(run(season('--color-error: red;'))).toMatchObject([{ token: '--color-error' }])
  })

  it('fails a token that is neither allowed nor an extra', () => {
    expect(run(season('--schatten-backdrop-other: red;'))).toMatchObject([
      { token: '--schatten-backdrop-other' },
    ])
  })

  it('ignores custom properties in rules that name no Special', () => {
    expect(run('.st-backdrop { --schatten-backdrop-grain: 0.1; }')).toEqual([])
  })

  it('does not relax themes.css: without the extras the same token fails', () => {
    expect(check(season('--schatten-backdrop-season-1: red;'))).toMatchObject([
      { token: '--schatten-backdrop-season-1' },
    ])
  })
})

describe('source parsers', () => {
  it('reads name and allowedTokens from the metadata source', () => {
    const source = `export const SEASONAL_THEME_METADATA = {
      'season--a': { name: 'season--a', allowedTokens: ['--color-theme-*', '--color-indigo'], description: 'x' },
    }`
    expect(parseSpecialMetadata(source)).toEqual([
      { name: 'season--a', allowedTokens: ['--color-theme-*', '--color-indigo'] },
    ])
  })

  it('reads the forbidden list', () => {
    const source =
      "export const FORBIDDEN_SPECIAL_TOKENS = [\n // c\n '--color-a',\n '--color-b',\n] as const"
    expect(parseForbiddenTokens(source)).toEqual(['--color-a', '--color-b'])
  })
})

describe('the real seasonal themes', () => {
  const indexSource = readFileSync('src/themes/seasonal/index.ts', 'utf8')
  const css = readFileSync('src/themes/seasonal/themes.css', 'utf8')

  it('reads all eight Specials from index.ts', () => {
    expect(parseSpecialMetadata(indexSource)).toHaveLength(8)
  })

  it('has no violations in backdrop.css Special blocks', () => {
    const violations = checkThemeAllowlist({
      css: readFileSync('src/styles/backdrop.css', 'utf8'),
      specials: parseSpecialMetadata(indexSource),
      forbidden: parseForbiddenTokens(indexSource),
      extraAllowedTokens: ['--schatten-backdrop-season-*'],
      ignoreUnnamed: true,
    })
    expect(violations).toEqual([])
  })

  it('has no violations', () => {
    const violations = checkThemeAllowlist({
      css,
      specials: parseSpecialMetadata(indexSource),
      forbidden: parseForbiddenTokens(indexSource),
    })
    expect(violations).toEqual([])
  })
})
