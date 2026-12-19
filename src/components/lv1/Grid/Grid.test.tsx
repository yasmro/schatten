import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { gridVariants } from '../../../variants/grid'
import { Grid } from './Grid'

const ELEMENTS = ['div', 'span', 'section', 'article', 'aside', 'nav', 'ul', 'ol'] as const

describe('Grid', () => {
  it('renders children in a div by default', () => {
    render(<Grid data-testid="x">Content</Grid>)
    const el = screen.getByTestId('x')
    expect(el.tagName).toBe('DIV')
    expect(el).toHaveTextContent('Content')
  })

  it('forwards className alongside the block class', () => {
    render(<Grid data-testid="x" className="custom" />)
    expect(screen.getByTestId('x')).toHaveClass('st-grid', 'custom')
  })

  it('forwards data-* and other HTML attributes (testid pass-through)', () => {
    render(<Grid data-testid="x" id="my-id" />)
    expect(screen.getByTestId('x')).toHaveAttribute('id', 'my-id')
  })

  it('forwards ref to the rendered element', () => {
    const ref = createRef<HTMLElement>()
    render(<Grid ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  describe('as', () => {
    for (const tag of ELEMENTS) {
      it(`renders a <${tag}> for as="${tag}"`, () => {
        render(<Grid as={tag} data-testid="x" />)
        expect(screen.getByTestId('x').tagName).toBe(tag.toUpperCase())
      })
    }

    it('forwards ref to the chosen element', () => {
      const ref = createRef<HTMLElement>()
      render(<Grid as="nav" ref={ref} aria-label="Main" />)
      expect(ref.current).toBeInstanceOf(HTMLElement)
      expect(ref.current?.tagName).toBe('NAV')
    })

    it("exposes the element's own role and name, and adds none", () => {
      render(<Grid as="nav" aria-label="Main" />)
      expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    })

    it('keeps the list role when the consumer passes role="list"', () => {
      render(
        <Grid as="ul" role="list" aria-label="Steps">
          <li>One</li>
        </Grid>,
      )
      expect(screen.getByRole('list', { name: 'Steps' })).toBeInTheDocument()
    })
  })

  describe('class API', () => {
    it('emits only the block class when no prop is given', () => {
      render(<Grid data-testid="x" />)
      expect(screen.getByTestId('x').className).toBe('st-grid')
    })

    it('emits a class per column count', () => {
      for (const columns of [1, 2, 3, 4, 6, 12] as const) {
        const { unmount } = render(<Grid data-testid="x" columns={columns} />)
        expect(screen.getByTestId('x')).toHaveClass('st-grid', `st-grid--cols-${columns}`)
        unmount()
      }
    })

    it('emits gap and align classes side by side', () => {
      render(<Grid data-testid="x" columns={3} gap={0} align="center" />)
      expect(screen.getByTestId('x')).toHaveClass(
        'st-grid--cols-3',
        'st-grid--gap-0',
        'st-grid--align-center',
      )
    })

    it('emits a class per autoFit width', () => {
      for (const autoFit of ['sm', 'md', 'lg', 'xl'] as const) {
        const { unmount } = render(<Grid data-testid="x" autoFit={autoFit} />)
        expect(screen.getByTestId('x')).toHaveClass(`st-grid--fit-${autoFit}`)
        unmount()
      }
    })

    it('emits autoFit only when columns is given too', () => {
      render(<Grid data-testid="x" columns={3} autoFit="md" />)
      const el = screen.getByTestId('x')
      expect(el).toHaveClass('st-grid--fit-md')
      expect(el.className).not.toMatch(/cols/)
    })

    it('resolves a numeric 0 step through gridVariants()', () => {
      expect(gridVariants({ gap: 0 })).toBe('st-grid st-grid--gap-0')
    })
  })
})
