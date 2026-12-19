// TypeScript declarations for scripts/vrt-storybook-server.mjs.
import type { Server } from 'node:http'

/** The parent of the per-run Storybook build directories. */
export const OUT_ROOT: string

/** Printed to stdout once the server listens. */
export const READY_LINE: string

/** Matches READY_LINE; passed as `webServer.wait.stdout`. */
export const READY_PATTERN: RegExp

/** Remove old `<root>/run-<time>-<pid>` directories, keeping running ones and the newest `keep`. */
export function pruneResultDirs(root: string, keep: number): void

/** Create `<root>/<port>-<pid>` and remove directories whose process is gone. */
export function prepareOutDir(root: string, port: number, pid: number): string

/** The file a request URL points at, or `null` when it is malformed or leaves `root`. */
export function resolveRequestPath(root: string, url: string): string | null

/** An unstarted HTTP server for the files under `root`. */
export function createStaticServer(root: string): Server
