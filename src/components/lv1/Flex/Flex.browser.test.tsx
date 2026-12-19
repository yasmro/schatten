import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Flex } from './Flex'

// Computed values need the stylesheet, which jsdom does not load, so these run
// in a real browser (#650, testing-guideline "jsdom or a real browser").
describe('Flex (computed style)', () => {
  it('resolves gap 4 to 16px and lays out as flex', () => {
    const { getByTestId } = render(<Flex data-testid="x" gap={4} />)
    const style = getComputedStyle(getByTestId('x'))
    expect(style.display).toBe('flex')
    expect(style.columnGap).toBe('16px')
    expect(style.rowGap).toBe('16px')
  })

  it('resolves direction, wrap, align and justify', () => {
    const { getByTestId } = render(
      <Flex data-testid="x" direction="column" wrap align="center" justify="between" />,
    )
    const style = getComputedStyle(getByTestId('x'))
    expect(style.flexDirection).toBe('column')
    expect(style.flexWrap).toBe('wrap')
    expect(style.alignItems).toBe('center')
    expect(style.justifyContent).toBe('space-between')
  })

  it('lays out as inline-flex for inline', () => {
    const { getByTestId } = render(<Flex data-testid="x" inline />)
    expect(getComputedStyle(getByTestId('x')).display).toBe('inline-flex')
  })

  it('keeps the list-style from the preflight on as="ul"', () => {
    const { getByTestId } = render(<Flex data-testid="x" as="ul" role="list" />)
    expect(getComputedStyle(getByTestId('x')).listStyleType).toBe('none')
  })
})
