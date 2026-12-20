import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { resetWarnOnce, warnOnce } from './warn-once'

describe('warnOnce', () => {
  beforeEach(() => resetWarnOnce())
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it('warns the first time a key is seen', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    warnOnce('a', 'message a')
    expect(warn).toHaveBeenCalledWith('message a')
  })

  it('does not warn again for the same key', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    warnOnce('a', 'message a')
    warnOnce('a', 'message a')
    expect(warn).toHaveBeenCalledTimes(1)
  })

  it('warns once for each different key', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    warnOnce('a', 'message a')
    warnOnce('b', 'message b')
    expect(warn).toHaveBeenCalledTimes(2)
  })

  it('does not warn in production', () => {
    vi.stubEnv('NODE_ENV', 'production')
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    warnOnce('a', 'message a')
    expect(warn).not.toHaveBeenCalled()
  })

  it('warns again after a reset (for tests)', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    warnOnce('a', 'message a')
    resetWarnOnce()
    warnOnce('a', 'message a')
    expect(warn).toHaveBeenCalledTimes(2)
  })
})
