import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Badge } from '../Badge'
import { CellGroup, CellGroupItem, type CellGroupProps } from './CellGroup'

// Layout needs a real stylesheet and real boxes, which jsdom has neither of
// (testing-guideline "jsdom or a real browser").
afterEach(() => {
  cleanup()
  document.documentElement.classList.remove('dark')
})

const badge = (text: string, size: 'sm' | 'md' = 'sm') => (
  <Badge variant="success" size={size}>
    {text}
  </Badge>
)

/** Every line box of the text in an element. */
const textRects = (element: Element) => {
  const range = document.createRange()
  range.selectNodeContents(element)
  return [...range.getClientRects()]
}

const overlaps = (a: DOMRect, b: DOMRect) =>
  a.right > b.left + 0.5 &&
  a.left < b.right - 0.5 &&
  a.bottom > b.top + 0.5 &&
  a.top < b.bottom - 0.5

const part = (container: Element, name: string) =>
  container.querySelector(`.st-cell-group__${name}`) as HTMLElement

function renderCell(
  width: number,
  cell: { label: string; value: string; badge: string },
  labelPosition: CellGroupProps['labelPosition'] = 'top',
) {
  const { container } = render(
    <CellGroup direction="row" as="dl" labelPosition={labelPosition} style={{ width }}>
      <CellGroupItem label={cell.label} value={cell.value} badge={badge(cell.badge)} />
    </CellGroup>,
  )
  const item = part(container, 'item').getBoundingClientRect()
  const badgeBox = (part(container, 'badge').firstElementChild as Element).getBoundingClientRect()
  const label = part(container, 'label')
  const value = part(container, 'value')
  return {
    item,
    badge: badgeBox,
    label: label.getBoundingClientRect(),
    value: value.getBoundingClientRect(),
    collides: [...textRects(label), ...textRects(value)].some((rect) => overlaps(rect, badgeBox)),
  }
}

/** Badge stays inside the cell and over no text. */
function expectClear(cell: ReturnType<typeof renderCell>) {
  expect(cell.collides).toBe(false)
  expect(cell.badge.right).toBeLessThanOrEqual(cell.item.right + 0.5)
  expect(cell.badge.left).toBeGreaterThanOrEqual(cell.item.left - 0.5)
}

const SHORT = { label: 'Apply', value: '12', badge: 'Up' }
const LONG_LABEL = { label: 'Applications received this month', value: '12', badge: 'Up' }
const LONG_BADGE = { label: 'Apply', value: '12', badge: 'Much higher than the week before' }
const LONG_VALUE = { label: 'Plan', value: 'Open to the right offer', badge: 'Up' }

describe('CellGroup (computed layout)', () => {
  it('puts the badge at the top right, level with the label', () => {
    const cell = renderCell(300, SHORT)
    expectClear(cell)
    expect(cell.item.right - cell.badge.right).toBeCloseTo(16, 0)
    expect(cell.badge.top).toBeLessThan(cell.label.bottom)
    expect(cell.value.top).toBeGreaterThanOrEqual(cell.label.bottom)
  })

  it('keeps a short badge beside a short label in a 130px cell', () => {
    const cell = renderCell(130, SHORT)
    expectClear(cell)
    expect(cell.badge.top).toBeLessThan(cell.label.bottom)
  })

  it('wraps a long label and keeps the badge beside it', () => {
    const cell = renderCell(170, LONG_LABEL)
    expectClear(cell)
    expect(cell.label.height).toBeGreaterThan(30)
    expect(cell.badge.top).toBeLessThan(cell.label.top + 21)
  })

  it('breaks a word that is wider than the room beside the badge', () => {
    expectClear(renderCell(130, { label: 'Applications', value: '12', badge: 'Up' }))
  })

  it('moves a badge that does not fit to a line of its own, right aligned', () => {
    const cell = renderCell(98, SHORT)
    expectClear(cell)
    expect(cell.badge.top).toBeGreaterThanOrEqual(cell.label.bottom - 4.5)
    expect(cell.item.right - cell.badge.right).toBeCloseTo(16, 0)
  })

  it('keeps a long badge off the text at 170px', () => {
    expectClear(renderCell(170, LONG_BADGE))
  })

  it('puts the badge beside a long value under labelPosition bottom', () => {
    const cell = renderCell(170, LONG_VALUE, 'bottom')
    expectClear(cell)
    expect(cell.badge.top).toBeLessThan(cell.value.top + 25)
    expect(cell.label.top).toBeGreaterThanOrEqual(cell.value.bottom)
  })

  it('keeps a long value and a badge apart in a narrow bottom cell', () => {
    expectClear(renderCell(114, LONG_VALUE, 'bottom'))
    cleanup()
    expectClear(renderCell(98, LONG_VALUE, 'bottom'))
  })

  it('wraps an unbroken value instead of clipping it', () => {
    for (const width of [98, 130]) {
      const { container } = render(
        <CellGroup direction="row" style={{ width }}>
          <CellGroupItem label="Total" value="¥1,234,567,890" badge={badge('Up')} />
        </CellGroup>,
      )
      const item = part(container, 'item')
      expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth)
      cleanup()
    }
  })

  it('shows the value above the label only under labelPosition bottom', () => {
    const top = renderCell(300, SHORT, 'top')
    expect(top.label.bottom).toBeLessThanOrEqual(top.value.top + 0.5)
    cleanup()
    const bottom = renderCell(300, SHORT, 'bottom')
    expect(bottom.value.bottom).toBeLessThanOrEqual(bottom.label.top + 0.5)
  })

  it('keeps values level across cells with and without a sm or md badge', () => {
    for (const labelPosition of ['top', 'bottom'] as const) {
      const { container } = render(
        <CellGroup direction="row" as="dl" labelPosition={labelPosition} style={{ width: 600 }}>
          <CellGroupItem label="a" value="1" />
          <CellGroupItem label="a" value="1" badge={badge('Up', 'sm')} />
          <CellGroupItem label="a" value="1" badge={badge('Up', 'md')} />
        </CellGroup>,
      )
      const tops = [...container.querySelectorAll('.st-cell-group__value')].map(
        (value) => value.getBoundingClientRect().top,
      )
      expect(new Set(tops).size).toBe(1)
      cleanup()
    }
  })

  it('gives a free-content cell a badge column that the content does not enter', () => {
    const { container } = render(
      <CellGroup style={{ width: 300 }}>
        <CellGroupItem badge={badge('New')}>
          <p>Hanken Grotesk, the sans face of the default theme</p>
        </CellGroupItem>
      </CellGroup>,
    )
    const content = part(container, 'content').getBoundingClientRect()
    const box = (part(container, 'badge').firstElementChild as Element).getBoundingClientRect()
    expect(content.right).toBeLessThanOrEqual(box.left)
    expect(box.top).toBeLessThan(content.top + 21)
  })

  it('wraps a row at 240px and fills the last line', () => {
    const widths = (width: number) => {
      const { container } = render(
        <CellGroup direction="row" style={{ width }}>
          <CellGroupItem>530</CellGroupItem>
          <CellGroupItem>159</CellGroupItem>
          <CellGroupItem>0</CellGroupItem>
        </CellGroup>,
      )
      const boxes = [...container.querySelectorAll('.st-cell-group__item')].map((item) =>
        item.getBoundingClientRect(),
      )
      cleanup()
      return boxes
    }
    expect(new Set(widths(343).map((box) => box.top)).size).toBe(1)
    const wrapped = widths(240)
    expect(wrapped[0].top).toBe(wrapped[1].top)
    expect(wrapped[2].top).toBeGreaterThan(wrapped[0].top)
    expect(wrapped[2].width).toBeGreaterThan(wrapped[0].width * 1.9)
  })

  it('draws 1px dividers in the border color, clipped on the outer edge', () => {
    for (const theme of ['light', 'dark']) {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const { container } = render(
        <CellGroup direction="row" style={{ width: 300 }}>
          <CellGroupItem>a</CellGroupItem>
          <CellGroupItem>b</CellGroupItem>
        </CellGroup>,
      )
      const group = getComputedStyle(part(container, 'item').parentElement as Element)
      const second = getComputedStyle(container.querySelectorAll('.st-cell-group__item')[1])
      expect(group.overflow).toBe('clip')
      expect(second.borderLeftWidth).toBe('1px')
      expect(second.borderTopWidth).toBe('1px')
      expect(second.borderLeftColor).toBe(group.borderTopColor)
      expect(second.marginLeft).toBe('-1px')
      cleanup()
    }
  })

  it('has no outer border when unframed', () => {
    const { container } = render(
      <CellGroup variant="unframed">
        <CellGroupItem>a</CellGroupItem>
      </CellGroup>,
    )
    expect(getComputedStyle(part(container, 'item').parentElement as Element).borderTopWidth).toBe(
      '0px',
    )
  })

  it('styles a nested group by its own modifiers', () => {
    const { container } = render(
      <CellGroup labelPosition="bottom">
        <CellGroupItem>
          <CellGroup>
            <CellGroupItem label="inner" value="1" />
          </CellGroup>
        </CellGroupItem>
      </CellGroup>,
    )
    const label = part(container, 'label').getBoundingClientRect()
    const value = part(container, 'value').getBoundingClientRect()
    expect(label.bottom).toBeLessThanOrEqual(value.top + 0.5)
  })
})
