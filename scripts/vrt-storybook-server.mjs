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
// the build succeeded, so Playwright's readiness check also waits for the build.

import { spawnSync } from 'node:child_process'
import { createReadStream, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'
import { isCliEntry } from './is-cli-entry.mjs'

export const OUT_DIR = '.vrt-storybook'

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

  // Only the preview iframe is loaded by the specs, so the manager is skipped.
  // STORYBOOK_BASE is forced: on GitHub Actions `.storybook/main.ts` otherwise
  // builds for the Pages path `/schatten/`, and no asset would resolve here.
  const build = spawnSync(
    'pnpm',
    ['exec', 'storybook', 'build', '--preview-only', '--quiet', '--output-dir', OUT_DIR],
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

  createStaticServer(OUT_DIR).listen(port, '127.0.0.1')
}

if (isCliEntry(import.meta.url)) main(process.argv.slice(2))
