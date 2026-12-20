import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { progressVariants } from '../../../variants/progress'
import { Progress } from './Progress'

afterEach(() => {
  vi.restoreAllMocks()
})

function spyWarn() {
  return vi.spyOn(console, 'warn').mockImplementation(() => {})
}

describe('Progress', () => {
  it('renders a progressbar that is found by role and name', () => {
    render(<Progress aria-label="Upload" value={60} />)
    expect(screen.getByRole('progressbar', { name: 'Upload' })).toBeInTheDocument()
  })

  it('does not add a role of its own to the native element', () => {
    render(<Progress aria-label="Upload" value={60} />)
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('role')
  })

  it('forwards className alongside the block class', () => {
    render(<Progress aria-label="Upload" value={60} className="custom" />)
    expect(screen.getByRole('progressbar')).toHaveClass('st-progress', 'custom')
  })

  it('forwards data-testid and other attributes to the root', () => {
    render(<Progress aria-label="Upload" value={60} data-testid="bar" id="p" />)
    expect(screen.getByTestId('bar')).toHaveAttribute('id', 'p')
  })

  it('forwards ref to the <progress> element', () => {
    const ref = createRef<HTMLProgressElement>()
    render(<Progress ref={ref} aria-label="Upload" value={60} />)
    expect(ref.current).toBeInstanceOf(HTMLProgressElement)
  })

  it('passes aria-valuetext through', () => {
    render(<Progress aria-label="Setup" value={3} max={5} aria-valuetext="3 of 5 steps" />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '3 of 5 steps')
  })

  describe('value and max', () => {
    it('writes value and max as attributes', () => {
      render(<Progress aria-label="Upload" value={3} max={5} />)
      const el = screen.getByRole('progressbar')
      expect(el).toHaveAttribute('value', '3')
      expect(el).toHaveAttribute('max', '5')
    })

    it('defaults max to 100', () => {
      render(<Progress aria-label="Upload" value={60} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('max', '100')
    })

    it('keeps value 0 as a determinate bar', () => {
      render(<Progress aria-label="Upload" value={0} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0')
    })
  })

  describe('indeterminate', () => {
    it('has no value attribute when value is omitted', () => {
      render(<Progress aria-label="Loading" />)
      expect(screen.getByRole('progressbar')).not.toHaveAttribute('value')
    })

    it('has no value attribute when value is null', () => {
      render(<Progress aria-label="Loading" value={null} />)
      expect(screen.getByRole('progressbar')).not.toHaveAttribute('value')
    })
  })

  describe('invalid values', () => {
    it('clamps a value above max and warns', () => {
      const warn = spyWarn()
      render(<Progress aria-label="Upload" value={150} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('value', '100')
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('clamped'))
    })

    it('clamps a negative value to 0 and warns', () => {
      const warn = spyWarn()
      render(<Progress aria-label="Upload" value={-5} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0')
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('clamped'))
    })

    it('shows indeterminate for NaN and warns', () => {
      const warn = spyWarn()
      render(<Progress aria-label="Upload" value={Number.NaN} />)
      expect(screen.getByRole('progressbar')).not.toHaveAttribute('value')
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('finite'))
    })

    it('shows indeterminate for Infinity and warns', () => {
      const warn = spyWarn()
      render(<Progress aria-label="Upload" value={Number.POSITIVE_INFINITY} />)
      expect(screen.getByRole('progressbar')).not.toHaveAttribute('value')
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('finite'))
    })

    it('falls back to max 100 for max 0 and warns', () => {
      const warn = spyWarn()
      render(<Progress aria-label="Upload" value={50} max={0} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('max', '100')
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('`max`'))
    })

    it('falls back to max 100 for a negative max and warns', () => {
      const warn = spyWarn()
      render(<Progress aria-label="Upload" value={50} max={-1} />)
      expect(screen.getByRole('progressbar')).toHaveAttribute('max', '100')
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('`max`'))
    })

    it('does not warn for a valid value', () => {
      const warn = spyWarn()
      render(<Progress aria-label="Upload" value={100} max={100} />)
      expect(warn).not.toHaveBeenCalled()
    })
  })

  describe('accessible name', () => {
    it('is taken from aria-label', () => {
      render(<Progress aria-label="Upload" value={1} />)
      expect(screen.getByRole('progressbar', { name: 'Upload' })).toBeInTheDocument()
    })

    it('is taken from aria-labelledby', () => {
      render(
        <>
          <span id="t">Sync</span>
          <Progress aria-labelledby="t" value={1} />
        </>,
      )
      expect(screen.getByRole('progressbar', { name: 'Sync' })).toBeInTheDocument()
    })

    it('is taken from a <label htmlFor>', () => {
      render(
        <>
          <label htmlFor="p">Install</label>
          <Progress id="p" value={1} />
        </>,
      )
      expect(screen.getByRole('progressbar', { name: 'Install' })).toBeInTheDocument()
    })

    it('warns when no aria-label, aria-labelledby or <label> names it', () => {
      const warn = spyWarn()
      render(<Progress value={1} />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('accessible name'))
    })

    it('warns when it has an id but no <label> points at it', () => {
      const warn = spyWarn()
      render(<Progress id="p" value={1} />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('accessible name'))
    })

    it('does not warn when a <label htmlFor> points at it', () => {
      const warn = spyWarn()
      render(
        <>
          <label htmlFor="p">Install</label>
          <Progress id="p" value={1} />
        </>,
      )
      expect(warn).not.toHaveBeenCalled()
    })

    it.each([
      ['aria-label', { 'aria-label': 'Upload' }],
      ['aria-labelledby', { 'aria-labelledby': 'x' }],
    ])('does not warn when %s is given', (_name, props) => {
      const warn = spyWarn()
      render(<Progress value={1} {...props} />)
      expect(warn).not.toHaveBeenCalled()
    })
  })

  describe('warnings are not repeated on re-render', () => {
    it('warns once for a nameless bar across re-renders', () => {
      const warn = spyWarn()
      const { rerender } = render(<Progress value={1} />)
      rerender(<Progress value={2} />)
      rerender(<Progress value={3} />)
      expect(warn).toHaveBeenCalledTimes(1)
    })

    it('warns once for a clamped value across re-renders of the same value', () => {
      const warn = spyWarn()
      const { rerender } = render(<Progress aria-label="Upload" value={150} />)
      rerender(<Progress aria-label="Upload" value={150} />)
      expect(warn).toHaveBeenCalledTimes(1)
    })

    it('warns again when the value changes to another invalid one', () => {
      const warn = spyWarn()
      const { rerender } = render(<Progress aria-label="Upload" value={150} />)
      rerender(<Progress aria-label="Upload" value={-5} />)
      expect(warn).toHaveBeenCalledTimes(2)
    })
  })

  describe('class API', () => {
    it('defaults to st-progress--md', () => {
      render(<Progress aria-label="Upload" value={1} />)
      expect(screen.getByRole('progressbar')).toHaveClass('st-progress', 'st-progress--md')
    })

    it('emits a distinct class per size', () => {
      for (const size of ['sm', 'md', 'lg'] as const) {
        const { unmount } = render(<Progress aria-label="Upload" value={1} size={size} />)
        const el = screen.getByRole('progressbar')
        expect(el).toHaveClass('st-progress', `st-progress--${size}`)
        for (const other of ['sm', 'md', 'lg'].filter((s) => s !== size)) {
          expect(el).not.toHaveClass(`st-progress--${other}`)
        }
        unmount()
      }
    })

    it('progressVariants() returns the same chain for a non-React element', () => {
      expect(progressVariants({ size: 'lg' })).toBe('st-progress st-progress--lg')
    })
  })
})
