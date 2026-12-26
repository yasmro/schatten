import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { codeVariants } from '../../../variants/code'
import { Code } from './Code'

describe('Code', () => {
  it('renders its children in a <code> element', () => {
    render(<Code>Provider</Code>)
    expect(screen.getByText('Provider').tagName).toBe('CODE')
  })

  it('exposes the native code role', () => {
    render(<Code>Provider</Code>)
    expect(screen.getByRole('code')).toHaveTextContent('Provider')
  })

  it('adds the class API class and keeps a custom className', () => {
    render(<Code className="custom-class">x</Code>)
    expect(screen.getByRole('code')).toHaveClass('st-code', 'custom-class')
  })

  it('forwards data-testid and other attributes to the element', () => {
    render(
      <Code data-testid="my-code" title="provider">
        x
      </Code>,
    )
    expect(screen.getByTestId('my-code')).toHaveAttribute('title', 'provider')
  })

  it('forwards ref to the <code> element', () => {
    const ref = createRef<HTMLElement>()
    render(<Code ref={ref}>x</Code>)
    expect(ref.current?.tagName).toBe('CODE')
  })

  it('gives the same class string from codeVariants()', () => {
    expect(codeVariants()).toBe('st-code')
  })
})
