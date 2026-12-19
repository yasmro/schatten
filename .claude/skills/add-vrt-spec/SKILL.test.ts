import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

// add-vrt-spec emits a Playwright spec from templates written into SKILL.md.
// The template is a copy of vrt-spec-guideline.md, so a rule change leaves the
// skill generating specs the rule no longer accepts, and nothing fails. This
// test reads the templates out of SKILL.md and holds them to the rule's text.
// Link and anchor integrity is covered by `pnpm check:doc-links`.

const here = dirname(fileURLToPath(import.meta.url))
const skill = readFileSync(join(here, 'SKILL.md'), 'utf8')
const pkg = JSON.parse(readFileSync(join(here, '..', '..', '..', 'package.json'), 'utf8'))
const rule = readFileSync(join(here, '..', '..', 'rules', 'vrt-spec-guideline.md'), 'utf8')

/** The code block that follows the heading starting with `heading`, up to the next `## ` heading. */
function templateBlocks(heading: string): string {
  const start = skill.indexOf(heading)
  if (start === -1) throw new Error(`SKILL.md has no "${heading}" section`)
  const rest = skill.slice(start + heading.length)
  const end = rest.search(/^## /m)
  return end === -1 ? rest : rest.slice(0, end)
}

const templateA = templateBlocks('## Template A — standard')
const templateB = templateBlocks('## Template B — animation')
const templateC = templateBlocks('## Template C — Portal')

// The four tags the rule pins on every axe scan.
const RULE_TAGS = rule.match(/\.withTags\((\[[^\]]+\])\)/)?.[1]

describe('add-vrt-spec SKILL.md ↔ vrt-spec-guideline.md integrity', () => {
  it('reads the rule and the templates (sanity)', () => {
    expect(RULE_TAGS).toBeDefined()
    expect(templateA).toContain('test(')
    expect(templateB).toContain('animation-play-state')
    expect(templateC).toContain('fullPage')
  })

  describe('axe', () => {
    it('pins the WCAG tag set the rule pins, in every template that scans', () => {
      for (const template of [templateA, templateC]) {
        const tags = [...template.matchAll(/\.withTags\((\[[^\]]+\])\)/g)].map((m) => m[1])
        expect(tags.length).toBeGreaterThan(0)
        for (const t of tags) expect(t).toBe(RULE_TAGS)
      }
    })

    it('scopes a standard spec to #storybook-root and a portal spec to the whole page', () => {
      expect(templateA).toContain(".include('#storybook-root')")
      expect(templateC).not.toContain(".include('#storybook-root')")
    })

    it('names the a11y test the way the Tests tab reads it', () => {
      // `<Prefix> / <story> / <light|dark> / a11y` — the rule's title table.
      expect(rule).toContain('/ a11y')
      expect(templateA).toContain('`{Name} / ${story} / ${theme} / a11y`')
      expect(templateA).toContain('`{Name} / ${story} / ${theme}`')
    })

    it('does not list a rule id other than the rule\'s two documented exceptions', () => {
      const ids = [...skill.matchAll(/disableRules\(\[([^\]]*)\]/g)].flatMap((m) =>
        [...(m[1] ?? '').matchAll(/'([^']+)'/g)].map((id) => id[1]),
      )
      for (const id of ids) expect(['color-contrast', 'aria-hidden-focus']).toContain(id)
    })
  })

  describe('wait logic and story url', () => {
    it('carries the three waits the rule requires', () => {
      expect(rule).toContain("waitForLoadState('networkidle')")
      // Template A has a screenshot test and an a11y test, each waiting on its own.
      expect(templateA.match(/waitForLoadState\('networkidle'\)/g)).toHaveLength(2)
      for (const wait of [
        "root.waitFor({ state: 'visible', timeout: 10_000 })",
        "document.querySelector('#storybook-root')",
      ]) {
        expect(templateA, `Template A is missing ${wait}`).toContain(wait)
      }
    })

    it('builds the story url the way the rule does', () => {
      const url = '/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story'
      expect(rule).toContain(url)
      expect(templateA).toContain(url)
      expect(templateC).toContain(url)
    })

    it('names screenshots {story}-{theme}.png', () => {
      expect(rule).toContain('`${story}-${theme}.png`')
      expect(templateA).toContain('`${story}-${theme}.png`')
    })
  })

  describe('animations and portals', () => {
    it('pauses animations with the rule\'s snippet', () => {
      for (const line of ['animation-play-state: paused !important;', 'animation-delay: -0.0001s !important;']) {
        expect(rule).toContain(line)
        expect(templateB).toContain(line)
        expect(templateC).toContain(line)
      }
    })

    it('captures a portal as a full page', () => {
      expect(rule).toContain('{ fullPage: true }')
      expect(templateC).toContain('{ fullPage: true }')
    })

    it('waits for the portal to mount before capture and before axe', () => {
      // One wait for the screenshot test and one for the a11y test of each of C-1 and C-2.
      expect(templateC.match(/waitForSelector/g)?.length).toBeGreaterThanOrEqual(3)
    })
  })

  describe('procedure', () => {
    it('keeps the skill from capturing baselines', () => {
      expect(skill).toContain('must not run `pnpm test:vrt:update`')
    })

    it('regenerates the test catalog, which CI checks', () => {
      expect(skill).toContain('pnpm update:test-catalog')
    })

    it('tells the author to skip a story with the rule\'s comment form', () => {
      // vrt.roster fails an orphaned story, so a skipped story needs `// '<id>' — reason`.
      expect(rule).toContain("// '<id>' — reason")
      expect(skill).toContain("// '<id>' — ")
    })

    it('still describes axe as a devDependency, as package.json has it', () => {
      expect(skill).toContain('ships as a devDependency')
      expect(pkg.devDependencies).toHaveProperty('@axe-core/playwright')
    })
  })
})
