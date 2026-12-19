import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Box } from './Box'

// Computed values need the stylesheet, which jsdom does not load, so these run
// in a real browser (#650, testing-guideline "jsdom or a real browser").
describe('Box (computed style)', () => {
  it('resolves padding 4 to 16px on every side', () => {
    const { getByTestId } = render(<Box data-testid="x" padding={4} />)
    const style = getComputedStyle(getByTestId('x'))
    expect([style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft]).toEqual([
      '16px',
      '16px',
      '16px',
      '16px',
    ])
  })

  it('lets paddingX and paddingY win over padding on their own axis', () => {
    const { getByTestId } = render(<Box data-testid="x" padding={4} paddingX={8} paddingY={1} />)
    const style = getComputedStyle(getByTestId('x'))
    expect([style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft]).toEqual([
      '4px',
      '32px',
      '4px',
      '32px',
    ])
  })

  it('resolves padding 0 to 0px', () => {
    const { getByTestId } = render(<Box data-testid="x" padding={0} />)
    expect(getComputedStyle(getByTestId('x')).paddingTop).toBe('0px')
  })

  it('resolves every step of padding, paddingX and paddingY to its --spacing value', () => {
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
      const { getByTestId, unmount } = render(
        <>
          <Box data-testid="p" padding={step} />
          <Box data-testid="px" paddingX={step} />
          <Box data-testid="py" paddingY={step} />
        </>,
      )
      const p = getComputedStyle(getByTestId('p'))
      expect(
        [p.paddingTop, p.paddingRight, p.paddingBottom, p.paddingLeft],
        `padding ${step}`,
      ).toEqual([px, px, px, px])
      const x = getComputedStyle(getByTestId('px'))
      expect([x.paddingLeft, x.paddingRight, x.paddingTop], `paddingX ${step}`).toEqual([
        px,
        px,
        '0px',
      ])
      const y = getComputedStyle(getByTestId('py'))
      expect([y.paddingTop, y.paddingBottom, y.paddingLeft], `paddingY ${step}`).toEqual([
        px,
        px,
        '0px',
      ])
      unmount()
    }
  })

  it('falls back to the same value when the --spacing tokens are absent (per-component route)', () => {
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
      const { getByTestId, unmount } = render(
        <>
          <Box data-testid="p" padding={step} style={noToken} />
          <Box data-testid="px" paddingX={step} style={noToken} />
          <Box data-testid="py" paddingY={step} style={noToken} />
        </>,
      )
      expect(getComputedStyle(getByTestId('p')).paddingTop, `padding ${step}`).toBe(px)
      expect(getComputedStyle(getByTestId('px')).paddingLeft, `paddingX ${step}`).toBe(px)
      expect(getComputedStyle(getByTestId('py')).paddingTop, `paddingY ${step}`).toBe(px)
      unmount()
    }
  })
})
