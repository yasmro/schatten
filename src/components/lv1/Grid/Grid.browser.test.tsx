import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Grid } from './Grid'

// Computed values need the stylesheet, which jsdom does not load, so these run
// in a real browser (#650, testing-guideline "jsdom or a real browser").
describe('Grid (computed style)', () => {
  it('resolves columns 3 and gap 4 to three equal columns 16px apart', () => {
    const { getByTestId } = render(
      <Grid data-testid="x" columns={3} gap={4} style={{ width: '320px' }}>
        <span>1</span>
        <span>2</span>
        <span>3</span>
      </Grid>,
    )
    const style = getComputedStyle(getByTestId('x'))
    expect(style.display).toBe('grid')
    expect(style.columnGap).toBe('16px')
    // (320 - 2 * 16) / 3 = 96
    expect(style.gridTemplateColumns).toBe('96px 96px 96px')
  })

  it('fits as many autoFit columns as the container allows', () => {
    const cells = [1, 2, 3, 4, 5, 6].map((n) => <span key={n}>{n}</span>)
    // sm = 12rem = 192px minimum; gap 0. 800px fits four, 400px fits two.
    const wide = render(
      <Grid data-testid="wide" autoFit="sm" style={{ width: '800px' }}>
        {cells}
      </Grid>,
    )
    expect(getComputedStyle(wide.getByTestId('wide')).gridTemplateColumns.split(' ')).toHaveLength(
      4,
    )
    const narrow = render(
      <Grid data-testid="narrow" autoFit="sm" style={{ width: '400px' }}>
        {cells}
      </Grid>,
    )
    expect(
      getComputedStyle(narrow.getByTestId('narrow')).gridTemplateColumns.split(' '),
    ).toHaveLength(2)
  })

  it('does not overflow a container narrower than the minimum column width', () => {
    const { getByTestId } = render(
      <Grid data-testid="x" autoFit="xl" style={{ width: '200px' }}>
        <span>1</span>
      </Grid>,
    )
    expect(getComputedStyle(getByTestId('x')).gridTemplateColumns).toBe('200px')
  })

  it('resolves every step of gap to its --spacing value', () => {
    for (const [step, px] of [
      [0, '0px'],
      [1, '4px'],
      [2, '8px'],
      [3, '12px'],
      [4, '16px'],
      [6, '24px'],
      [8, '32px'],
      [12, '48px'],
      [16, '64px'],
    ] as const) {
      const { getByTestId, unmount } = render(<Grid data-testid="x" gap={step} />)
      const style = getComputedStyle(getByTestId('x'))
      expect([style.rowGap, style.columnGap], `gap ${step}`).toEqual([px, px])
      unmount()
    }
  })

  it('falls back to the same gap when the --spacing tokens are absent (per-component route)', () => {
    for (const [step, px] of [
      [0, '0px'],
      [1, '4px'],
      [2, '8px'],
      [3, '12px'],
      [4, '16px'],
      [6, '24px'],
      [8, '32px'],
      [12, '48px'],
      [16, '64px'],
    ] as const) {
      const noToken = { [`--spacing-${step}`]: 'initial' } as React.CSSProperties
      const { getByTestId, unmount } = render(<Grid data-testid="x" gap={step} style={noToken} />)
      expect(getComputedStyle(getByTestId('x')).columnGap, `gap ${step}`).toBe(px)
      unmount()
    }
  })
})
