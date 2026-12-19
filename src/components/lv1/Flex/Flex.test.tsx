import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { flexVariants } from '../../../variants/flex'
import { Flex } from './Flex'

const ELEMENTS = ['div', 'span', 'section', 'article', 'aside', 'nav', 'ul', 'ol'] as const

describe('Flex', () => {
  it('renders children in a div by default', () => {
    render(<Flex data-testid="x">Content</Flex>)
    const el = screen.getByTestId('x')
    expect(el.tagName).toBe('DIV')
    expect(el).toHaveTextContent('Content')
  })

  it('forwards className alongside the block class', () => {
    render(<Flex data-testid="x" className="custom" />)
    expect(screen.getByTestId('x')).toHaveClass('st-flex', 'custom')
  })

  it('forwards data-* and other HTML attributes (testid pass-through)', () => {
    render(<Flex data-testid="x" id="my-id" />)
    expect(screen.getByTestId('x')).toHaveAttribute('id', 'my-id')
  })

  it('forwards ref to the rendered element', () => {
    const ref = createRef<HTMLElement>()
    render(<Flex ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  describe('as', () => {
    for (const tag of ELEMENTS) {
      it(`renders a <${tag}> for as="${tag}"`, () => {
        render(<Flex as={tag} data-testid="x" />)
        expect(screen.getByTestId('x').tagName).toBe(tag.toUpperCase())
      })
    }

    it('forwards ref to the chosen element', () => {
      const ref = createRef<HTMLElement>()
      render(<Flex as="nav" ref={ref} aria-label="Main" />)
      expect(ref.current).toBeInstanceOf(HTMLElement)
      expect(ref.current?.tagName).toBe('NAV')
    })

    it("exposes the element's own role and name, and adds none", () => {
      render(<Flex as="nav" aria-label="Main" />)
      expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    })

    it('keeps the list role in the way the AsList story writes it (axe does not detect its loss)', () => {
      render(
        <Flex as="ul" role="list" direction="column" gap={2} aria-label="Steps">
          <li>First</li>
          <li>Second</li>
        </Flex>,
      )
      const list = screen.getByRole('list', { name: 'Steps' })
      expect(list).toHaveAttribute('role', 'list')
      expect(screen.getAllByRole('listitem')).toHaveLength(2)
    })

    it('keeps the list role when the consumer passes role="list"', () => {
      render(
        <Flex as="ul" role="list" aria-label="Steps">
          <li>One</li>
        </Flex>,
      )
      expect(screen.getByRole('list', { name: 'Steps' })).toBeInTheDocument()
    })
  })

  describe('class API', () => {
    it('emits the row direction by default and nothing else', () => {
      render(<Flex data-testid="x" />)
      expect(screen.getByTestId('x').className).toBe('st-flex st-flex--row')
    })

    it('emits the column direction', () => {
      render(<Flex data-testid="x" direction="column" />)
      const el = screen.getByTestId('x')
      expect(el).toHaveClass('st-flex--column')
      expect(el).not.toHaveClass('st-flex--row')
    })

    it('emits one class per axis, side by side', () => {
      render(<Flex data-testid="x" direction="column" gap={4} align="center" justify="between" />)
      expect(screen.getByTestId('x')).toHaveClass(
        'st-flex',
        'st-flex--column',
        'st-flex--gap-4',
        'st-flex--align-center',
        'st-flex--justify-between',
      )
    })

    it('emits a class for gap 0, which is an explicit value and not unset', () => {
      render(<Flex data-testid="x" gap={0} />)
      expect(screen.getByTestId('x')).toHaveClass('st-flex--gap-0')
    })

    it('emits wrap and inline only when true', () => {
      const { rerender } = render(<Flex data-testid="x" wrap inline />)
      expect(screen.getByTestId('x')).toHaveClass('st-flex--wrap', 'st-flex--inline')
      rerender(<Flex data-testid="x" wrap={false} inline={false} />)
      const el = screen.getByTestId('x')
      expect(el).not.toHaveClass('st-flex--wrap')
      expect(el).not.toHaveClass('st-flex--inline')
    })

    it('emits no gap, align or justify class when they are not given', () => {
      render(<Flex data-testid="x" />)
      expect(screen.getByTestId('x').className).not.toMatch(/gap|align|justify/)
    })

    it('emits a class for every align and justify value', () => {
      for (const align of ['start', 'center', 'end', 'stretch', 'baseline'] as const) {
        const { unmount } = render(<Flex data-testid="x" align={align} />)
        expect(screen.getByTestId('x')).toHaveClass(`st-flex--align-${align}`)
        unmount()
      }
      for (const justify of ['start', 'center', 'end', 'between'] as const) {
        const { unmount } = render(<Flex data-testid="x" justify={justify} />)
        expect(screen.getByTestId('x')).toHaveClass(`st-flex--justify-${justify}`)
        unmount()
      }
    })

    it('resolves a numeric 0 step through flexVariants()', () => {
      expect(flexVariants({ gap: 0 })).toBe('st-flex st-flex--row st-flex--gap-0')
    })
  })
})
