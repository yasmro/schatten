import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { cellGroupVariants } from '../../../variants/cell-group'
import { CellGroup, CellGroupItem } from './CellGroup'

const ELEMENTS = [
  { as: 'div', root: 'DIV', item: 'DIV', label: 'DIV', value: 'DIV' },
  { as: 'ul', root: 'UL', item: 'LI', label: 'DIV', value: 'DIV' },
  { as: 'ol', root: 'OL', item: 'LI', label: 'DIV', value: 'DIV' },
  { as: 'dl', root: 'DL', item: 'DIV', label: 'DT', value: 'DD' },
] as const

const classNamesOf = (item: Element) => [...item.children].map((child) => child.className)

describe('CellGroup', () => {
  it('renders children in a div with the default modifiers', () => {
    render(
      <CellGroup data-testid="x">
        <CellGroupItem>Content</CellGroupItem>
      </CellGroup>,
    )
    const el = screen.getByTestId('x')
    expect(el.tagName).toBe('DIV')
    expect(el).toHaveClass(
      'st-cell-group',
      'st-cell-group--column',
      'st-cell-group--framed',
      'st-cell-group--label-top',
    )
    expect(el).toHaveTextContent('Content')
  })

  it('applies direction, variant and labelPosition as modifiers', () => {
    render(<CellGroup data-testid="x" direction="row" variant="unframed" labelPosition="bottom" />)
    expect(screen.getByTestId('x')).toHaveClass(
      'st-cell-group--row',
      'st-cell-group--unframed',
      'st-cell-group--label-bottom',
    )
  })

  it('forwards className, data-* and ref on the group and the item', () => {
    const group = createRef<HTMLElement>()
    const item = createRef<HTMLElement>()
    render(
      <CellGroup ref={group} className="custom" data-testid="g">
        <CellGroupItem ref={item} className="cell" data-testid="i" />
      </CellGroup>,
    )
    expect(screen.getByTestId('g')).toHaveClass('st-cell-group', 'custom')
    expect(screen.getByTestId('i')).toHaveClass('st-cell-group__item', 'cell')
    expect(group.current).toBe(screen.getByTestId('g'))
    expect(item.current).toBe(screen.getByTestId('i'))
  })

  for (const expected of ELEMENTS) {
    it(`renders group, item, label and value elements for as="${expected.as}"`, () => {
      render(
        <CellGroup as={expected.as} data-testid="g">
          <CellGroupItem label="Name" value="530" data-testid="i" />
        </CellGroup>,
      )
      expect(screen.getByTestId('g').tagName).toBe(expected.root)
      expect(screen.getByTestId('i').tagName).toBe(expected.item)
      expect(screen.getByText('Name').tagName).toBe(expected.label)
      expect(screen.getByText('530').tagName).toBe(expected.value)
    })
  }

  it('keeps the list role and name when the consumer passes role="list"', () => {
    render(
      <CellGroup as="ul" role="list" aria-label="Stats">
        <CellGroupItem label="Name" value="1" />
      </CellGroup>,
    )
    expect(screen.getByRole('list', { name: 'Stats' })).toBeInTheDocument()
    expect(screen.getByRole('listitem')).toHaveTextContent('Name1')
  })

  it('renders a div item outside a CellGroup', () => {
    render(<CellGroupItem data-testid="i" label="Name" value="1" />)
    expect(screen.getByTestId('i').tagName).toBe('DIV')
    expect(screen.getByText('Name').tagName).toBe('DIV')
  })

  it('takes the elements of the nearest group when nested', () => {
    render(
      <CellGroup as="ul">
        <CellGroupItem data-testid="outer">
          <CellGroup as="dl">
            <CellGroupItem data-testid="inner" label="Name" value="1" />
          </CellGroup>
        </CellGroupItem>
      </CellGroup>,
    )
    expect(screen.getByTestId('outer').tagName).toBe('LI')
    expect(screen.getByTestId('inner').tagName).toBe('DIV')
    expect(screen.getByText('Name').tagName).toBe('DT')
  })

  describe('item content', () => {
    it('shows a value of 0', () => {
      render(<CellGroupItem label="Reviews" value={0} />)
      expect(screen.getByText('0')).toHaveClass('st-cell-group__value')
    })

    it('puts free content straight into the item when there is no pair or badge', () => {
      render(
        <CellGroupItem data-testid="i">
          <p>Free</p>
        </CellGroupItem>,
      )
      expect(screen.getByText('Free').parentElement).toBe(screen.getByTestId('i'))
    })

    it('orders label, value, badge, then wrapped children in the DOM', () => {
      render(
        <CellGroup as="dl">
          <CellGroupItem data-testid="i" label="Name" value="1" badge="Up">
            <p>Note</p>
          </CellGroupItem>
        </CellGroup>,
      )
      const item = screen.getByTestId('i')
      expect(classNamesOf(item)).toEqual([
        'st-cell-group__label',
        'st-cell-group__value',
        'st-cell-group__badge',
        'st-cell-group__content',
      ])
      expect([...item.children].map((child) => child.tagName)).toEqual(['DT', 'DD', 'DD', 'DD'])
    })

    it('wraps free content next to a badge in a div list cell, badge after it', () => {
      render(
        <CellGroupItem data-testid="i" badge="New">
          <p>Free</p>
        </CellGroupItem>,
      )
      expect(classNamesOf(screen.getByTestId('i'))).toEqual([
        'st-cell-group__content',
        'st-cell-group__badge',
      ])
    })

    it("leaves a dl cell's own dt and dd as direct children and adds a dd badge", () => {
      render(
        <CellGroup as="dl">
          <CellGroupItem data-testid="i" badge="New">
            <dt>Face</dt>
            <dd>Fira Code</dd>
          </CellGroupItem>
        </CellGroup>,
      )
      const item = screen.getByTestId('i')
      expect([...item.children].map((child) => child.tagName)).toEqual(['DT', 'DD', 'DD'])
      expect(item.lastElementChild).toHaveClass('st-cell-group__badge')
    })

    it('renders no badge element for undefined, null, false or an empty string', () => {
      const { container } = render(
        <>
          <CellGroupItem label="a" value="1" />
          <CellGroupItem label="a" value="1" badge={null} />
          <CellGroupItem label="a" value="1" badge={false} />
          <CellGroupItem label="a" value="1" badge="" />
        </>,
      )
      expect(container.querySelector('.st-cell-group__badge')).toBeNull()
    })

    it('renders a badge of 0', () => {
      render(<CellGroupItem badge={0}>x</CellGroupItem>)
      expect(screen.getByText('0')).toHaveClass('st-cell-group__badge')
    })
  })

  it('rejects label without value, and value without label, at the type level', () => {
    // @ts-expect-error label and value come together
    const labelOnly = <CellGroupItem label="Name" />
    // @ts-expect-error label and value come together
    const valueOnly = <CellGroupItem value="1" />
    expect([labelOnly, valueOnly]).toHaveLength(2)
  })

  it('exposes cellGroupVariants for other elements', () => {
    expect(cellGroupVariants({ direction: 'row' })).toContain('st-cell-group--row')
  })
})
