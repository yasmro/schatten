import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { repoRoot, ruleNames, section, skillsDir } from '../skill-rules'

// refinement-issue tells the model which rule documents to reconcile an issue
// against and what a finished design must contain. Both go stale silently: a
// rule added under .claude/rules/ is never read, and a convention that changed
// (the 1.0 release, the lv1 companion set) is still stated in its old form.

const skill = readFileSync(join(skillsDir, 'refinement-issue', 'SKILL.md'), 'utf8')
const context = section(skill, 'Schatten-specific context')
const named = [...context.matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1] as string)

describe('refinement-issue SKILL.md ↔ .claude/rules/ and the repo', () => {
  it('reads the context section (sanity)', () => {
    expect(named).toContain('component-api-conventions')
  })

  it('names every rule document, so a new rule reaches the reconcile step', () => {
    const missing = ruleNames.filter((name) => !named.includes(name))
    expect(missing, `add these to "Schatten-specific context": ${missing.join(', ')}`).toEqual([])
  })

  it('names no rule document that no longer exists', () => {
    const stale = named.filter((name) => /-(guideline|conventions|architecture|stability|api)$/.test(name) && !ruleNames.includes(name))
    expect(stale).toEqual([])
  })

  it('lists the lv1 companion set, css included', () => {
    // CLAUDE.md: check-lv1-companions requires test, VRT spec and .css next to the .tsx.
    // Read the bullet that lists the files, not the whole section: `.css` is also
    // mentioned in the sentence after it, which would satisfy a looser check.
    const bullet = context.match(/^- A new `lv1` component needs([^\n]*(?:\n {2}[^\n]*)*)/m)?.[1]
    expect(bullet, 'the "A new `lv1` component needs" bullet is missing').toBeDefined()
    const listed = (bullet ?? '').split('(')[0] ?? ''
    for (const file of ['.tsx', '.css', '.stories.tsx', '.test.tsx', '.vrt.spec.ts', 'index.ts']) {
      expect(listed, `lv1 file set is missing ${file}`).toContain(`\`${file}\``)
    }
  })

  it('states the release branch the changeset config uses', () => {
    const config = JSON.parse(readFileSync(join(repoRoot, '.changeset', 'config.json'), 'utf8'))
    expect(context).toContain(`baseBranch is \`${config.baseBranch}\``)
  })

  it('does not say breaking changes are allowed before 1.0', () => {
    // api-stability.md: the contract has been in force since v1.0.0.
    expect(skill).not.toMatch(/pre-1\.0 allows breaking/i)
    expect(context).toContain('`major`')
  })

  it('hands off to a skill that exists', () => {
    expect(skill).toContain('`refinement-version`')
    expect(existsSync(join(skillsDir, 'refinement-version', 'SKILL.md'))).toBe(true)
  })
})
