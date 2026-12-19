import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { repoRoot, ruleNames, section, skillsDir } from '../skill-rules'

// refinement-version reconciles a milestone's issues against the rule
// documents it names. A rule added later is never consulted, and the release
// flow it describes can fall out of step with the repository.

const skill = readFileSync(join(skillsDir, 'refinement-version', 'SKILL.md'), 'utf8')
const context = section(skill, 'Schatten-specific context')

describe('refinement-version SKILL.md ↔ .claude/rules/ and the repo', () => {
  it('reads the context section (sanity)', () => {
    expect(context).toContain('Milestones')
  })

  it('points at the rules directory rather than a fixed list', () => {
    // A fixed list goes stale when a rule is added; the directory does not.
    expect(context).toContain('`.claude/rules/*.md`')
    expect(ruleNames.length).toBeGreaterThan(0)
  })

  it('hands off to skills that exist', () => {
    expect(existsSync(join(skillsDir, 'refinement-issue', 'SKILL.md'))).toBe(true)
    expect(skill).toContain('`refinement-issue`')
  })

  it('describes the release flow the changeset config and CLAUDE.md describe', () => {
    const config = JSON.parse(readFileSync(join(repoRoot, '.changeset', 'config.json'), 'utf8'))
    expect(config.baseBranch).toBe('develop')
    expect(context).toContain('released `develop → main`')
  })

  it('uses the milestone name shape of the repository', () => {
    // Milestones are vX.Y.Z; a long-lived `v1+` milestone also exists and is not a release.
    expect(context).toMatch(/named `vX\.Y\.Z`/)
  })
})
