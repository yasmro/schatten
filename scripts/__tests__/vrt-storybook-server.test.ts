// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createStaticServer, resolveRequestPath } from '../vrt-storybook-server.mjs'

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
