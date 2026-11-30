import { describe, expect, it } from 'vitest'
import {
  connectEnv,
  dockerRunArgs,
  imageFor,
  NO_DOCKER_MESSAGE,
  playwrightTestArgs,
} from '../vrt-docker.mjs'

// Unit tests for the pure helpers behind `node scripts/vrt-docker.mjs`.
// Starting Docker is the CLI's job; what can silently go wrong is the command
// it builds — a wrong image tag renders with another Chromium, a lost
// argument runs the whole suite, a wrong port binding exposes the browser.

describe('imageFor', () => {
  it('names the noble image tagged with the installed version', () => {
    expect(imageFor('1.65.1')).toBe('mcr.microsoft.com/playwright:v1.65.1-noble')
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
    image: 'mcr.microsoft.com/playwright:v1.65.1-noble',
    version: '1.65.1',
    port: 3100,
    name: 'schatten-vrt-42',
  })

  it('publishes the port on the loopback address only', () => {
    expect(args).toContain('127.0.0.1:3100:3100')
  })

  it('starts run-server with the same Playwright version as the image', () => {
    expect(args.at(-1)).toBe('npx -y playwright@1.65.1 run-server --port 3100 --host 0.0.0.0')
    expect(args).toContain('mcr.microsoft.com/playwright:v1.65.1-noble')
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
