import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { breadcrumbLinkVariants } from '../../../variants/breadcrumb'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  type BreadcrumbProps,
} from './Breadcrumb'

function BasicBreadcrumb(props: BreadcrumbProps) {
  return (
    <Breadcrumb {...props}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

describe('Breadcrumb', () => {
  describe('accessible name', () => {
    it('is a navigation landmark named "Breadcrumb" by default', () => {
      render(<BasicBreadcrumb />)
      expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument()
    })

    it('takes its name from aria-label when given', () => {
      render(<BasicBreadcrumb aria-label="パンくずリスト" />)
      expect(screen.getByRole('navigation', { name: 'パンくずリスト' })).toBeInTheDocument()
    })

    it('drops the default aria-label when aria-labelledby is given', () => {
      render(
        <>
          <h2 id="trail">You are here</h2>
          <BasicBreadcrumb aria-labelledby="trail" />
        </>,
      )
      expect(screen.getByRole('navigation', { name: 'You are here' })).not.toHaveAttribute(
        'aria-label',
      )
    })
  })

  describe('structure', () => {
    it('renders the levels as items of an ordered list', () => {
      render(<BasicBreadcrumb />)
      expect(screen.getByRole('list').tagName).toBe('OL')
      expect(screen.getAllByRole('listitem')).toHaveLength(3)
    })

    it('renders no separator element or text between the items', () => {
      render(<BasicBreadcrumb />)
      const list = screen.getByRole('list')
      expect(list.children).toHaveLength(3)
      expect(list).toHaveTextContent(/^HomeProjectsSettings$/)
    })
  })

  describe('current page', () => {
    it('marks BreadcrumbPage with aria-current="page"', () => {
      render(<BasicBreadcrumb />)
      expect(screen.getByText('Settings')).toHaveAttribute('aria-current', 'page')
    })

    it('does not mark ancestor links as current', () => {
      render(<BasicBreadcrumb />)
      expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
    })

    it('does not render the current page as a link', () => {
      render(<BasicBreadcrumb />)
      expect(screen.queryByRole('link', { name: 'Settings' })).not.toBeInTheDocument()
    })

    it('lets a link be the current page', () => {
      render(
        <BreadcrumbLink href="/settings" aria-current="page">
          Settings
        </BreadcrumbLink>,
      )
      expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('aria-current', 'page')
    })
  })

  describe('BreadcrumbLink', () => {
    it('renders a native link with its href', () => {
      render(<BasicBreadcrumb />)
      expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
    })

    it('forwards onClick', async () => {
      const onClick = vi.fn((e: { preventDefault: () => void }) => e.preventDefault())
      render(
        <BreadcrumbLink href="/" onClick={onClick}>
          Home
        </BreadcrumbLink>,
      )
      await userEvent.setup().click(screen.getByRole('link', { name: 'Home' }))
      expect(onClick).toHaveBeenCalledOnce()
    })
  })

  describe('pass-through', () => {
    it('forwards ref to each part', () => {
      const nav = createRef<HTMLElement>()
      const list = createRef<HTMLOListElement>()
      const item = createRef<HTMLLIElement>()
      const link = createRef<HTMLAnchorElement>()
      const page = createRef<HTMLSpanElement>()
      render(
        <Breadcrumb ref={nav}>
          <BreadcrumbList ref={list}>
            <BreadcrumbItem ref={item}>
              <BreadcrumbLink ref={link} href="/">
                Home
              </BreadcrumbLink>
              <BreadcrumbPage ref={page}>Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>,
      )
      expect(nav.current?.tagName).toBe('NAV')
      expect(list.current?.tagName).toBe('OL')
      expect(item.current?.tagName).toBe('LI')
      expect(link.current?.tagName).toBe('A')
      expect(page.current?.tagName).toBe('SPAN')
    })

    it('forwards data-testid and children to each part', () => {
      render(
        <Breadcrumb data-testid="nav">
          <BreadcrumbList data-testid="list">
            <BreadcrumbItem data-testid="item">
              <BreadcrumbLink data-testid="link" href="/">
                Home
              </BreadcrumbLink>
              <BreadcrumbPage data-testid="page">Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>,
      )
      for (const id of ['nav', 'list', 'item', 'link', 'page']) {
        expect(screen.getByTestId(id)).toBeInTheDocument()
      }
      expect(screen.getByTestId('link')).toHaveTextContent('Home')
    })

    it('merges className with the class API on each part', () => {
      render(
        <Breadcrumb data-testid="nav" className="a">
          <BreadcrumbList data-testid="list" className="b">
            <BreadcrumbItem data-testid="item" className="c">
              <BreadcrumbLink data-testid="link" className="d" href="/">
                Home
              </BreadcrumbLink>
              <BreadcrumbPage data-testid="page" className="e">
                Settings
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>,
      )
      expect(screen.getByTestId('nav')).toHaveClass('st-breadcrumb', 'a')
      expect(screen.getByTestId('list')).toHaveClass('st-breadcrumb__list', 'b')
      expect(screen.getByTestId('item')).toHaveClass('st-breadcrumb__item', 'c')
      expect(screen.getByTestId('link')).toHaveClass('st-breadcrumb__link', 'd')
      expect(screen.getByTestId('page')).toHaveClass('st-breadcrumb__page', 'e')
    })
  })

  describe('breadcrumbLinkVariants', () => {
    it('returns the link class for a consumer-owned element', () => {
      expect(breadcrumbLinkVariants()).toBe('st-breadcrumb__link')
    })
  })
})
