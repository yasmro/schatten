import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { boxVariants } from '../../../variants/box'
import { Box } from './Box'

const ELEMENTS = ['div', 'span', 'section', 'article', 'aside', 'nav', 'ul', 'ol'] as const

describe('Box', () => {
  it('renders children in a div by default', () => {
    render(<Box data-testid="x">Content</Box>)
    const el = screen.getByTestId('x')
    expect(el.tagName).toBe('DIV')
    expect(el).toHaveTextContent('Content')
  })

  it('forwards className alongside the block class', () => {
    render(<Box data-testid="x" className="custom" />)
    expect(screen.getByTestId('x')).toHaveClass('st-box', 'custom')
  })

  it('forwards data-* and other HTML attributes (testid pass-through)', () => {
    render(<Box data-testid="x" id="my-id" />)
    expect(screen.getByTestId('x')).toHaveAttribute('id', 'my-id')
  })

  it('forwards ref to the rendered element', () => {
    const ref = createRef<HTMLElement>()
    render(<Box ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  describe('as', () => {
    for (const tag of ELEMENTS) {
      it(`renders a <${tag}> for as="${tag}"`, () => {
        render(<Box as={tag} data-testid="x" />)
        expect(screen.getByTestId('x').tagName).toBe(tag.toUpperCase())
      })
    }

    it('forwards ref to the chosen element', () => {
      const ref = createRef<HTMLElement>()
      render(<Box as="nav" ref={ref} aria-label="Main" />)
      expect(ref.current).toBeInstanceOf(HTMLElement)
      expect(ref.current?.tagName).toBe('NAV')
    })

    it("exposes the element's own role and name, and adds none", () => {
      render(<Box as="nav" aria-label="Main" />)
      expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    })

    it('keeps the list role when the consumer passes role="list"', () => {
      render(
        <Box as="ul" role="list" aria-label="Steps">
          <li>One</li>
        </Box>,
      )
      expect(screen.getByRole('list', { name: 'Steps' })).toBeInTheDocument()
    })
  })

  describe('class API', () => {
    it('emits only the block class when no prop is given', () => {
      render(<Box data-testid="x" />)
      expect(screen.getByTestId('x').className).toBe('st-box')
    })

    it('emits a distinct class per padding step', () => {
      for (const step of [0, 1, 2, 3, 4, 6, 8, 12, 16] as const) {
        const { unmount } = render(<Box data-testid="x" padding={step} />)
        expect(screen.getByTestId('x')).toHaveClass('st-box', `st-box--p-${step}`)
        unmount()
      }
    })

    it('emits a class for padding 0, which is an explicit value and not unset', () => {
      render(<Box data-testid="x" padding={0} />)
      expect(screen.getByTestId('x')).toHaveClass('st-box--p-0')
    })

    it('emits the X and Y axes side by side', () => {
      render(<Box data-testid="x" padding={4} paddingX={8} paddingY={2} />)
      expect(screen.getByTestId('x')).toHaveClass(
        'st-box',
        'st-box--p-4',
        'st-box--px-8',
        'st-box--py-2',
      )
    })

    it('resolves a numeric 0 step through boxVariants()', () => {
      expect(boxVariants({ padding: 0, paddingX: 0 })).toBe('st-box st-box--p-0 st-box--px-0')
    })
  })
})
