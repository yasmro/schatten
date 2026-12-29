// @vitest-environment node
import { execFile } from 'node:child_process'
import { createServer as createHttpServer } from 'node:http'
import { type AddressInfo, createServer, type Server, type Socket } from 'node:net'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import { afterEach, describe, expect, it } from 'vitest'
import {
  connectEnv,
  dockerRunArgs,
  imageFor,
  NO_DOCKER_MESSAGE,
  parseRunningCount,
  playwrightTestArgs,
  probeServer,
  resolveExitCode,
} from '../vrt-docker.mjs'

// Unit tests for the pure helpers behind `node scripts/vrt-docker.mjs`.
// Starting Docker is the CLI's job; what can silently go wrong is the command
// it builds — a wrong image tag renders with another Chromium, a lost
// argument runs the whole suite, a wrong port binding exposes the browser.

describe('imageFor', () => {
  it('names the noble image tagged with the installed version', () => {
    expect(imageFor('1.66.1')).toBe('mcr.microsoft.com/playwright:v1.66.1-noble')
  })
})

describe('playwrightTestArgs', () => {
  it('runs `playwright test` through pnpm with the arguments in order', () => {
    expect(playwrightTestArgs(['--grep-invert', 'a11y', '--update-snapshots=all'])).toEqual([
      'exec',
      'playwright',
      'test',
      '--grep-invert',
      'a11y',
      '--update-snapshots=all',
    ])
  })

  it('drops the bare `--` that `pnpm test:vrt -- --grep X` forwards', () => {
    // Playwright ignores the options after `--`, so `--grep` would silently
    // select every test.
    expect(playwrightTestArgs(['--grep-invert', 'a11y', '--', '--grep', 'Button'])).toEqual([
      'exec',
      'playwright',
      'test',
      '--grep-invert',
      'a11y',
      '--grep',
      'Button',
    ])
  })

  it('keeps arguments that only start with `--`', () => {
    expect(playwrightTestArgs(['--list'])).toContain('--list')
  })
})

describe('connectEnv', () => {
  it('points the test runner at run-server on the given port', () => {
    expect(connectEnv(3100)).toEqual({
      PW_TEST_CONNECT_WS_ENDPOINT: 'ws://127.0.0.1:3100/',
      PW_TEST_CONNECT_EXPOSE_NETWORK: '<loopback>',
    })
  })
})

describe('dockerRunArgs', () => {
  const args = dockerRunArgs({
    image: 'mcr.microsoft.com/playwright:v1.66.1-noble',
    version: '1.66.1',
    port: 3100,
    name: 'schatten-vrt-42',
  })

  it('publishes the port on the loopback address only', () => {
    expect(args).toContain('127.0.0.1:3100:3100')
  })

  it('starts run-server with the same Playwright version as the image', () => {
    expect(args.at(-1)).toBe('npx -y playwright@1.66.1 run-server --port 3100 --host 0.0.0.0')
    expect(args).toContain('mcr.microsoft.com/playwright:v1.66.1-noble')
  })

  it('leaves the platform to Docker so the image matches the host', () => {
    expect(args.some((arg) => arg.startsWith('--platform'))).toBe(false)
  })

  it('names the container so the CLI can remove it after the run', () => {
    expect(args).toEqual(expect.arrayContaining(['--name', 'schatten-vrt-42']))
  })
})

describe('NO_DOCKER_MESSAGE', () => {
  it('points to the native run and says its pixels do not match', () => {
    expect(NO_DOCKER_MESSAGE).toContain('pnpm test:vrt:native')
    expect(NO_DOCKER_MESSAGE).toMatch(/not match the committed baselines/)
  })
})

describe('parseRunningCount', () => {
  it('reads N from the `Running N tests` line', () => {
    expect(parseRunningCount('Running 601 tests using 4 workers\n')).toBe(601)
  })

  it('reads the singular form', () => {
    expect(parseRunningCount('Running 1 test using 1 worker')).toBe(1)
  })

  it('returns undefined when the line is absent', () => {
    expect(parseRunningCount('Pulling image…')).toBeUndefined()
  })
})

describe('resolveExitCode', () => {
  const base = { signal: null, argv: [] as string[] }

  it('passes a zero exit that ran tests', () => {
    expect(resolveExitCode({ ...base, code: 0, output: 'Running 603 tests' })).toEqual({ code: 0 })
  })

  it('fails a zero exit with no `Running` line', () => {
    expect(resolveExitCode({ ...base, code: 0, output: '' }).code).toBe(1)
  })

  it('fails a zero exit that ran 0 tests', () => {
    expect(resolveExitCode({ ...base, code: 0, output: 'Running 0 tests' }).code).toBe(1)
  })

  it('keeps a non-zero exit as it is', () => {
    expect(resolveExitCode({ ...base, code: 2, output: '' })).toEqual({ code: 2 })
  })

  it('exempts --list, which prints no `Running` line', () => {
    expect(resolveExitCode({ ...base, argv: ['--list'], code: 0, output: '' })).toEqual({ code: 0 })
  })

  it('fails when the child was killed by a signal', () => {
    expect(resolveExitCode({ ...base, code: null, signal: 'SIGKILL', output: '' }).code).toBe(1)
  })
})

describe('probeServer', () => {
  let server: Server | undefined
  const sockets: Socket[] = []

  afterEach(() => {
    for (const socket of sockets.splice(0)) socket.destroy()
    server?.close()
    server = undefined
  })

  async function listen(target: Server): Promise<number> {
    server = target
    target.on('connection', (socket) => sockets.push(socket))
    await new Promise<void>((done) => target.listen(0, '127.0.0.1', done))
    return (target.address() as AddressInfo).port
  }

  it('is true once something answers HTTP, whatever the status', async () => {
    const port = await listen(createHttpServer((_req, res) => res.writeHead(400).end()))
    await expect(probeServer(port)).resolves.toBe(true)
  })

  it('is false when the connection is accepted and dropped', async () => {
    const port = await listen(createServer((socket) => socket.end()))
    await expect(probeServer(port)).resolves.toBe(false)
  })

  it('is false when the peer accepts and never answers', async () => {
    const port = await listen(createServer())
    await expect(probeServer(port, 100)).resolves.toBe(false)
  })

  // The CI failure of #730, made deterministic: WASM compilation is slowed so
  // that the peer's close lands while undici would still be loading its
  // parser. A probe built on `fetch` never settles here, and the child exits
  // without printing anything.
  it('settles when the peer closes before a WASM HTTP parser could load', async () => {
    const moduleUrl = pathToFileURL(resolve('scripts/vrt-docker.mjs')).href
    const script = `
      import { createServer } from 'node:net'
      for (const key of ['compile', 'instantiate']) {
        const original = WebAssembly[key].bind(WebAssembly)
        WebAssembly[key] = async (...args) => {
          await new Promise((done) => setTimeout(done, 300))
          return original(...args)
        }
      }
      const { probeServer } = await import(${JSON.stringify(moduleUrl)})
      const server = createServer((socket) => setTimeout(() => socket.end(), 50))
      server.listen(0, '127.0.0.1', async () => {
        server.unref()
        console.log('answered:', await probeServer(server.address().port))
      })
    `
    const { stdout } = await promisify(execFile)(process.execPath, [
      '--input-type=module',
      '-e',
      script,
    ])
    expect(stdout.trim()).toBe('answered: false')
  })
})
