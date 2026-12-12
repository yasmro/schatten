import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { checkPattern } from '@ui-sdk/core/testing'
import { createAgent } from '@ui-sdk/react/agent'
import { useState } from 'react'
import { renderToString } from 'react-dom/server'
import { afterAll, beforeAll, describe, expect, it, type Mock, vi } from 'vitest'
import { TransferList, type TransferListProps } from './TransferList'

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}

const ITEMS = [
  { id: 'aiko', label: 'Aiko' },
  { id: 'ben', label: 'Ben' },
  { id: 'chloe', label: 'Chloé' },
  { id: 'daiki', label: 'Daiki' },
  { id: 'elena', label: 'Elena', disabled: true },
]

beforeAll(() => {
  globalThis.__UI_SDK_STRICT__ = true
  // jsdom gaps listed in @ui-sdk/core's testing guide.
  HTMLElement.prototype.showPopover = () => {}
  HTMLElement.prototype.hidePopover = () => {}
  Element.prototype.getAnimations = () => []
  Element.prototype.scrollIntoView = () => {}
})
afterAll(() => {
  globalThis.__UI_SDK_STRICT__ = undefined
})

type Spy = Mock<NonNullable<TransferListProps['onValueChange']>>

function Harness({ initial = ['aiko'], spy }: { initial?: string[]; spy?: Spy }) {
  const [value, setValue] = useState(initial)
  return (
    <TransferList
      label="Project members"
      items={ITEMS}
      value={value}
      onValueChange={(next, details) => {
        spy?.(next, details)
        setValue(next)
      }}
    />
  )
}

const available = () => screen.getByRole('listbox', { name: 'Available' })
const assigned = () => screen.getByRole('listbox', { name: 'Assigned' })
const assignBtn = () => screen.getByRole('button', { name: 'Assign selected' })
const unassignBtn = () => screen.getByRole('button', { name: 'Unassign selected' })
const opt = (list: HTMLElement, name: string) => within(list).getByRole('option', { name })

describe('TransferList (UI SDK prototype)', () => {
  describe('structure', () => {
    it('names the group and both lists', () => {
      render(<Harness />)
      expect(screen.getByRole('group', { name: 'Project members' })).toBeInTheDocument()
      expect(within(available()).getAllByRole('option')).toHaveLength(4)
      expect(within(assigned()).getAllByRole('option')).toHaveLength(1)
      expect(available()).toHaveAttribute('aria-multiselectable', 'true')
    })

    it('uses schatten Button for the move buttons', () => {
      render(<Harness />)
      expect(assignBtn()).toHaveClass('st-btn', 'st-btn--secondary')
      expect(unassignBtn()).toHaveClass('st-btn')
    })
  })

  describe('keyboard', () => {
    it('gives each list exactly one tab stop', () => {
      render(<Harness initial={['aiko', 'ben']} />)
      for (const list of [available(), assigned()]) {
        const stops = within(list)
          .getAllByRole('option')
          .filter((o) => o.getAttribute('tabindex') === '0')
        expect(stops).toHaveLength(1)
      }
    })

    it('Tab enters the list once and ArrowDown/ArrowUp move between options', async () => {
      const user = userEvent.setup()
      render(<Harness />)
      await user.tab()
      expect(opt(available(), 'Ben')).toHaveFocus()
      await user.keyboard('{ArrowDown}')
      expect(opt(available(), 'Chloé')).toHaveFocus()
      await user.keyboard('{ArrowUp}')
      expect(opt(available(), 'Ben')).toHaveFocus()
      await user.tab()
      expect(assignBtn()).toHaveFocus()
    })

    it('Space selects several options and toggles them off again', async () => {
      const user = userEvent.setup()
      render(<Harness />)
      await user.tab()
      await user.keyboard(' {ArrowDown} ')
      expect(opt(available(), 'Ben')).toHaveAttribute('aria-selected', 'true')
      expect(opt(available(), 'Chloé')).toHaveAttribute('aria-selected', 'true')
      await user.keyboard(' ')
      expect(opt(available(), 'Chloé')).toHaveAttribute('aria-selected', 'false')
    })

    it('Shift+ArrowDown extends a range', async () => {
      const user = userEvent.setup()
      render(<Harness />)
      await user.tab()
      await user.keyboard('{Shift>}{ArrowDown}{ArrowDown}{/Shift}')
      expect(within(available()).getAllByRole('option', { selected: true })).toHaveLength(3)
    })
  })

  describe('ARIA pattern', () => {
    it('both lists satisfy the WAI-ARIA listbox pattern (roles, keys, type-ahead)', async () => {
      render(<Harness initial={['aiko', 'ben']} />)
      await checkPattern(available().parentElement as HTMLElement, 'listbox')
    })

    it('typing a letter moves focus to the option that starts with it', async () => {
      const user = userEvent.setup()
      render(<Harness />)
      await user.tab()
      await user.keyboard('d')
      expect(opt(available(), 'Daiki')).toHaveFocus()
    })

    it('server markup has exactly one tab stop per list', () => {
      const html = renderToString(
        <TransferList label="L" items={ITEMS} value={['aiko']} onValueChange={() => {}} />,
      )
      expect(html.match(/tabindex="0"/g)).toHaveLength(2)
    })
  })

  describe('moving', () => {
    it('Assign button moves the selection, reports reason and source, and clears selection', async () => {
      const user = userEvent.setup()
      const spy: Spy = vi.fn()
      render(<Harness spy={spy} />)
      await user.click(opt(available(), 'Ben'))
      await user.click(opt(available(), 'Chloé'))
      await user.click(assignBtn())
      expect(spy).toHaveBeenCalledTimes(1)
      const [value, details] = spy.mock.calls[0]
      expect(value).toEqual(['aiko', 'ben', 'chloe'])
      expect(details).toMatchObject({ reason: 'assign' })
      expect(within(assigned()).getAllByRole('option')).toHaveLength(3)
      expect(within(assigned()).queryAllByRole('option', { selected: true })).toHaveLength(0)
    })

    it('returns focus to the nearest remaining item of the source list', async () => {
      const user = userEvent.setup()
      render(<Harness />)
      await user.click(opt(available(), 'Ben'))
      await user.click(assignBtn())
      await waitFor(() => expect(opt(available(), 'Chloé')).toHaveFocus())
    })

    it('follows the moved item into the target list when the source empties', async () => {
      const user = userEvent.setup()
      render(<Harness initial={['aiko', 'ben', 'chloe', 'elena']} />)
      // Daiki is the only item left on the left.
      await user.click(opt(available(), 'Daiki'))
      await user.click(assignBtn())
      await waitFor(() => expect(opt(assigned(), 'Daiki')).toHaveFocus())
    })

    it('Enter on the focused option sends it across and keeps focus in the list', async () => {
      const user = userEvent.setup()
      const spy: Spy = vi.fn()
      render(<Harness spy={spy} />)
      await user.tab()
      await user.keyboard('{Enter}')
      expect(spy.mock.calls[0][0]).toEqual(['aiko', 'ben'])
      await waitFor(() => expect(opt(available(), 'Chloé')).toHaveFocus())
    })

    it('does not move disabled items', async () => {
      const user = userEvent.setup()
      const spy: Spy = vi.fn()
      render(<Harness spy={spy} />)
      await user.click(opt(available(), 'Elena'))
      await user.click(assignBtn())
      expect(spy).not.toHaveBeenCalled()
    })

    it('stays put when the parent cancels the change', async () => {
      const user = userEvent.setup()
      render(
        <TransferList
          label="Project members"
          items={ITEMS}
          value={['aiko']}
          onValueChange={(_v, d) => d.cancel()}
        />,
      )
      await user.click(opt(available(), 'Ben'))
      await user.click(assignBtn())
      expect(within(assigned()).getAllByRole('option')).toHaveLength(1)
      expect(opt(available(), 'Ben')).toHaveAttribute('aria-selected', 'true')
    })

    it('announces how many items moved', async () => {
      const user = userEvent.setup()
      render(<Harness />)
      await user.click(opt(available(), 'Ben'))
      await user.click(opt(available(), 'Chloé'))
      await user.click(assignBtn())
      await waitFor(() => {
        const live = document.querySelector('[aria-live]')
        expect(live?.textContent).toContain('2 items assigned')
      })
    })
  })

  describe('agent', () => {
    it('lists the component and its items, and assign/unassign report source "agent"', async () => {
      const spy: Spy = vi.fn()
      const agent = createAgent()
      render(<Harness spy={spy} />)
      const entry = agent.snapshot().find((e) => e.label === 'Project members')
      expect(entry, JSON.stringify(agent.snapshot())).toBeDefined()
      expect(entry?.actions).toEqual(expect.arrayContaining(['assign', 'unassign']))

      let result: Awaited<ReturnType<typeof agent.act>> | undefined
      await act(async () => {
        result = await agent.act({
          steps: [{ ref: 'Project members', action: 'assign', args: [['chloe']] }],
        })
      })
      expect(result?.ok, result?.error?.message).toBe(true)
      expect(spy.mock.calls[0][1]).toMatchObject({ source: 'agent', reason: 'assign' })
      expect(within(assigned()).getAllByRole('option')).toHaveLength(2)

      await act(async () => {
        await agent.act({
          steps: [{ ref: 'Project members', action: 'unassign', args: [['aiko']] }],
        })
      })
      expect(spy.mock.calls[1][1]).toMatchObject({ source: 'agent', reason: 'unassign' })
      expect(spy.mock.calls[1][0]).toEqual(['chloe'])
    })
  })
})
