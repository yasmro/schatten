import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from '../../lv1/Breadcrumb'
import { Button } from '../../lv1/Button'
import { PageHeader } from './PageHeader'

const pageHeaderCss = readFileSync(resolve(__dirname, 'PageHeader.css'), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
)

const breadcrumb = (
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbPage>Members</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
)

describe('PageHeader', () => {
  it('renders with only a title', () => {
    render(<PageHeader title="Members" />)
    expect(screen.getByRole('heading', { name: 'Members' })).toBeInTheDocument()
  })

  it('forwards ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    render(<PageHeader ref={ref} title="Members" data-testid="root" />)
    expect(ref.current).toBe(screen.getByTestId('root'))
  })

  it('forwards className and data-testid to the root', () => {
    render(<PageHeader title="Members" className="custom" data-testid="root" />)
    expect(screen.getByTestId('root')).toHaveClass('st-page-header', 'st-page-header--md', 'custom')
  })

  describe('size', () => {
    it.each(['sm', 'md', 'lg'] as const)('applies the %s modifier', (size) => {
      render(<PageHeader title="Members" size={size} data-testid="root" />)
      expect(screen.getByTestId('root')).toHaveClass(`st-page-header--${size}`)
    })

    it('steps the title size up with size', () => {
      const { rerender } = render(<PageHeader title="Members" size="sm" />)
      expect(screen.getByRole('heading')).toHaveClass('st-text--lg')
      rerender(<PageHeader title="Members" size="lg" />)
      expect(screen.getByRole('heading')).toHaveClass('st-text--2xl')
    })
  })

  describe('heading', () => {
    it('renders the title as a level 1 heading by default', () => {
      render(<PageHeader title="Members" />)
      expect(screen.getByRole('heading', { name: 'Members', level: 1 })).toBeInTheDocument()
    })

    it.each([1, 2, 3, 4, 5, 6] as const)('renders headingLevel %i', (level) => {
      render(<PageHeader title="Members" headingLevel={level} />)
      expect(screen.getByRole('heading', { name: 'Members', level })).toBeInTheDocument()
    })

    it('keeps the heading when headingLevel is outside 1 to 6', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<PageHeader title="Members" headingLevel={7 as never} />)
      expect(screen.getByRole('heading', { level: 6 })).toBeInTheDocument()
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('PageHeader: `headingLevel` 7'))
      warn.mockRestore()
    })

    it('keeps the heading when headingLevel is below 1', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<PageHeader title="Members" headingLevel={0 as never} />)
      expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
      warn.mockRestore()
    })

    it('gets the heading from Text instead of writing its own element', () => {
      render(<PageHeader title="Members" />)
      expect(screen.getByRole('heading')).toHaveClass('st-text', 'st-text--heading')
    })
  })

  describe('description', () => {
    it('renders the description as a muted paragraph', () => {
      render(<PageHeader title="Members" description="Manage your team." />)
      const description = screen.getByText('Manage your team.')
      expect(description.tagName).toBe('P')
      expect(description).toHaveClass('st-text--muted')
    })

    it('renders no paragraph when there is no description', () => {
      render(<PageHeader title="Members" data-testid="root" />)
      expect(screen.getByTestId('root').querySelector('p')).toBeNull()
    })
  })

  describe('actions', () => {
    it('renders the actions', () => {
      render(<PageHeader title="Members" actions={<Button>Add</Button>} />)
      expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
    })

    it('puts several actions in one wrapper that is the row’s second child', () => {
      // PageHeader.css selects the actions as `row > :not(:first-child)`.
      render(
        <PageHeader
          title="Members"
          data-testid="root"
          actions={
            <>
              <Button>Add</Button>
              <Button>Export</Button>
            </>
          }
        />,
      )
      const wrapper = screen.getByRole('button', { name: 'Add' }).parentElement
      expect(wrapper).toContainElement(screen.getByRole('button', { name: 'Export' }))
      const row = screen.getByTestId('root').lastElementChild
      expect(wrapper?.parentElement).toBe(row)
      expect(row?.lastElementChild).toBe(wrapper)
      expect(row?.children).toHaveLength(2)
    })

    it.each([
      ['undefined', undefined],
      ['null', null],
      ['false', false],
    ])('renders no actions wrapper when actions is %s', (_, actions) => {
      render(<PageHeader title="Members" actions={actions} data-testid="root" />)
      expect(screen.getByTestId('root').lastElementChild?.children).toHaveLength(1)
    })
  })

  describe('breadcrumb', () => {
    it('renders the breadcrumb as the first child, before the title in the DOM', () => {
      render(<PageHeader title="Members" breadcrumb={breadcrumb} data-testid="root" />)
      const root = screen.getByTestId('root')
      const nav = screen.getByRole('navigation', { name: /breadcrumb/i })
      expect(root.firstElementChild).toBe(nav)
      expect(
        nav.compareDocumentPosition(screen.getByRole('heading')) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy()
    })

    it('keeps the row as the last child with or without a breadcrumb', () => {
      // PageHeader.css selects the row as `.st-page-header > :last-child`.
      const { rerender } = render(<PageHeader title="Members" data-testid="root" />)
      const heading = screen.getByRole('heading')
      expect(screen.getByTestId('root').children).toHaveLength(1)
      expect(screen.getByTestId('root').lastElementChild).toContainElement(heading)
      rerender(<PageHeader title="Members" breadcrumb={breadcrumb} data-testid="root" />)
      expect(screen.getByTestId('root').children).toHaveLength(2)
      expect(screen.getByTestId('root').lastElementChild).toContainElement(
        screen.getByRole('heading'),
      )
    })
  })

  describe('a11y', () => {
    it('has no role of its own and renders no landmark', () => {
      render(<PageHeader title="Members" data-testid="root" />)
      expect(screen.getByTestId('root')).not.toHaveAttribute('role')
      expect(screen.queryByRole('banner')).toBeNull()
      expect(screen.queryByRole('navigation')).toBeNull()
    })
  })

  describe('class API', () => {
    it('ships no sub-element classes', () => {
      expect(pageHeaderCss).not.toMatch(/\.st-page-header__/)
    })

    it('uses a media query for the narrow layout', () => {
      expect(pageHeaderCss).toMatch(/@media \(max-width: 40rem\)/)
    })

    it('declares no border and no background', () => {
      expect(pageHeaderCss).not.toMatch(/border|background/)
    })
  })
})
