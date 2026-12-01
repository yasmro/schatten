#!/usr/bin/env node
// Run `playwright test` with the browser inside the official Playwright Docker
// image (#583 / #633).
//
// Only Chromium runs in the container. Storybook and the test runner stay on
// the host: the host's node_modules carry native modules built for the host
// OS, so they cannot be mounted into a Linux container. Pixels come from the
// browser, so the image's fonts and Chromium decide them — the same on a
// developer's Mac and on the CI runner.
//
// 1. Start `playwright run-server` in the container, on a free host port.
// 2. Run `playwright test` on the host with PW_TEST_CONNECT_WS_ENDPOINT set, so
//    every worker opens its browser in the container.
// 3. PW_TEST_CONNECT_EXPOSE_NETWORK='<loopback>' lets that browser reach the
//    host's localhost, where the `pnpm dev` webServer serves Storybook.
// 4. Remove the container when the run ends, passed or failed.
//
// The image tag follows the installed @playwright/test, so the browser and the
// test runner never disagree on the protocol. `--platform` is left to Docker:
// the image matches the host's architecture. #583 measured arm64 and x64
// renders as equal at the default 0.2 threshold, not pixel-identical.
//
// Run as `node scripts/vrt-docker.mjs [playwright test args...]`. Arguments
// are passed to `playwright test`; a bare `--` is dropped, because pnpm
// forwards it and Playwright then ignores the options after it.

import { spawn, spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import { isCliEntry } from './is-cli-entry.mjs'

export const IMAGE_REPOSITORY = 'mcr.microsoft.com/playwright'

export const NO_DOCKER_MESSAGE = [
  'vrt-docker: Docker is not running, so the VRT browser cannot start.',
  'Start Docker (Docker Desktop, OrbStack, colima, …) and run the command again.',
  'To run the specs without Docker, use `pnpm test:vrt:native`. Its screenshots',
  'are rendered by the host OS and will not match the committed baselines; use',
  'it for interaction tests, not for comparing pixels.',
].join('\n')

/**
 * The image that ships the browsers for a given @playwright/test version.
 *
 * @param {string} version e.g. `1.65.1`
 * @returns {string}
 */
export function imageFor(version) {
  return `${IMAGE_REPOSITORY}:v${version}-noble`
}

/**
 * The arguments for `pnpm`: `exec playwright test` plus the caller's
 * arguments, without any bare `--`.
 *
 * @param {string[]} argv
 * @returns {string[]}
 */
export function playwrightTestArgs(argv) {
  return ['exec', 'playwright', 'test', ...argv.filter((arg) => arg !== '--')]
}

/**
 * The environment that makes `playwright test` use the browser in the
 * container.
 *
 * @param {number} port the host port `run-server` is published on
 * @returns {Record<string, string>}
 */
export function connectEnv(port) {
  return {
    PW_TEST_CONNECT_WS_ENDPOINT: `ws://127.0.0.1:${port}/`,
    PW_TEST_CONNECT_EXPOSE_NETWORK: '<loopback>',
  }
}

/**
 * The arguments for `docker` that start `playwright run-server`. The port is
 * published on 127.0.0.1 only. The container runs as `pwuser`, as in
 * Playwright's own remote-connection example, so Chromium keeps its sandbox.
 *
 * @param {{ image: string, version: string, port: number, name: string }} options
 * @returns {string[]}
 */
export function dockerRunArgs({ image, version, port, name }) {
  return [
    'run',
    '--detach',
    '--init',
    '--ipc=host',
    '--name',
    name,
    '--publish',
    `127.0.0.1:${port}:${port}`,
    '--user',
    'pwuser',
    '--workdir',
    '/home/pwuser',
    image,
    '/bin/sh',
    '-c',
    `npx -y playwright@${version} run-server --port ${port} --host 0.0.0.0`,
  ]
}

function dockerIsRunning() {
  const result = spawnSync('docker', ['info'], { stdio: 'ignore' })
  return !result.error && result.status === 0
}

function findFreePort() {
  return new Promise((resolvePort, reject) => {
    const server = createServer()
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address()
      server.close(() => resolvePort(port))
    })
  })
}

// `run-server` answers plain HTTP once it listens. Before that, Docker's port
// proxy accepts the connection and drops it, so fetch rejects.
async function waitForServer(port, name, timeoutMs = 180_000) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    try {
      await fetch(`http://127.0.0.1:${port}/`)
      return
    } catch {
      // Not listening yet.
    }
    const running = spawnSync('docker', ['inspect', '-f', '{{.State.Running}}', name], {
      encoding: 'utf8',
    })
    if (running.stdout.trim() !== 'true') {
      throw new Error(`The ${name} container stopped before run-server was ready`)
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 1_000))
  }
  throw new Error(`run-server did not answer on port ${port} within ${timeoutMs / 1000}s`)
}

function printContainerLog(name) {
  spawnSync('docker', ['logs', '--tail', '40', name], { stdio: 'inherit' })
}

async function main(argv) {
  if (!dockerIsRunning()) {
    console.error(NO_DOCKER_MESSAGE)
    process.exit(1)
  }

  const require = createRequire(import.meta.url)
  const { version } = require('@playwright/test/package.json')
  const image = imageFor(version)
  const port = await findFreePort()
  const name = `schatten-vrt-${process.pid}`

  // Registered before `docker run`: a run that fails to start — a port taken
  // between findFreePort and the bind — still leaves a Created container.
  let removed = false
  const removeContainer = () => {
    if (removed) return
    removed = true
    spawnSync('docker', ['rm', '--force', name], { stdio: 'ignore' })
  }
  process.once('exit', removeContainer)
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => {
      removeContainer()
      process.exit(130)
    })
  }

  // Pull progress goes to stderr, which stays visible.
  const started = spawnSync('docker', dockerRunArgs({ image, version, port, name }), {
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  if (started.status !== 0) process.exit(started.status ?? 1)

  try {
    await waitForServer(port, name)
  } catch (error) {
    printContainerLog(name)
    throw error
  }

  console.error(`vrt-docker: browser from ${image} on port ${port}`)
  const child = spawn('pnpm', playwrightTestArgs(argv), {
    stdio: 'inherit',
    env: { ...process.env, ...connectEnv(port) },
  })
  child.on('exit', (code, signal) => {
    removeContainer()
    process.exit(code ?? (signal ? 1 : 0))
  })
}

if (isCliEntry(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
