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
      const item = container.querySelectorAll('.st-cell-group__item')[1]
      const second = getComputedStyle(item)
      const line = getComputedStyle(item, '::before')
      expect(group.overflow).toBe('clip')
      expect(second.borderTopWidth).toBe('1px')
      expect(second.borderTopColor).toBe(group.borderTopColor)
      expect(second.borderLeftWidth).toBe('0px')
      expect(line.borderLeftWidth).toBe('1px')
      expect(line.borderLeftColor).toBe(group.borderTopColor)
      expect(second.marginLeft).toBe('-1px')
      cleanup()
    }
  })

  it('keeps the row divider clear of the top and bottom of the cell', () => {
    for (const variant of ['framed', 'unframed'] as const) {
      const { container } = render(
        <CellGroup direction="row" variant={variant} style={{ width: 240 }}>
          <CellGroupItem>a</CellGroupItem>
          <CellGroupItem>b</CellGroupItem>
          <CellGroupItem>c</CellGroupItem>
        </CellGroup>,
      )
      for (const item of container.querySelectorAll('.st-cell-group__item')) {
        const line = getComputedStyle(item, '::before')
        expect(line.top).toBe('16px')
        expect(line.bottom).toBe('16px')
        expect(line.left).toBe(variant === 'framed' ? '0px' : '-17px')
      }
      cleanup()
    }
  })

  it('hides the divider of the cell that starts a line, in both directions', () => {
    for (const dir of ['ltr', 'rtl']) {
      const { container } = render(
        <div dir={dir}>
          <CellGroup direction="row" style={{ width: 240 }}>
            <CellGroupItem>a</CellGroupItem>
            <CellGroupItem>b</CellGroupItem>
            <CellGroupItem>c</CellGroupItem>
          </CellGroup>
        </div>,
      )
      const items = [...container.querySelectorAll('.st-cell-group__item')]
      const group = (items[0].parentElement as Element).getBoundingClientRect()
      // The 1px line sits at the start edge of its cell, on the 1px frame that
      // `overflow: clip` hides it under.
      for (const first of [items[0], items[2]]) {
        const box = first.getBoundingClientRect()
        if (dir === 'ltr') expect(box.left + 1).toBeLessThanOrEqual(group.left + 1)
        else expect(box.right - 1).toBeGreaterThanOrEqual(group.right - 1)
      }
      const second = getComputedStyle(items[1], '::before')
      expect(dir === 'ltr' ? second.left : second.right).toBe('0px')
      expect(dir === 'ltr' ? second.borderLeftWidth : second.borderRightWidth).toBe('1px')
      cleanup()
    }
  })

  it('lines up the content of an unframed group with its edges', () => {
    for (const dir of ['ltr', 'rtl']) {
      for (const direction of ['row', 'column'] as const) {
        const { container } = render(
          <div dir={dir} style={{ width: 240 }}>
            <CellGroup variant="unframed" direction={direction}>
              <CellGroupItem>a</CellGroupItem>
              <CellGroupItem>b</CellGroupItem>
              <CellGroupItem>c</CellGroupItem>
            </CellGroup>
          </div>,
        )
        const group = part(container, 'item').parentElement as HTMLElement
        const edge = group.getBoundingClientRect()
        const boxes = [...group.children].map((item) => item.getBoundingClientRect())
        // Cells that share a line: the outer ones touch the group's edges.
        for (const top of new Set(boxes.map((box) => box.top))) {
          const line = boxes.filter((box) => box.top === top)
          expect(Math.min(...line.map((box) => box.left))).toBeCloseTo(edge.left, 0)
          expect(Math.max(...line.map((box) => box.right))).toBeCloseTo(edge.right, 0)
        }
        for (const item of group.children) {
          expect(getComputedStyle(item).paddingLeft).toBe('0px')
          expect(getComputedStyle(item).paddingRight).toBe('0px')
        }
        expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth)
        cleanup()
      }
    }
  })

  it('keeps the space between unframed cells and carries the row line across it', () => {
    const { container } = render(
      <CellGroup variant="unframed" direction="row" style={{ width: 300 }}>
        <CellGroupItem>a</CellGroupItem>
        <CellGroupItem>b</CellGroupItem>
      </CellGroup>,
    )
    const [first, second] = [...container.querySelectorAll('.st-cell-group__item')]
    expect(second.getBoundingClientRect().left - first.getBoundingClientRect().right).toBe(33)
    const filler = getComputedStyle(second, '::after')
    expect(filler.width).toBe('33px')
    expect(filler.borderTopWidth).toBe('1px')
  })

  it('clips an unframed column on the block axis only', () => {
    const { container } = render(
      <CellGroup variant="unframed">
        <CellGroupItem>a</CellGroupItem>
      </CellGroup>,
    )
    const group = getComputedStyle(part(container, 'item').parentElement as Element)
    expect(group.overflowX).toBe('visible')
    expect(group.overflowY).toBe('clip')
  })

  it('keeps the dividers of a column the full width of the group', () => {
    const { container } = render(
      <CellGroup style={{ width: 300 }}>
        <CellGroupItem>a</CellGroupItem>
        <CellGroupItem>b</CellGroupItem>
      </CellGroup>,
    )
    const item = container.querySelectorAll('.st-cell-group__item')[1]
    expect(getComputedStyle(item, '::before').content).toBe('none')
    expect(item.getBoundingClientRect().width).toBe(298)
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
