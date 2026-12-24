import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Check } from 'lucide-react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Tag } from './Tag'

describe('Tag', () => {
  it('renders the label', () => {
    render(<Tag>Design</Tag>)
    expect(screen.getByText('Design')).toBeInTheDocument()
  })

  it('renders a role-less root', () => {
    const { container } = render(<Tag>Design</Tag>)
    const root = container.firstChild as HTMLElement
    expect(root.tagName).toBe('SPAN')
    expect(root).not.toHaveAttribute('role')
  })

  it('forwards ref to the root element', () => {
    const ref = createRef<HTMLSpanElement>()
    render(<Tag ref={ref}>Design</Tag>)
    expect(ref.current).toBeInstanceOf(HTMLSpanElement)
  })

  it('forwards className and data-testid to the root', () => {
    render(
      <Tag className="custom-class" data-testid="my-tag">
        Design
      </Tag>,
    )
    expect(screen.getByTestId('my-tag')).toHaveClass('st-tag', 'custom-class')
  })

  it('applies a distinct class for each size and defaults to md', () => {
    const { rerender, container } = render(<Tag>Design</Tag>)
    const root = () => container.firstChild as HTMLElement
    expect(root()).toHaveClass('st-tag', 'st-tag--md')
    rerender(<Tag size="sm">Design</Tag>)
    expect(root()).toHaveClass('st-tag--sm')
    rerender(<Tag size="lg">Design</Tag>)
    expect(root()).toHaveClass('st-tag--lg')
  })

  it('renders the label in .st-tag__label', () => {
    render(<Tag>Design</Tag>)
    expect(screen.getByText('Design')).toHaveClass('st-tag__label')
  })

  it('renders an aria-hidden icon before the label', () => {
    const { container } = render(<Tag icon={Check}>Done</Tag>)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg?.nextElementSibling).toHaveClass('st-tag__label')
  })

  describe('without onRemove', () => {
    it('renders no remove button', () => {
      render(<Tag>Design</Tag>)
      expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })

    it('only dims the tag when disabled', () => {
      const { container } = render(<Tag disabled>Design</Tag>)
      expect(container.firstChild).toHaveAttribute('data-disabled', 'true')
      expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })
  })

  describe('with onRemove', () => {
    it('names the remove button "Remove" + the label', () => {
      render(<Tag onRemove={() => {}}>Apple</Tag>)
      expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument()
    })

    it('names the remove button when children contain an icon element', () => {
      render(
        <Tag onRemove={() => {}}>
          <Check aria-hidden="true" /> Apple
        </Tag>,
      )
      expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument()
    })

    it('does not put the leading icon into the name', () => {
      render(
        <Tag icon={Check} onRemove={() => {}}>
          Apple
        </Tag>,
      )
      expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument()
    })

    it('replaces the whole name with removeLabel', () => {
      render(
        <Tag onRemove={() => {}} removeLabel="Apple を削除">
          Apple
        </Tag>,
      )
      const button = screen.getByRole('button', { name: 'Apple を削除' })
      expect(button).not.toHaveAttribute('aria-labelledby')
    })

    it('treats an empty removeLabel as not given', () => {
      render(
        <Tag onRemove={() => {}} removeLabel="">
          Apple
        </Tag>,
      )
      expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument()
    })

    it('is a native type="button" and does not submit a form', async () => {
      const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault())
      render(
        <form onSubmit={onSubmit}>
          <Tag onRemove={() => {}}>Apple</Tag>
        </form>,
      )
      const button = screen.getByRole('button', { name: 'Remove Apple' })
      expect(button).toHaveAttribute('type', 'button')
      await userEvent.setup().click(button)
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('calls onRemove once on click', async () => {
      const onRemove = vi.fn()
      render(<Tag onRemove={onRemove}>Apple</Tag>)
      await userEvent.setup().click(screen.getByRole('button', { name: 'Remove Apple' }))
      expect(onRemove).toHaveBeenCalledTimes(1)
    })

    it('calls onRemove once on Enter', async () => {
      const onRemove = vi.fn()
      const user = userEvent.setup()
      render(<Tag onRemove={onRemove}>Apple</Tag>)
      await user.tab()
      expect(screen.getByRole('button', { name: 'Remove Apple' })).toHaveFocus()
      await user.keyboard('{Enter}')
      expect(onRemove).toHaveBeenCalledTimes(1)
    })

    it('calls onRemove once on Space', async () => {
      const onRemove = vi.fn()
      const user = userEvent.setup()
      render(<Tag onRemove={onRemove}>Apple</Tag>)
      await user.tab()
      await user.keyboard(' ')
      expect(onRemove).toHaveBeenCalledTimes(1)
    })

    it('hides the × icon from assistive technology', () => {
      render(<Tag onRemove={() => {}}>Apple</Tag>)
      const svg = screen.getByRole('button', { name: 'Remove Apple' }).querySelector('svg')
      expect(svg).toHaveAttribute('aria-hidden', 'true')
    })

    it('does not handle Backspace or Delete on the tag', async () => {
      const onRemove = vi.fn()
      const user = userEvent.setup()
      render(<Tag onRemove={onRemove}>Apple</Tag>)
      await user.tab()
      await user.keyboard('{Backspace}{Delete}')
      expect(onRemove).not.toHaveBeenCalled()
    })
  })

  describe('disabled', () => {
    it('sets data-disabled="true" on the root', () => {
      const { container } = render(
        <Tag disabled onRemove={() => {}}>
          Apple
        </Tag>,
      )
      expect(container.firstChild).toHaveAttribute('data-disabled', 'true')
    })

    it('omits data-disabled when not disabled', () => {
      const { container } = render(<Tag>Apple</Tag>)
      expect(container.firstChild).not.toHaveAttribute('data-disabled')
    })

    it('disables the remove button natively and does not call onRemove', async () => {
      const onRemove = vi.fn()
      render(
        <Tag disabled onRemove={onRemove}>
          Apple
        </Tag>,
      )
      const button = screen.getByRole('button', { name: 'Remove Apple' })
      expect(button).toBeDisabled()
      await userEvent.setup().click(button)
      expect(onRemove).not.toHaveBeenCalled()
    })
  })
})

describe('Tag removeButtonProps', () => {
  it('adds attributes to the remove button and keeps its class, name and click', () => {
    const onRemove = vi.fn()
    render(
      <Tag onRemove={onRemove} removeButtonProps={{ tabIndex: -1, className: 'extra' }}>
        Apple
      </Tag>,
    )
    const button = screen.getByRole('button', { name: 'Remove Apple' })
    expect(button).toHaveAttribute('tabindex', '-1')
    expect(button).toHaveClass('st-tag__remove', 'extra')
    fireEvent.click(button)
    expect(onRemove).toHaveBeenCalledTimes(1)
  })
})
