#!/usr/bin/env node
// Build Storybook once and serve the static output for the Playwright specs
// (#85). `playwright.config.ts` starts this as its `webServer`.
//
// The dev server compiled modules on demand, which made every page load take
// about twice as long as serving a finished build. `storybook build` itself
// takes a few seconds.
//
// The server is `node:http` on purpose: the specs load pages from several
// workers at once, `python -m http.server` dropped requests under that load,
// and serving files from one directory needs no dependency.
//
// Run as `node scripts/vrt-storybook-server.mjs <port>`. It listens only after
// the build succeeded, and prints READY_LINE only after it holds the port.
// Playwright waits for that line rather than for a response on the port: when
// another server took the port during the build, this process exits with an
// error instead, and the run fails (#734).

import { spawnSync } from 'node:child_process'
import { createReadStream, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'
import { isCliEntry } from './is-cli-entry.mjs'

export const OUT_ROOT = '.vrt-storybook'

/** Printed to stdout once this server listens. */
export const READY_LINE = 'vrt-storybook-server: listening'

/** Matches READY_LINE; `playwright.config.ts` passes it as `webServer.wait.stdout`. */
export const READY_PATTERN = /vrt-storybook-server: listening/

/** How many finished runs keep their `test-results/` directory. */
const KEPT_RESULT_DIRS = 5

function isRunning(pid) {
  try {
    process.kill(pid, 0)
    return true
  } catch (error) {
    // EPERM: the process exists but belongs to someone else.
    return error.code === 'EPERM'
  }
}

/**
 * Create the output directory of one run, `<root>/<port>-<pid>`, and remove
 * what earlier runs left behind. Runs in the same worktree can overlap, so each
 * builds into its own directory, and only a directory whose process is gone is
 * removed. Cleaning happens here rather than on exit because Playwright stops
 * the server with SIGKILL.
 *
 * @param {string} root
 * @param {number} port
 * @param {number} pid
 * @returns {string}
 */
export function prepareOutDir(root, port, pid) {
  mkdirSync(root, { recursive: true })
  for (const name of readdirSync(root)) {
    const owner = /^\d+-(\d+)$/.exec(name)
    if (owner && isRunning(Number(owner[1]))) continue
    rmSync(join(root, name), { recursive: true, force: true })
  }
  const dir = join(root, `${port}-${pid}`)
  mkdirSync(dir)
  return dir
}

/**
 * Remove the output directories of old local runs, `<root>/run-<time>-<pid>`
 * (see `outputDir` in playwright.config.ts). A directory whose process is
 * running is kept, and so are the `keep` finished ones that ended last (by
 * mtime, which playwright.config.ts stamps when a run exits), whose diff images
 * may still be unread. Other entries are left alone.
 *
 * @param {string} root
 * @param {number} keep
 */
export function pruneResultDirs(root, keep) {
  let names
  try {
    names = readdirSync(root)
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const finished = names
    .map((name) => ({ name, match: /^run-(\d+)-(\d+)$/.exec(name) }))
    .filter(({ match }) => match && !isRunning(Number(match[2])))
    .map((entry) => ({
      ...entry,
      endedAt: statSync(join(root, entry.name), { throwIfNoEntry: false })?.mtimeMs ?? 0,
    }))
    .sort((a, b) => b.endedAt - a.endedAt)
  for (const { name } of finished.slice(keep)) {
    rmSync(join(root, name), { recursive: true, force: true })
  }
}

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

/**
 * The file a request URL points at, or `null` when the URL is malformed or
 * leaves `root`. `/` maps to `index.html`.
 *
 * @param {string} root absolute path of the served directory
 * @param {string} url the request target, e.g. `/iframe.html?id=x`
 * @returns {string | null}
 */
export function resolveRequestPath(root, url) {
  let pathname
  try {
    pathname = decodeURIComponent(url.split(/[?#]/, 1)[0])
  } catch {
    return null
  }
  if (!pathname.startsWith('/') || pathname.includes('\0')) return null
  const file = join(root, pathname === '/' ? 'index.html' : pathname)
  return file.startsWith(root + sep) ? file : null
}

/**
 * An unstarted HTTP server for the files under `root`.
 *
 * @param {string} root
 * @returns {import('node:http').Server}
 */
export function createStaticServer(root) {
  const base = resolve(root)
  return createServer((request, response) => {
    const file = resolveRequestPath(base, request.url ?? '/')
    const stats = file ? statSync(file, { throwIfNoEntry: false }) : undefined
    if (!file || !stats?.isFile()) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      response.end('Not found')
      return
    }
    response.writeHead(200, {
      'Content-Type': MIME_TYPES[extname(file)] ?? 'application/octet-stream',
      'Content-Length': stats.size,
    })
    createReadStream(file)
      .on('error', () => response.destroy())
      .pipe(response)
  })
}

function main(argv) {
  const port = Number(argv[0])
  if (!Number.isInteger(port) || port <= 0) {
    console.error('Usage: node scripts/vrt-storybook-server.mjs <port>')
    process.exit(1)
  }

  pruneResultDirs('test-results', KEPT_RESULT_DIRS)
  const outDir = prepareOutDir(OUT_ROOT, port, process.pid)

  // Only the preview iframe is loaded by the specs, so the manager is skipped.
  // STORYBOOK_BASE is forced: on GitHub Actions `.storybook/main.ts` otherwise
  // builds for the Pages path `/schatten/`, and no asset would resolve here.
  const build = spawnSync(
    'pnpm',
    ['exec', 'storybook', 'build', '--preview-only', '--quiet', '--output-dir', outDir],
    {
      // A successful build prints thousands of lines of warnings, so the output
      // is shown only when the build fails.
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
      env: { ...process.env, STORYBOOK_BASE: '/', STORYBOOK_DISABLE_TELEMETRY: '1' },
    },
  )
  if (build.status !== 0) {
    console.error(build.stdout, build.stderr, build.error ?? '')
    process.exit(build.status || 1)
  }

  createStaticServer(outDir)
    .once('error', (error) => {
      console.error(`vrt-storybook-server: cannot listen on port ${port}: ${error.message}`)
      process.exit(1)
    })
    .listen(port, '127.0.0.1', () => console.log(READY_LINE))
}

if (isCliEntry(import.meta.url)) main(process.argv.slice(2))
