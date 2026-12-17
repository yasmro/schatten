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
  // Without it the `z-index: -1` hover surface paints behind an opaque ancestor.
  expect(getComputedStyle(screen.getByRole('tablist')).isolation).toBe('isolate')

  const active = screen.getByRole('tab', { name: 'One' })
  const tab = screen.getByRole('tab', { name: 'Two' })

  await userEvent.tab()
  expect(document.activeElement).toBe(active)
  // The ring is made of box-shadow spreads; its outer edge is the largest one.
  await expect
    .poll(() =>
      Math.max(
        0,
        ...[...getComputedStyle(active).boxShadow.matchAll(/0px 0px 0px ([\d.]+)px/g)].map((m) =>
          Number(m[1]),
        ),
      ),
    )
    .toBe(4)
  const ringHeight = active.getBoundingClientRect().height + 8

  await userEvent.hover(tab)
  const surface = getComputedStyle(tab, '::before')
  await expect.poll(() => surface.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
  const surfaceHeight =
    tab.getBoundingClientRect().height - parseFloat(surface.top) - parseFloat(surface.bottom)
  expect(surfaceHeight).toBe(ringHeight)

  await userEvent.unhover(tab)
}

describe('Tabs', () => {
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
      await expect.poll(() => getComputedStyle(tab).boxShadow).toContain('0px 0px 0px 4px')
      expect([surface.top, surface.bottom]).toEqual(['-4px', '-4px'])

      await userEvent.unhover(tab)
    })

    it('is as tall as the focus ring when horizontal', () =>
      expectHoverAsTallAsFocusRing('horizontal'))

    it('is as tall as the focus ring when vertical', () => expectHoverAsTallAsFocusRing('vertical'))
  })
})
