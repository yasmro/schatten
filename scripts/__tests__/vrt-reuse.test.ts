import { describe, expect, it } from 'vitest'
import { decideVrtReuse, isRunOfPullRequest } from '../vrt-reuse.mjs'

// A title / body edit does not repeat VRT; it reuses the result of the
// previous run on the same commit (vrt.yml, #726). #752 found two ways that
// reuse reported a passing vrt that was not: a Re-run that failed after the
// run the edit looked at, and a run of another PR from the same branch.

const PR = 736

function run(id: number, over: Partial<{ name: string; status: string }> = {}) {
  // The run number follows the id in these cases; the current run is 9.
  return { id, run_number: id, name: `fix: x (#${PR})`, status: 'completed', ...over }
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

  it('does not match a title that names another PR before the number', () => {
    expect(isRunOfPullRequest(`x (#${PR}) y (#737)`, PR)).toBe(false)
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
      currentRunNumber: 9,
    })
    expect(d.action).toBe('run')
  })

  it('reuses a passing vrt of an earlier run', () => {
    const d = decideVrtReuse({
      runs: [run(1)],
      jobsByRunId: { 1: [vrt('success', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('reuse')
  })

  it('does not wait for a run that started after this one', () => {
    // Two edits in a row: each would wait for the other for 12 minutes.
    const d = decideVrtReuse({
      runs: [run(1), run(10, { status: 'in_progress' })],
      jobsByRunId: { 1: [vrt('success', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('reuse')
  })

  it('does not look at the result of a run that started after this one', () => {
    const d = decideVrtReuse({
      runs: [run(10)],
      jobsByRunId: { 10: [vrt('success', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('run')
  })

  for (const conclusion of ['cancelled', 'skipped', 'timed_out', 'neutral', null]) {
    it(`runs VRT when the latest vrt is ${conclusion}`, () => {
      const d = decideVrtReuse({
        runs: [run(1)],
        jobsByRunId: { 1: [vrt(conclusion, '2026-01-01T00:00:00Z')] },
        prNumber: PR,
        currentRunId: 9,
        currentRunNumber: 9,
      })
      expect(d.action).toBe('run')
    })
  }

  it('ignores a vrt job that has not finished', () => {
    const d = decideVrtReuse({
      runs: [run(1)],
      jobsByRunId: { 1: [vrt('success', null)] },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('run')
  })

  it('ignores jobs that are not named vrt', () => {
    const d = decideVrtReuse({
      runs: [run(1)],
      jobsByRunId: {
        1: [{ name: 'vrt-shard (1)', conclusion: 'success', completed_at: '2026-01-01T00:00:00Z' }],
      },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('run')
  })

  it('ignores the current run', () => {
    const d = decideVrtReuse({
      runs: [run(9)],
      jobsByRunId: { 9: [vrt('success', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('run')
  })

  it('waits while an earlier run is still going', () => {
    const d = decideVrtReuse({
      runs: [run(1, { status: 'in_progress' })],
      jobsByRunId: {},
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('wait')
  })

  it('runs VRT when the earlier vrt failed', () => {
    const d = decideVrtReuse({
      runs: [run(1)],
      jobsByRunId: { 1: [vrt('failure', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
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
      currentRunNumber: 9,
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
      currentRunNumber: 9,
    })
    expect(d.action).toBe('reuse')
  })

  it('does not reuse the success of another PR from the same branch (#752)', () => {
    const d = decideVrtReuse({
      runs: [run(1, { name: 'fix: x (#737)' })],
      jobsByRunId: { 1: [vrt('success', '2026-01-01T00:00:00Z')] },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('run')
  })

  it('runs VRT when an earlier run has no vrt job', () => {
    const d = decideVrtReuse({
      runs: [run(1)],
      jobsByRunId: { 1: [] },
      prNumber: PR,
      currentRunId: 9,
      currentRunNumber: 9,
    })
    expect(d.action).toBe('run')
  })
})
