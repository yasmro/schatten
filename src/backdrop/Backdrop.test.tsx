import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Backdrop } from './Backdrop'

// jsdom has no WebGL and no IntersectionObserver, so this is the fallback the
// server and a browser without them show. The motion is in Backdrop.browser.test.tsx.

describe('Backdrop', () => {
  it('renders the soft static background with its children', () => {
    const { container } = render(<Backdrop>Hello</Backdrop>)
    const root = container.firstElementChild
    expect(root).toHaveClass('st-backdrop', 'st-backdrop--soft')
    expect(root).toHaveTextContent('Hello')
  })

  it('applies the vivid class for variant="vivid"', () => {
    const { container } = render(<Backdrop variant="vivid" />)
    expect(container.firstElementChild).toHaveClass('st-backdrop', 'st-backdrop--vivid')
    expect(container.firstElementChild).not.toHaveClass('st-backdrop--soft')
  })

  it('forwards className, ref, data-testid and other attributes to the root', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Backdrop ref={ref} className="hero" data-testid="bg" aria-label="x" id="h" />)
    const root = screen.getByTestId('bg')
    expect(ref.current).toBe(root)
    expect(root).toHaveClass('hero', 'st-backdrop')
    expect(root).toHaveAttribute('id', 'h')
  })

  it('shows no pause button while there is nothing moving', () => {
    render(<Backdrop />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('hides the canvas from assistive technology and leaves it pending', () => {
    const { container } = render(<Backdrop />)
    const canvas = container.querySelector('canvas')
    expect(canvas).toHaveAttribute('aria-hidden', 'true')
    expect(canvas).toHaveAttribute('data-state', 'pending')
  })

  it('renders on the server with the static class and no button', () => {
    const html = renderToString(<Backdrop variant="vivid">Hi</Backdrop>)
    expect(html).toContain('st-backdrop--vivid')
    expect(html).toContain('data-state="pending"')
    expect(html).not.toContain('<button')
  })
})
