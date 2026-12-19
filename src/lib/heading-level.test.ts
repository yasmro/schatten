import { afterEach, describe, expect, it, vi } from 'vitest'
import { resolveHeadingLevel } from './heading-level'

describe('resolveHeadingLevel', () => {
  afterEach(() => vi.restoreAllMocks())

  it('returns a level from 1 to 6 as it is, without a warning', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect([1, 2, 3, 4, 5, 6].map((level) => resolveHeadingLevel(level, 2, 'T-ok'))).toEqual([
      1, 2, 3, 4, 5, 6,
    ])
    expect(warn).not.toHaveBeenCalled()
  })

  it('clamps a level above 6 to 6 and warns', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(resolveHeadingLevel(7, 2, 'T-high')).toBe(6)
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('T-high: `headingLevel` 7'))
  })

  it('clamps a level below 1 to 1 and warns', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(resolveHeadingLevel(0, 2, 'T-low')).toBe(1)
    expect(warn).toHaveBeenCalledTimes(1)
  })

  it('falls back to the default for a value that is not a whole number', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(resolveHeadingLevel(Number.NaN, 3, 'T-nan')).toBe(3)
    expect(resolveHeadingLevel(2.5, 3, 'T-frac')).toBe(3)
    expect(resolveHeadingLevel('2' as unknown as number, 3, 'T-str')).toBe(3)
    expect(warn).toHaveBeenCalledTimes(3)
  })

  it('warns once for the same component and value', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    resolveHeadingLevel(9, 2, 'T-once')
    resolveHeadingLevel(9, 2, 'T-once')
    expect(warn).toHaveBeenCalledTimes(1)
  })
})
