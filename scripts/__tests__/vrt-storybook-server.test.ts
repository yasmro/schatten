// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import {
  createStaticServer,
  prepareOutDir,
  pruneResultDirs,
  READY_LINE,
  READY_PATTERN,
  resolveRequestPath,
} from '../vrt-storybook-server.mjs'

describe('READY_PATTERN', () => {
  it('matches the line the server prints', () => {
    expect(READY_PATTERN.test(`${READY_LINE}\n`)).toBe(true)
  })
})

describe('pruneResultDirs', () => {
  function withRoot(run: (root: string, deadPid: number) => void) {
    const root = mkdtempSync(join(tmpdir(), 'vrt-results-'))
    try {
      run(root, spawnSync(process.execPath, ['-e', '']).pid)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  }

  function makeRunDir(root: string, name: string, endedAtSeconds: number) {
    mkdirSync(join(root, name))
    utimesSync(join(root, name), endedAtSeconds, endedAtSeconds)
  }

  it('keeps the runs that ended last and removes the others', () => {
    withRoot((root, pid) => {
      makeRunDir(root, `run-900-${pid}`, 1_000)
      makeRunDir(root, `run-1000-${pid}`, 2_000)
      makeRunDir(root, `run-1100-${pid}`, 3_000)
      pruneResultDirs(root, 2)
      expect(readdirSync(root).sort()).toEqual([`run-1000-${pid}`, `run-1100-${pid}`])
    })
  })

  it('keeps a long run that started first and ended last', () => {
    withRoot((root, pid) => {
      makeRunDir(root, `run-100-${pid}`, 9_000)
      for (const i of [1, 2, 3, 4, 5]) makeRunDir(root, `run-20${i}-${pid}`, 1_000 + i)
      pruneResultDirs(root, 5)
      expect(readdirSync(root)).toContain(`run-100-${pid}`)
      expect(readdirSync(root)).not.toContain(`run-201-${pid}`)
    })
  })

  it('keeps the directory of a run that is still going, however old', () => {
    withRoot((root) => {
      mkdirSync(join(root, `run-1-${process.pid}`))
      pruneResultDirs(root, 0)
      expect(readdirSync(root)).toEqual([`run-1-${process.pid}`])
    })
  })

  it('leaves entries that are not run directories', () => {
    withRoot((root) => {
      mkdirSync(join(root, 'Button-all-variants-light'))
      writeFileSync(join(root, '.last-run.json'), '{}')
      pruneResultDirs(root, 0)
      expect(readdirSync(root).sort()).toEqual(['.last-run.json', 'Button-all-variants-light'])
    })
  })

  it('does nothing when the root does not exist', () => {
    withRoot((root) => {
      expect(() => pruneResultDirs(join(root, 'missing'), 5)).not.toThrow()
    })
  })
})

describe('resolveRequestPath', () => {
  const root = join('/srv', 'storybook')

  it('maps a path to the file under the root', () => {
    expect(resolveRequestPath(root, '/assets/a.js')).toBe(join(root, 'assets', 'a.js'))
  })

  it('ignores the query string', () => {
    expect(resolveRequestPath(root, '/iframe.html?id=a--b&viewMode=story')).toBe(
      join(root, 'iframe.html'),
    )
  })

  it('maps / to index.html', () => {
    expect(resolveRequestPath(root, '/')).toBe(join(root, 'index.html'))
  })

  it('refuses a path that leaves the root', () => {
    expect(resolveRequestPath(root, '/../secret')).toBeNull()
    expect(resolveRequestPath(root, '/%2e%2e/secret')).toBeNull()
    expect(resolveRequestPath(root, '/%2e%2e%2fstorybook-other/a')).toBeNull()
  })

  it('refuses a malformed escape', () => {
    expect(resolveRequestPath(root, '/%zz')).toBeNull()
  })
})

describe('prepareOutDir', () => {
  function withRoot(run: (root: string) => void) {
    const root = mkdtempSync(join(tmpdir(), 'vrt-storybook-out-'))
    try {
      run(root)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  }

  it('gives each port its own directory', () => {
    withRoot((root) => {
      const first = prepareOutDir(root, 4001, process.pid)
      const second = prepareOutDir(root, 4002, process.pid)
      expect(first).not.toBe(second)
    })
  })

  it('keeps the directory of a run that is still going', () => {
    withRoot((root) => {
      mkdirSync(join(root, `4001-${process.pid}`))
      prepareOutDir(root, 4002, process.pid)
      expect(readdirSync(root).sort()).toEqual([`4001-${process.pid}`, `4002-${process.pid}`])
    })
  })

  it('removes the directory of a run whose process is gone', () => {
    withRoot((root) => {
      const { pid } = spawnSync(process.execPath, ['-e', ''])
      mkdirSync(join(root, `4001-${pid}`))
      prepareOutDir(root, 4002, process.pid)
      expect(readdirSync(root)).toEqual([`4002-${process.pid}`])
    })
  })

  it('removes entries that no run owns', () => {
    withRoot((root) => {
      mkdirSync(join(root, 'assets'))
      writeFileSync(join(root, 'iframe.html'), '')
      prepareOutDir(root, 4002, process.pid)
      expect(readdirSync(root)).toEqual([`4002-${process.pid}`])
    })
  })
})

describe('createStaticServer', () => {
  let root: string
  let server: Server
  let origin: string

  beforeAll(async () => {
    root = mkdtempSync(join(tmpdir(), 'vrt-storybook-server-'))
    mkdirSync(join(root, 'assets'))
    writeFileSync(join(root, 'iframe.html'), '<!doctype html>')
    writeFileSync(join(root, 'assets', 'a.js'), 'export {}')
    server = createStaticServer(root)
    await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
    origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  })

  afterAll(() => {
    server?.close()
    rmSync(root, { recursive: true, force: true })
  })

  it('serves a module script with a JavaScript content type', async () => {
    const response = await fetch(`${origin}/assets/a.js`)
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('text/javascript; charset=utf-8')
    expect(await response.text()).toBe('export {}')
  })

  it('answers 404 for a missing file and for a directory', async () => {
    expect((await fetch(`${origin}/nope.js`)).status).toBe(404)
    expect((await fetch(`${origin}/assets`)).status).toBe(404)
  })

  // 100 simultaneous connections: more than the workers' browsers open, and
  // under the 128 that macOS allows to wait for accept (kern.ipc.somaxconn).
  it('answers every request of a parallel burst', async () => {
    const responses = await Promise.all(
      Array.from({ length: 100 }, () => fetch(`${origin}/iframe.html`)),
    )
    expect(new Set(responses.map((response) => response.status))).toEqual(new Set([200]))
    await Promise.all(responses.map((response) => response.text()))
  })
})
