// TypeScript declarations for scripts/vrt-storybook-server.mjs.
import type { Server } from 'node:http'

/** Where the Storybook build for the Playwright specs is written. */
export const OUT_DIR: string

/** The file a request URL points at, or `null` when it is malformed or leaves `root`. */
export function resolveRequestPath(root: string, url: string): string | null

/** An unstarted HTTP server for the files under `root`. */
export function createStaticServer(root: string): Server
