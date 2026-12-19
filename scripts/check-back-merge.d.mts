// TypeScript declarations for scripts/check-back-merge.mjs.

export function backMergeReport(options?: {
  /** Working directory of the git repository. Defaults to the current one. */
  cwd?: string
  /** Release branch ref. Defaults to `origin/main`. */
  main?: string
  /** Integration branch ref. Defaults to `origin/develop`. */
  develop?: string
}): {
  /** True when `main` has commits `develop` lacks. */
  pending: boolean
  /** `git log --oneline develop..main`, one entry per commit. */
  commits: string[]
  /** Markdown for the job summary. */
  summary: string
}
