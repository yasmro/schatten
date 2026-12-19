// Decides whether a title / body edit of a PR may reuse the `vrt` result of an
// earlier run on the same commit (.github/workflows/vrt.yml, #726 / #752).
//
// The workflow gathers the runs and jobs through the API and passes them in, so
// the decision itself is a pure function with unit tests.
//
// Two things went wrong when the workflow picked "the run with the highest
// run number" (#752):
//   - A Re-run of an older run can fail after a newer run reused its success.
//     The newest *result* is the one to look at, not the newest run.
//   - A run of another PR from the same branch (opened against another base)
//     shares the commit. The run name ends with the PR number, so it is told
//     apart by that.

/**
 * True when `name` is the name of a run of pull request `prNumber`. vrt.yml
 * names its runs `<title> (#<number>)`.
 */
export function isRunOfPullRequest(name, prNumber) {
  return typeof name === 'string' && name.endsWith(`(#${prNumber})`)
}

/**
 * @param {{
 *   runs: Array<{ id: number, run_number: number, name: string, status: string }>,
 *   jobsByRunId: Record<number, Array<{ name: string, conclusion: string | null, completed_at: string | null }>>,
 *   prNumber: number,
 *   currentRunId: number,
 *   currentRunNumber: number,
 * }} input `runs` are the runs on the PR's head commit.
 * @returns {{ action: 'reuse' | 'run' | 'wait', reason: string }}
 */
export function decideVrtReuse({ runs, jobsByRunId, prNumber, currentRunId, currentRunNumber }) {
  // Only runs that started before this one. Two edits in a row would otherwise
  // wait for each other until the deadline.
  const candidates = runs.filter(
    (r) => r.id !== currentRunId && r.run_number < currentRunNumber && isRunOfPullRequest(r.name, prNumber),
  )
  if (candidates.length === 0) return { action: 'run', reason: 'No earlier run of this PR on this commit.' }

  const unfinished = candidates.find((r) => r.status !== 'completed')
  if (unfinished) return { action: 'wait', reason: `Run ${unfinished.id} is still running.` }

  // The vrt job that finished last, across every earlier run.
  let latest
  for (const r of candidates) {
    for (const job of jobsByRunId[r.id] ?? []) {
      if (job.name !== 'vrt' || !job.completed_at) continue
      if (!latest || Date.parse(job.completed_at) > Date.parse(latest.completed_at)) latest = { ...job, runId: r.id }
    }
  }
  if (!latest) return { action: 'run', reason: 'No earlier run has a finished vrt.' }
  if (latest.conclusion !== 'success') {
    return { action: 'run', reason: `The latest vrt (run ${latest.runId}) is ${latest.conclusion}.` }
  }
  return { action: 'reuse', reason: `The latest vrt (run ${latest.runId}) passed.` }
}
