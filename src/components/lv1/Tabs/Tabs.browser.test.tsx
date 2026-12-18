import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import { Tabs, TabsList, TabsTrigger } from './Tabs'

afterEach(cleanup)

async function expectHoverAsTallAsFocusRing(orientation: 'horizontal' | 'vertical') {
  render(
    <Tabs defaultValue="one" orientation={orientation}>
      <TabsList>
        <TabsTrigger value="one">One</TabsTrigger>
        <TabsTrigger value="two">Two</TabsTrigger>
      </TabsList>
    </Tabs>,
  )

  const active = screen.getByRole('tab', { name: 'One' })
  const tab = screen.getByRole('tab', { name: 'Two' })

  await userEvent.tab()
  expect(document.activeElement).toBe(active)
  // The ring is made of box-shadow spreads on `::after`; its outer edge is the largest one.
  await expect
    .poll(() =>
      Math.max(
        0,
        ...[
          ...getComputedStyle(active, '::after').boxShadow.matchAll(/0px 0px 0px ([\d.]+)px/g),
        ].map((m) => Number(m[1])),
      ),
    )
    .toBe(4)
  const ringHeight = active.getBoundingClientRect().height + 8

  await userEvent.hover(tab)
  const surface = getComputedStyle(tab, '::before')
  await expect.poll(() => surface.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
  const surfaceHeight =
    tab.getBoundingClientRect().height - parseFloat(surface.top) - parseFloat(surface.bottom)
  // Horizontally the surface stops above the 2px baseline instead of covering it.
  expect(surfaceHeight).toBe(orientation === 'horizontal' ? ringHeight - 2 : ringHeight)

  await userEvent.unhover(tab)
}

describe('Tabs', () => {
  describe('list without a baseline', () => {
    it('draws no line under a hovered tab', async () => {
      render(
        <Tabs defaultValue="one">
          <TabsList style={{ boxShadow: 'none' }}>
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
        </Tabs>,
      )
      const tab = screen.getByRole('tab', { name: 'Two' })
      await userEvent.hover(tab)
      const surface = getComputedStyle(tab, '::before')
      await expect.poll(() => surface.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      expect(surface.boxShadow).toBe('none')
      // The surface ends where the 2px baseline would start, not over it.
      expect(surface.bottom).toBe('-2px')
      await userEvent.unhover(tab)
    })
  })

  describe('focus ring', () => {
    it('keeps a transparent outline on the trigger for forced-colors', async () => {
      render(
        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one">One</TabsTrigger>
          </TabsList>
        </Tabs>,
      )
      await userEvent.tab()
      const tab = screen.getByRole('tab')
      await expect.poll(() => getComputedStyle(tab).outlineStyle).toBe('solid')
      expect(getComputedStyle(tab).outlineWidth).toBe('2px')
    })
  })

  describe('stacking', () => {
    it('lets a fixed z-index inside the list beat an outside z-index', () => {
      render(
        <div>
          <Tabs defaultValue="one">
            <TabsList>
              <TabsTrigger value="one">One</TabsTrigger>
              <div data-testid="inside" style={{ position: 'fixed', zIndex: 50, top: 0, left: 0 }}>
                inside
              </div>
            </TabsList>
          </Tabs>
          <div
            data-testid="outside"
            style={{ position: 'fixed', zIndex: 1, top: 0, left: 0, width: 100, height: 40 }}
          >
            outside
          </div>
        </div>,
      )
      expect(getComputedStyle(screen.getByRole('tablist')).isolation).toBe('auto')
      const inside = screen.getByTestId('inside').getBoundingClientRect()
      const hit = document.elementFromPoint(inside.left + 2, inside.top + 2)
      expect(hit).toBe(screen.getByTestId('inside'))
    })

    it('isolates each trigger so its hover surface stays behind its label', () => {
      render(
        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one">One</TabsTrigger>
          </TabsList>
        </Tabs>,
      )
      expect(getComputedStyle(screen.getByRole('tab')).isolation).toBe('isolate')
    })
  })

  describe('hover surface', () => {
    it('stays as tall as the focus ring when a tab is hovered and focused at once', async () => {
      render(
        <Tabs defaultValue="one" activationMode="manual">
          <TabsList>
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
        </Tabs>,
      )
      const tab = screen.getByRole('tab', { name: 'Two' })
      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement).toBe(tab)
      await userEvent.hover(tab)

      const surface = getComputedStyle(tab, '::before')
      await expect.poll(() => surface.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      await expect
        .poll(() => getComputedStyle(tab, '::after').boxShadow)
        .toContain('0px 0px 0px 4px')
      expect([surface.top, surface.bottom]).toEqual(['-4px', '-2px'])

      await userEvent.unhover(tab)
    })

    it('is as tall as the focus ring when horizontal', () =>
      expectHoverAsTallAsFocusRing('horizontal'))

    it('is as tall as the focus ring when vertical', () => expectHoverAsTallAsFocusRing('vertical'))
  })
})
