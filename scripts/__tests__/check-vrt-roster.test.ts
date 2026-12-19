import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { allRosterProblems, loadedIds, rosterIds, rosterProblems } from '../check-vrt-roster.mjs'

function component(stories: string[], spec: string) {
  const root = mkdtempSync(path.join(tmpdir(), 'vrt-roster-'))
  const dir = path.join(root, 'src/components/lv1/Input')
  mkdirSync(dir, { recursive: true })
  writeFileSync(
    path.join(dir, 'Input.stories.tsx'),
    stories.map((name) => `export const ${name}: Story = {}`).join('\n'),
  )
  writeFileSync(path.join(dir, 'Input.vrt.spec.ts'), spec)
  mkdirSync(path.join(root, 'src/components/lv2'), { recursive: true })
  return { root, dir }
}

describe('rosterIds', () => {
  it('reads quoted ids of an as-const array and skips comments and theme arrays', () => {
    const source = [
      "// 'ghost' — skipped on purpose",
      'const stories = [',
      "  'sizes',",
      "  // 'commented-out',",
      "  'error-state',",
      '] as const',
      "const themes = ['light', 'dark'] as const",
    ].join('\n')
    expect(rosterIds(source)).toEqual([
      { id: 'sizes', line: 3 },
      { id: 'error-state', line: 5 },
    ])
  })

  it('reads the id of an object roster, not its other strings', () => {
    const source = "const stories = [{ id: 'sizes', settle: '.st-avatar__image' }] as const"
    expect(rosterIds(source).map((r) => r.id)).toEqual(['sizes'])
  })
})

describe('loadedIds', () => {
  it('reads ids passed to open() and written in story URLs, not variables', () => {
    const source = [
      "const STORY_ID_PREFIX = 'components-lv1-tabs'",
      '  await page.goto(`/iframe.html?id=\u0024{STORY_ID_PREFIX}--\u0024{story}&viewMode=story`)',
      "  await open(page, 'default')",
      '  await page.goto(`/iframe.html?id=\u0024{STORY_ID_PREFIX}--in-dialog&viewMode=story`)',
      "const URL = '/iframe.html?id=components-lv1-dropdownmenu--submenu&globals=theme:light'",
      "// await open(page, 'commented')",
    ].join('\n')
    expect(
      loadedIds(source)
        .map((r) => r.id)
        .sort(),
    ).toEqual(['default', 'in-dialog', 'submenu'])
  })
})

describe('rosterProblems', () => {
  it('passes when every rostered id is a story id', () => {
    const { dir } = component(
      ['Sizes', 'ErrorState'],
      "const stories = ['sizes', 'error-state'] as const",
    )
    expect(rosterProblems(dir)).toEqual([])
  })

  it('reports an id that resolves only by prefix redirect, with the story it reaches', () => {
    const { dir } = component(['ErrorState'], "const stories = [\n  'error',\n] as const")
    const [problem] = rosterProblems(dir)
    expect(problem).toMatchObject({ id: 'error', line: 2 })
    expect(problem.message).toContain("'error-state'")
  })

  it('reports an id that matches no story at all', () => {
    const { dir } = component(['Sizes'], "const stories = ['sizez'] as const")
    expect(rosterProblems(dir)[0].message).toBe("'sizez' is not a story id")
  })

  it('checks the ids an interaction spec loads', () => {
    const { dir } = component(['Default'], '')
    writeFileSync(path.join(dir, 'Input.interaction.vrt.spec.ts'), "await open(page, 'defualt')\n")
    expect(rosterProblems(dir)[0]).toMatchObject({ id: 'defualt', line: 1 })
  })

  it('walks every lv1 and lv2 component', () => {
    const { root } = component(['Sizes'], "const stories = ['nope'] as const")
    expect(allRosterProblems(root)).toHaveLength(1)
  })
})
