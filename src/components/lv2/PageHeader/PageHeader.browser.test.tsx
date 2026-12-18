import { cleanup, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, it } from 'vitest'
import { PageHeader } from './PageHeader'

afterEach(cleanup)

// jsdom loads no stylesheet, so text that cannot wrap is only visible in a
// real browser (#801).
const TOKEN = 'Organization_settings_overview_administration_page'
const URL_TOKEN = 'https://example.com/organizations/settings/overview/administration/page'

function inPage(width: number, children: ReactNode) {
  return render(<div style={{ width: `${width}px` }}>{children}</div>)
}

function expectNoHorizontalOverflow(el: HTMLElement, width: number) {
  expect(el.scrollWidth).toBeLessThanOrEqual(width)
  expect(el.getBoundingClientRect().width).toBeLessThanOrEqual(width)
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
    document.documentElement.clientWidth,
  )
}

describe('PageHeader', () => {
  describe('a title with no break opportunity', () => {
    it('stays inside a 375px page', () => {
      inPage(375, <PageHeader title={TOKEN} />)
      expectNoHorizontalOverflow(screen.getByRole('heading', { name: TOKEN }), 375)
    })

    it('stays inside a 320px page', () => {
      inPage(320, <PageHeader title={TOKEN} />)
      expectNoHorizontalOverflow(screen.getByRole('heading', { name: TOKEN }), 320)
    })

    it('stays inside a 375px page at size lg', () => {
      inPage(375, <PageHeader title={URL_TOKEN} size="lg" />)
      expectNoHorizontalOverflow(screen.getByRole('heading', { name: URL_TOKEN }), 375)
    })

    it('stays inside a 375px page with actions', () => {
      inPage(375, <PageHeader title={TOKEN} actions={<button type="button">Save</button>} />)
      expectNoHorizontalOverflow(screen.getByRole('heading', { name: TOKEN }), 375)
    })
  })

  describe('a description with no break opportunity', () => {
    it('stays inside a 375px page', () => {
      inPage(375, <PageHeader title="Settings" description={URL_TOKEN} />)
      expectNoHorizontalOverflow(screen.getByText(URL_TOKEN), 375)
    })

    it('stays inside a 320px page', () => {
      inPage(320, <PageHeader title="Settings" description={URL_TOKEN} />)
      expectNoHorizontalOverflow(screen.getByText(URL_TOKEN), 320)
    })
  })

  describe('text that already wraps', () => {
    it('keeps a short title on one line', () => {
      inPage(375, <PageHeader title="Members" />)
      const heading = screen.getByRole('heading', { name: 'Members' })
      expect(heading.getBoundingClientRect().height).toBeLessThan(
        Number.parseFloat(getComputedStyle(heading).lineHeight) * 1.5,
      )
    })

    it('does not break a Japanese sentence into single characters', () => {
      const title = 'メンバーの権限と招待の設定をまとめて管理する画面'
      inPage(375, <PageHeader title={title} />)
      const heading = screen.getByRole('heading', { name: title })
      const lines =
        heading.getBoundingClientRect().height /
        Number.parseFloat(getComputedStyle(heading).lineHeight)
      expectNoHorizontalOverflow(heading, 375)
      expect(lines).toBeLessThanOrEqual(3)
    })
  })

  describe('in a parent whose width follows its content', () => {
    it('does not squeeze a normal title into a column of letters', () => {
      const title = 'Telecommunications Infrastructure'
      render(
        <div style={{ display: 'table' }}>
          <div style={{ display: 'table-cell', width: '1px' }}>
            <PageHeader title={title} />
          </div>
        </div>,
      )
      const heading = screen.getByRole('heading', { name: title })
      const lines =
        heading.getBoundingClientRect().height /
        Number.parseFloat(getComputedStyle(heading).lineHeight)
      expect(lines).toBeLessThanOrEqual(3)
    })
  })
})
