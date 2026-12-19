import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { describe, expect, it, vi } from 'vitest'
import { Field } from '../../components/lv1/Field'
import { Slider } from './Slider'

describe('Slider (ui-sdk exploration)', () => {
  describe('single', () => {
    it('exposes a slider named by its label with the formatted value', () => {
      render(<Slider label="Volume" defaultValue={40} />)
      const thumb = screen.getByRole('slider', { name: 'Volume' })
      expect(thumb).toHaveAttribute('aria-valuetext', '40')
      expect(screen.getByRole('group', { name: 'Volume' })).toBeInTheDocument()
    })

    it('steps with the arrow keys and Home / End', async () => {
      const user = userEvent.setup()
      render(<Slider label="Volume" defaultValue={40} />)
      const thumb = screen.getByRole('slider', { name: 'Volume' })
      thumb.focus()
      await user.keyboard('{ArrowRight}')
      expect(thumb).toHaveAttribute('aria-valuetext', '41')
      await user.keyboard('{End}')
      expect(thumb).toHaveAttribute('aria-valuetext', '100')
      await user.keyboard('{Home}')
      expect(thumb).toHaveAttribute('aria-valuetext', '0')
    })

    it('applies st-* classes and the size modifier', () => {
      const { container } = render(<Slider label="Volume" size="lg" defaultValue={10} />)
      expect(container.firstElementChild).toHaveClass('st-slider', 'st-slider--lg')
      expect(container.querySelector('.st-slider__thumb')).toBeInTheDocument()
      expect(container.querySelector('.st-slider__indicator')).toBeInTheDocument()
    })
  })

  describe('range', () => {
    it('names each thumb and keeps them ordered', async () => {
      const user = userEvent.setup()
      render(
        <Slider label="Price" defaultValue={[20, 30]} thumbLabel={['Min price', 'Max price']} />,
      )
      const min = screen.getByRole('slider', { name: 'Min price' })
      screen.getByRole('slider', { name: 'Max price' })
      min.focus()
      await user.keyboard('{End}')
      expect(min).toHaveAttribute('aria-valuetext', '30')
    })
  })

  describe('inside <Field>', () => {
    it('is named by the Field label and described by the description', () => {
      render(
        <Field label="Brightness" description="Whole screen.">
          <Slider defaultValue={60} />
        </Field>,
      )
      const thumb = screen.getByRole('slider', { name: 'Brightness' })
      expect(thumb).toHaveAccessibleDescription('Whole screen.')
    })

    it('inherits disabled', () => {
      render(
        <Field label="Brightness" disabled>
          <Slider defaultValue={60} />
        </Field>,
      )
      expect(screen.getByRole('slider', { name: 'Brightness' })).toBeDisabled()
    })
  })

  describe('error', () => {
    it('marks the thumb with the invalid data hook (aria-invalid is not allowed on the divs)', () => {
      const { container } = render(<Slider label="Volume" defaultValue={10} isError />)
      expect(container.querySelector('.st-slider__thumb')).toHaveAttribute('data-invalid')
    })
  })

  describe('agent', () => {
    it('can be found by label and set, and the change reports source "agent"', async () => {
      const onValueChange = vi.fn()
      const agent = createAgent()
      render(<Slider label="Volume" defaultValue={40} onValueChange={onValueChange} />)

      const entries = agent.snapshot()
      expect(entries.map((e) => e.label)).toContain('Volume')

      let result: Awaited<ReturnType<typeof agent.act>> | undefined
      await act(async () => {
        result = await agent.act({ steps: [{ ref: 'Volume', action: 'setValue', args: [75] }] })
      })
      expect(result?.ok, result?.error?.message).toBe(true)
      const [value, details] = onValueChange.mock.calls.at(-1) ?? []
      expect(value).toBe(75)
      expect(details.source).toBe('agent')
      expect(screen.getByRole('slider', { name: 'Volume' })).toHaveAttribute('aria-valuetext', '75')
    })

    it('sets a range with one step and reports the whole array', async () => {
      const onValueChange = vi.fn()
      const agent = createAgent()
      render(<Slider label="Price" defaultValue={[20, 60]} onValueChange={onValueChange} />)
      expect(agent.snapshot()[0]).toMatchObject({
        component: 'slider',
        label: 'Price',
        value: [20, 60],
      })
      await act(async () => {
        await agent.act({ steps: [{ ref: 'Price', action: 'setValue', args: [[10, 80]] }] })
      })
      const [value, details] = onValueChange.mock.calls.at(-1) ?? []
      expect(value).toEqual([10, 80])
      expect(details.source).toBe('agent')
    })
  })
})
