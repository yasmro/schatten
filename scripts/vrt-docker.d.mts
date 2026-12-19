// TypeScript declarations for scripts/vrt-docker.mjs. Typed consumers
// (scripts/__tests__/vrt-docker.test.ts) import the helpers from a .ts module —
// an explicit .d.mts gives TypeScript a strongly-typed view without converting
// the script to .ts. Mirrors the capture-review-shots.d.mts pattern.

/** The registry path of the official Playwright Docker image. */
export const IMAGE_REPOSITORY: string

/** What the CLI prints, and why, when no Docker daemon answers. */
export const NO_DOCKER_MESSAGE: string

/** The image that ships the browsers for a given @playwright/test version. */
export function imageFor(version: string): string

/** `exec playwright test` plus the caller's arguments, without any bare `--`. */
export function playwrightTestArgs(argv: string[]): string[]

/** The environment that makes `playwright test` use the browser in the container. */
export function connectEnv(port: number): Record<string, string>

/** The `docker` arguments that start `playwright run-server`. */
export function dockerRunArgs(options: {
  image: string
  version: string
  port: number
  name: string
}): string[]

/** Whether anything answers HTTP on the port; always settles. */
export function probeServer(port: number, timeoutMs?: number): Promise<boolean>

/** N from Playwright's `Running N tests` line, or undefined when absent. */
export function parseRunningCount(output: string): number | undefined

/** The exit code for a run; a zero exit that ran no tests becomes a failure. */
export function resolveExitCode(run: {
  code: number | null
  signal: string | null
  output: string
  argv: string[]
}): { code: number; reason?: string }
