import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { expect, test } from '@playwright/test'
// Import from the string-only `.html.ts` module to keep this spec free
// of the React component graph — Playwright's Babel pipeline mis-parses
// `*.css` side-effect imports that the lv1 React layer brings in.
// See `cssApiSamples.html.ts` header for the full rationale.
import { dialogFooterHtml, fixtureChromeCss, vanillaHtml } from './__fixtures__/cssApiSamples.html'

/*
 * Dist-artifact VRT for the framework-agnostic CSS surface.
 *
 * Loads the *built* `dist/schatten.css` (and per-component
 * `dist/css/<slug>.css` subpaths from #291) via `page.setContent()` —
 * Storybook is **not** in the loop. Pairs the dist styles with the
 * same vanilla markup the parity story uses
 * (`src/docs/__fixtures__/cssApiSamples.tsx`), so drift between
 * source-mode (Storybook globals.css → Tailwind v4 compile of each
 * `Component.css`) and the built dist file surfaces as a snapshot
 * diff in *this* spec — the parity-comparison snapshot in
 * `CSSApi.vrt.spec.ts` keeps passing because that one renders
 * source-mode on both sides.
 *
 * **Requires a built `dist/`**. `scripts/ensure-dist.mjs` (run by
 * `pnpm test:vrt:dist`) checks for it and prints a friendly error if
 * it is missing. CI's VRT job has `pnpm build` prepended for the
 * same reason — see `.github/workflows/vrt.yml`.
 *
 * Tracked by #277.
 */

const DIST_SCHATTEN_CSS = resolve('dist/schatten.css')
const DIST_CSS_DIR = resolve('dist/css')
const DIST_RESET_CSS = resolve('dist/reset.css')
/*
 * The two token entries a per-component consumer imports — the same files
 * `package.json` exports as `./core/tokens` and `./themes/default`. They are
 * read through `readCssWithImports`: a `setContent` page has no URL, so a
 * relative `@import` left in a `<style>` loads nothing. Listing the token
 * files by hand instead drifted from the entries (#674): `animation.css` was
 * missing, and `themes/default/index.css` was inlined as two dead `@import`s,
 * so the page never saw the default theme's font stacks.
 */
const DIST_TOKENS = resolve('dist/core/tokens/index.css')
const DIST_DEFAULT_THEME = resolve('dist/themes/default/index.css')

/*
 * The brand fonts Storybook loads (`brandFonts.css`, #644), served to the
 * `setContent` pages from `node_modules`. A `setContent` page has no URL to
 * resolve the packages' relative `./files/…` against, so each `@import` is
 * inlined and its URLs point at a made-up origin that `page.route` answers.
 */
const BRAND_FONTS_CSS = resolve('src/docs/__fixtures__/brandFonts.css')
const FONT_ORIGIN = 'http://brand-fonts.invalid'

function readBrandFontsCss(): string {
  const css = readFileSync(BRAND_FONTS_CSS, 'utf8').replace(
    /^@import "(@fontsource\/[^/]+)\/([^"]+)";$/gm,
    (_, pkg: string, file: string) =>
      readFileSync(resolve('node_modules', pkg, file), 'utf8').replaceAll(
        'url(./files/',
        `url(${FONT_ORIGIN}/${pkg}/files/`,
      ),
  )
  // An `@import` the pattern above did not inline would stay in the page and
  // fail to load without an error, so the text would fall back to the OS fonts.
  const leftover = css.match(/^\s*@import\b.*$/m)
  if (leftover) {
    throw new Error(
      `brandFonts.css: could not inline \`${leftover[0].trim()}\`. Write each font as \`@import "@fontsource/<package>/<file>.css";\` on its own line.`,
    )
  }
  return css
}

/**
 * One family per brand stack, with a character from the subset it must
 * cover. `document.fonts.load()` rejects when a file fails to load and
 * returns no faces when none matches, so either way the test fails instead
 * of capturing the OS fallback.
 */
const BRAND_FONT_PROBES = [
  { font: '400 16px "Hanken Grotesk"', text: 'a' },
  { font: '400 16px "LINE Seed JP"', text: 'あ' },
  { font: '400 16px "EB Garamond"', text: 'a' },
  { font: '400 16px "Noto Serif JP"', text: 'あ' },
  { font: '400 16px "Fira Code"', text: 'a' },
  { font: '400 16px "M PLUS 1 Code"', text: 'あ' },
]

async function expectBrandFontsLoaded(page: import('@playwright/test').Page) {
  const missing = await page.evaluate(async (probes) => {
    const results = await Promise.all(
      probes.map(async ({ font, text }) =>
        (await document.fonts.load(font, text)).length > 0 ? null : font,
      ),
    )
    return results.filter((font) => font !== null)
  }, BRAND_FONT_PROBES)
  expect(missing, 'brand fonts that did not load').toEqual([])
}

const brandFontsCss = readBrandFontsCss()

test.beforeEach(async ({ page }) => {
  await page.route(`${FONT_ORIGIN}/**`, (route) =>
    route.fulfill({
      path: resolve('node_modules', new URL(route.request().url()).pathname.slice(1)),
      headers: { 'Access-Control-Allow-Origin': '*' },
    }),
  )
})

/**
 * Read a CSS file from disk. Throws a friendly error if the dist file
 * is missing — usually means `pnpm build` was skipped before running
 * this spec.
 */
function readCss(absPath: string): string {
  if (!existsSync(absPath)) {
    throw new Error(
      `${absPath} not found. ` +
        'Run `pnpm build` before this spec (or use `pnpm test:vrt:dist` which checks for you). ' +
        'See `scripts/ensure-dist.mjs`.',
    )
  }
  return readFileSync(absPath, 'utf8')
}

/**
 * Read a CSS entry with its relative `@import`s inlined in place, the way a
 * browser loading the file from its URL would resolve them.
 */
function readCssWithImports(absPath: string): string {
  return readCss(absPath).replace(/@import\s+["'](\.[^"']+)["']\s*;/g, (_, relative: string) =>
    readCssWithImports(resolve(dirname(absPath), relative)),
  )
}

/**
 * Wrap a markup body in a standalone HTML document. Theme is applied
 * via `<html class="dark">` so the dist's `.dark`-scoped selectors
 * fire without any JS — matches the production cascade (see
 * src/styles/globals.css and dist's @custom-variant declaration).
 *
 * The fixture chrome `<style>` is included so the layout grid renders
 * identically to the parity-comparison story; it has the
 * `.cssapi-fixture__*` prefix and never collides with `.st-*`. The brand
 * fonts make the page render text the way Storybook does.
 */
function buildHtml(theme: 'light' | 'dark', cssBlocks: string[], body: string): string {
  return `<!DOCTYPE html>
<html lang="en"${theme === 'dark' ? ' class="dark"' : ''}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>${cssBlocks.join('\n')}</style>
    <style>${fixtureChromeCss}</style>
    <style>${brandFontsCss}</style>
  </head>
  <body>
    <div class="cssapi-fixture">${body}</div>
  </body>
</html>`
}

/*
 * One worker runs this file's tests in order, despite `fullyParallel` (#731).
 * The file opens with two full-page captures of the whole stylesheet
 * (1280x4462 each). In parallel they start together with the first
 * per-component tests, in the same browser container, and on a 4-core runner a
 * 1280x720 capture of one of those then sometimes did not finish within the 5s
 * `toHaveScreenshot` timeout. A longer timeout would leave the overlap in place.
 *
 * `default` rather than `serial`: a failing slug must not skip the others.
 */
test.describe.configure({ mode: 'default' })

const themes = ['light', 'dark'] as const

/**
 * Check that the brand fonts load, wait for them, then pause animations + transitions so
 * portal-mounted Tooltip / Dialog / Toast / Spinner / Select keyframes
 * settle deterministically. Same snippet as `CSSApi.vrt.spec.ts`.
 */
async function pauseAnimations(page: import('@playwright/test').Page) {
  await expectBrandFontsLoaded(page)
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-play-state: paused !important;
        animation-delay: -0.0001s !important;
        transition: none !important;
      }
    `,
  })
}

// ─────────────────────────────────────────────────────────────────────
// Integrated stylesheet — `@yasmro/schatten/schatten.css`
// ─────────────────────────────────────────────────────────────────────

for (const theme of themes) {
  test(`CSS API dist / schatten.css / ${theme}`, async ({ page }) => {
    const distCss = readCss(DIST_SCHATTEN_CSS)
    const html = buildHtml(theme, [distCss], vanillaHtml)
    await page.setContent(html, { waitUntil: 'load' })
    await pauseAnimations(page)
    await expect(page).toHaveScreenshot(`dist-schatten-css-${theme}.png`, {
      fullPage: true,
    })
  })
}

// ─────────────────────────────────────────────────────────────────────
// Per-component subpaths — `@yasmro/schatten/css/<slug>`
//
// Smoke test that each per-component CSS file ships a usable visual
// when imported alone (the #291 DoD #4 promise: "import the subpath
// and the styles apply"). Tokens + default theme are layered in
// because the per-component CSS deliberately ships *only* the
// component rules — tokens are a separate subpath
// (`@yasmro/schatten/core/tokens`).
// ─────────────────────────────────────────────────────────────────────

/**
 * Discover lv1 component slugs by reading `src/components/lv1/` at
 * spec-load time. This mirrors `scripts/lv1-slugs.mjs` — the
 * authoritative discovery rules live there (used by `pnpm build` /
 * `pnpm test:vrt:dist`). The logic is inlined here rather than
 * imported because Playwright compiles this spec through Babel,
 * which doesn't handle `.mjs` imports from `.ts` cleanly.
 *
 * Discovery contract (kept in sync with `scripts/lv1-slugs.mjs`):
 *
 * - A `src/components/lv1/<Name>/` directory qualifies as an lv1
 *   when it contains `<Name>.tsx`. Excludes `__snapshots__` etc.
 * - The slug is the lowercased component name (matches the
 *   `.st-<block>` class API convention).
 * - Components without `<Name>.css` are skipped (they have no
 *   per-component `dist/css/<slug>.css` to render). `pnpm build`
 *   throws if any lv1 is missing its CSS — see
 *   `discoverLv1WithCss()` in `scripts/lv1-slugs.mjs`.
 *
 * If you change the discovery rules here, update
 * `scripts/lv1-slugs.mjs` in the same commit (and vice versa).
 */
const LV1_DIR = resolve('src/components/lv1')

const PER_COMPONENT: ReadonlyArray<{ slug: string }> = readdirSync(LV1_DIR)
  .filter((name) => {
    const dir = join(LV1_DIR, name)
    if (!statSync(dir).isDirectory()) return false
    if (!existsSync(join(dir, `${name}.tsx`))) return false
    // Skip components without a `.css` file. `pnpm build` will have
    // thrown earlier in that case; this defensive filter keeps the
    // spec self-consistent if a contributor runs VRT against a
    // stale `dist/`.
    if (!existsSync(join(dir, `${name}.css`))) return false
    return true
  })
  .map((name) => ({ slug: name.toLowerCase() }))

/**
 * Extract the `<section data-component="${slug}">…</section>` block
 * out of the fixture. Falls back to the full fixture if the slug
 * isn't found (defensive — would indicate a fixture / spec drift
 * which surfaces as a snapshot diff anyway).
 */
function isolateSection(slug: string): string {
  const re = new RegExp(`<section[^>]*data-component="${slug}"[^>]*>[\\s\\S]*?</section>`, 'i')
  const match = vanillaHtml.match(re)
  if (!match) {
    throw new Error(
      `CSSApiDist: no <section data-component="${slug}"> in vanillaHtml. ` +
        'Add the matching fixture sample, or remove this slug from PER_COMPONENT.',
    )
  }
  return match[0]
}

// Per-component files that style an lv1 they sit on, and so need that lv1's
// file next to them. Field's badges are `.st-badge`s: a consumer of
// `css/field` alone also imports `css/badge` (see Field.css, README). MultiSelect
// and TagsInput draw their values with `.st-tag`, so they need `css/tag`.
const REQUIRES_CSS: Readonly<Record<string, readonly string[]>> = {
  field: ['badge'],
  multiselect: ['tag'],
  tagsinput: ['tag'],
}

for (const { slug } of PER_COMPONENT) {
  for (const theme of themes) {
    test(`CSS API dist / css/${slug}.css / ${theme}`, async ({ page }) => {
      const componentCss = [slug, ...(REQUIRES_CSS[slug] ?? [])]
        .map((name) => readCss(resolve(DIST_CSS_DIR, `${name}.css`)))
        .join('\n')
      // Tokens + default theme have to be layered in because the
      // per-component file ships only the `.st-*` rules. This is the
      // realistic consumer setup — they `@import` tokens once and
      // each subpath separately.
      const tokenCss = readCssWithImports(DIST_TOKENS)
      const defaultTheme = readCssWithImports(DIST_DEFAULT_THEME)
      const section = isolateSection(slug)

      // `@yasmro/schatten/reset.css` is part of that setup (#710): without
      // it the page has the browser's own input border and a black `body`.
      const resetCss = readCss(DIST_RESET_CSS)

      const html = buildHtml(theme, [resetCss, tokenCss, defaultTheme, componentCss], section)
      await page.setContent(html, { waitUntil: 'load' })
      await pauseAnimations(page)
      // Shot of the section, not the 1280x720 page: `maxDiffPixelRatio` is a
      // share of the image, so on the whole page another component's render
      // stayed under it (accordion's baseline swapped for badge's passed, #757).
      await expect(page.locator('section[data-component]')).toHaveScreenshot(
        `dist-css-${slug}-${theme}.png`,
      )
    })
  }
}

// ─────────────────────────────────────────────────────────────────────
// Dialog footer order — `@yasmro/schatten/schatten.css`, no Tailwind
//
// The React Dialog emits its footer in focus order (action → cancel →
// separator → sub-action) and relies on `order` in Dialog.css to lay it
// out. Storybook loads Tailwind, so its VRT cannot tell whether that
// layout comes from the dist or from a stray utility class (#575). This
// renders the same DOM order against the dist alone, at both sides of
// the 640px footer breakpoint, and asserts the geometry as well as the
// pixels.
// ─────────────────────────────────────────────────────────────────────

const footerViewports = [
  { name: 'mobile', width: 375, height: 667 },
  { name: 'desktop', width: 800, height: 600 },
] as const

for (const viewport of footerViewports) {
  test(`CSS API dist / dialog footer order / ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    const html = buildHtml('light', [readCss(DIST_SCHATTEN_CSS)], dialogFooterHtml)
    await page.setContent(html, { waitUntil: 'load' })
    await pauseAnimations(page)

    const box = async (selector: string) => {
      const b = await page.locator(selector).boundingBox()
      if (!b) throw new Error(`${selector} is not rendered`)
      return b
    }
    const action = await box('.st-dialog__action')
    const cancel = await box('.st-dialog__cancel')
    const subAction = await box('.st-dialog__sub-action')

    if (viewport.name === 'mobile') {
      // Stacked: visual order equals DOM order, separator shown.
      expect(action.y).toBeLessThan(cancel.y)
      expect(cancel.y).toBeLessThan(subAction.y)
      await expect(page.locator('.st-dialog__separator')).toBeVisible()
    } else {
      // Row: SubAction … Cancel Action, separator hidden.
      expect(subAction.x).toBeLessThan(cancel.x)
      expect(cancel.x).toBeLessThan(action.x)
      await expect(page.locator('.st-dialog__separator')).toBeHidden()
    }

    await expect(page).toHaveScreenshot(`dist-dialog-footer-${viewport.name}.png`)
  })
}

// ─────────────────────────────────────────────────────────────────────
// reset.css — `@yasmro/schatten/reset.css` (#710)
//
// The per-component files carry no preflight. `.st-input` leaves the
// browser's own input border alone, and `body` takes its surface and ink
// from the reset, so a consumer of `css/<slug>` needs `reset.css` to get the
// `schatten.css` rendering. Read in a real browser, with the reset left out
// as the control, so the assertion fails if the file stops doing its job.
// ─────────────────────────────────────────────────────────────────────

test('CSS API dist / reset.css removes the native input border and paints the body in dark mode', async ({
  page,
}) => {
  const tokens = [readCssWithImports(DIST_TOKENS), readCssWithImports(DIST_DEFAULT_THEME)]
  const inputCss = readCss(resolve(DIST_CSS_DIR, 'input.css'))
  const section = isolateSection('input')

  const probe = async (withReset: boolean) => {
    const blocks = withReset
      ? [readCss(DIST_RESET_CSS), ...tokens, inputCss]
      : [...tokens, inputCss]
    await page.setContent(buildHtml('dark', blocks, section), { waitUntil: 'load' })
    return page.evaluate(() => {
      const input = document.querySelector('.st-input')
      if (!input) throw new Error('.st-input is not rendered')
      return {
        borderStyle: getComputedStyle(input).borderTopStyle,
        borderWidth: getComputedStyle(input).borderTopWidth,
        bodyBackground: getComputedStyle(document.body).backgroundColor,
      }
    })
  }

  const without = await probe(false)
  expect(without.borderStyle).toBe('inset')
  expect(without.bodyBackground).toBe('rgba(0, 0, 0, 0)')

  const withReset = await probe(true)
  expect(withReset.borderWidth).toBe('0px')
  expect(withReset.bodyBackground).not.toBe('rgba(0, 0, 0, 0)')
})
