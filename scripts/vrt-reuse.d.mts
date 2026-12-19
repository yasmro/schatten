// TypeScript declarations for scripts/vrt-reuse.mjs.

export function isRunOfPullRequest(name: string, prNumber: number): boolean

export interface VrtRun {
  id: number
  run_number: number
  name: string
  status: string
}

export interface VrtJob {
  name: string
  conclusion: string | null
  completed_at: string | null
}

export function decideVrtReuse(input: {
  runs: VrtRun[]
  jobsByRunId: Record<number, VrtJob[]>
  prNumber: number
  currentRunId: number
  currentRunNumber: number
}): { action: 'reuse' | 'run' | 'wait'; reason: string }
