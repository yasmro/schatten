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
})
