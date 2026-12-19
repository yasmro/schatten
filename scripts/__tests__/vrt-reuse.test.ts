import { describe, expect, it } from 'vitest'
import { decideVrtReuse, isRunOfPullRequest } from '../vrt-reuse.mjs'

// A title / body edit does not repeat VRT; it reuses the result of the
// previous run on the same commit (vrt.yml, #726). #752 found two ways that
// reuse reported a passing vrt that was not: a Re-run that failed after the
// run the edit looked at, and a run of another PR from the same branch.

const PR = 736

function run(id: number, over: Partial<{ name: string; status: string }> = {}) {
  return { id, name: `fix: x (#${PR})`, status: 'completed', ...over }
}

function vrt(conclusion: string | null, completedAt: string | null) {
  return { name: 'vrt', conclusion, completed_at: completedAt }
}

describe('isRunOfPullRequest', () => {
  it('matches the PR number at the end of the run name', () => {
    expect(isRunOfPullRequest(`fix: x (#${PR})`, PR)).toBe(true)
  })

  it('does not match another PR from the same branch', () => {
    expect(isRunOfPullRequest('fix: x (#737)', PR)).toBe(false)
  })

  it('does not match a number that only ends the same way', () => {
    expect(isRunOfPullRequest('fix: x (#1736)', PR)).toBe(false)
  })

  it('does not match a run with no PR number', () => {
    expect(isRunOfPullRequest('VRT', PR)).toBe(false)
  })
})

describe('decideVrtReuse', () => {
  it('runs VRT when no earlier run is of this PR', () => {
    const d = decideVrtReuse({
      runs: [run(1, { name: 'fix: x (#737)' })],
      jobsByRunId: {},
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('run')
  })

  it('reuses a passing vrt of an earlier run', () => {
    const d = decideVrtReuse({
      runs: [run(1)],
      jobsByRunId: { 1: [vrt('success', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('reuse')
  })

  it('ignores the current run', () => {
    const d = decideVrtReuse({
      runs: [run(9)],
      jobsByRunId: { 9: [vrt('success', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('run')
  })

  it('waits while an earlier run is still going', () => {
    const d = decideVrtReuse({
      runs: [run(1, { status: 'in_progress' })],
      jobsByRunId: {},
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('wait')
  })

  it('runs VRT when the earlier vrt failed', () => {
    const d = decideVrtReuse({
      runs: [run(1)],
      jobsByRunId: { 1: [vrt('failure', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('run')
  })

  it('runs VRT when a Re-run of an older run failed after a newer run passed (#752)', () => {
    // Run 3 reused the success of run 1. Run 1 was then re-run and its vrt
    // failed. The latest result on the commit is the failure.
    const d = decideVrtReuse({
      runs: [run(1), run(3)],
      jobsByRunId: {
        1: [vrt('failure', '2026-01-01T00:20:00Z')],
        3: [vrt('success', '2026-01-01T00:10:00Z')],
      },
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('run')
  })

  it('reuses when the newest vrt passed even though an older one failed', () => {
    const d = decideVrtReuse({
      runs: [run(1), run(3)],
      jobsByRunId: {
        1: [vrt('failure', '2026-01-01T00:00:00Z')],
        3: [vrt('success', '2026-01-01T00:10:00Z')],
      },
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('reuse')
  })

  it('does not reuse the success of another PR from the same branch (#752)', () => {
    const d = decideVrtReuse({
      runs: [run(1, { name: 'fix: x (#737)' })],
      jobsByRunId: { 1: [vrt('success', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('run')
  })

  it('runs VRT when an earlier run has no vrt job', () => {
    const d = decideVrtReuse({
      runs: [run(1)],
      jobsByRunId: { 1: [] },
      prNumber: PR,
      currentRunId: 9,
    })
    expect(d.action).toBe('run')
  })
})
