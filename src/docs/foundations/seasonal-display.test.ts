import { describe, expect, it } from 'vitest'
import { SEASONAL_THEME_METADATA } from '../../themes/seasonal'
import { SEASONAL_DISPLAY } from './seasonal-display'

describe('SEASONAL_DISPLAY', () => {
  it('derives one entry per shipped seasonal theme, each with term and colors', () => {
    expect(SEASONAL_DISPLAY).toHaveLength(Object.keys(SEASONAL_THEME_METADATA).length)
    for (const entry of SEASONAL_DISPLAY) {
      expect(entry.label).toMatch(/^[A-Z][a-z]+ [A-Z][a-z]+$/)
      expect(entry.term).not.toBe('')
      expect(entry.colors).not.toBe('')
    }
  })

  it('describes winter-deep as the indigo family, matching the hue-255 ramp', () => {
    // The Theme Audit story used to hand-copy "深紅・墨" here while the actual
    // ramp is hue 255 (藍). Deriving from the metadata keeps it honest.
    const winterDeep = SEASONAL_DISPLAY.find((s) => s.id === 'season--winter-deep')
    expect(winterDeep?.colors).toBe('藍色・濃紺')
  })
})
