import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { backMergeReport } from '../check-back-merge.mjs'

// Release flow: develop → main (release PR), then main → develop (back-merge).
// A forgotten back-merge leaves develop's version / changeset / CHANGELOG out
// of step with what was published (v0.11.0, #395). The check is "main is an
// ancestor of develop", so the cases build the two histories for real.

let repo: string

function git(...args: string[]) {
  return execFileSync('git', args, { cwd: repo, encoding: 'utf8' }).trim()
}

function commit(file: string, message: string) {
  writeFileSync(join(repo, file), message)
  git('add', file)
  git('-c', 'user.name=t', '-c', 'user.email=t@example.com', 'commit', '-m', message)
}

beforeEach(() => {
  repo = mkdtempSync(join(tmpdir(), 'back-merge-'))
  git('init', '-q', '-b', 'main')
  commit('a', 'initial')
  git('branch', 'develop')
})

afterEach(() => {
  rmSync(repo, { recursive: true, force: true })
})

describe('backMergeReport', () => {
  it('is not pending when develop contains all of main', () => {
    git('checkout', '-q', 'develop')
    commit('b', 'feature on develop')
    expect(backMergeReport({ cwd: repo, main: 'main', develop: 'develop' })).toMatchObject({
      pending: false,
      commits: [],
    })
  })

  it('is pending when main has a commit develop lacks', () => {
    commit('release', 'chore(release): version v9.9.9')
    const report = backMergeReport({ cwd: repo, main: 'main', develop: 'develop' })
    expect(report.pending).toBe(true)
    expect(report.commits).toEqual([expect.stringContaining('chore(release): version v9.9.9')])
  })

  it('is not pending once main is merged back into develop', () => {
    commit('release', 'release commit')
    git('checkout', '-q', 'develop')
    commit('feature', 'feature on develop')
    git(
      '-c',
      'user.name=t',
      '-c',
      'user.email=t@example.com',
      'merge',
      '--no-ff',
      '-m',
      'back-merge',
      'main',
    )
    expect(backMergeReport({ cwd: repo, main: 'main', develop: 'develop' }).pending).toBe(false)
  })

  it('renders the recovery steps in the summary when pending', () => {
    commit('release', 'release commit')
    const { summary } = backMergeReport({ cwd: repo, main: 'main', develop: 'develop' })
    expect(summary).toContain('BACK-MERGE PENDING')
    expect(summary).toContain('gh pr create --base develop --head main')
  })

  it('throws when a branch does not exist, so a failed fetch is not read as "in sync"', () => {
    expect(() => backMergeReport({ cwd: repo, main: 'main', develop: 'nope' })).toThrow()
  })
})
