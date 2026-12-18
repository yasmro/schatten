import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { PageHeader } from './PageHeader'

afterEach(cleanup)

// jsdom loads no stylesheet, so a title that cannot wrap is only visible in a
// real browser (#801).
describe('PageHeader', () => {
  describe('a title with no break opportunity, in a 375px page', () => {
    it('stays inside the page width', () => {
      render(
        <div style={{ width: '375px' }}>
          <PageHeader title="Organization_settings_overview_administration_page" />
        </div>,
      )
      const heading = screen.getByRole('heading', {
        name: 'Organization_settings_overview_administration_page',
      })
      expect(heading.scrollWidth).toBeLessThanOrEqual(375)
      expect(heading.getBoundingClientRect().width).toBeLessThanOrEqual(375)
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
        document.documentElement.clientWidth,
      )
    })
  })
})
