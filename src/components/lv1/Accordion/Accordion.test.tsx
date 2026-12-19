import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  type AccordionTriggerProps,
} from './Accordion'

function Items(props: {
  disabledSecond?: boolean
  headingLevel?: AccordionTriggerProps['headingLevel']
}) {
  return (
    <>
      <AccordionItem value="one">
        <AccordionTrigger headingLevel={props.headingLevel}>Section 1</AccordionTrigger>
        <AccordionContent>Content 1</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two" disabled={props.disabledSecond}>
        <AccordionTrigger>Section 2</AccordionTrigger>
        <AccordionContent>Content 2</AccordionContent>
      </AccordionItem>
    </>
  )
}

function SingleAccordion(props: {
  defaultValue?: string
  value?: string
  onValueChange?: (v: string) => void
  collapsible?: boolean
  disabled?: boolean
  disabledSecond?: boolean
  headingLevel?: AccordionTriggerProps['headingLevel']
}) {
  return (
    <Accordion
      type="single"
      defaultValue={props.defaultValue}
      value={props.value}
      onValueChange={props.onValueChange}
      collapsible={props.collapsible}
      disabled={props.disabled}
    >
      <Items disabledSecond={props.disabledSecond} headingLevel={props.headingLevel} />
    </Accordion>
  )
}

function MultipleAccordion(props: {
  defaultValue?: string[]
  value?: string[]
  onValueChange?: (v: string[]) => void
}) {
  return (
    <Accordion
      type="multiple"
      defaultValue={props.defaultValue}
      value={props.value}
      onValueChange={props.onValueChange}
    >
      <Items />
    </Accordion>
  )
}

const trigger = (name: string) => screen.getByRole('button', { name })

describe('Accordion', () => {
  it('renders every trigger as a button named by its text', () => {
    render(<SingleAccordion />)
    expect(trigger('Section 1')).toBeInTheDocument()
    expect(trigger('Section 2')).toBeInTheDocument()
  })

  it('renders closed items without their content', () => {
    render(<SingleAccordion />)
    expect(trigger('Section 1')).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument()
  })

  describe('forwarding', () => {
    it('forwards className, ref and data-testid to the root', () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <Accordion type="single" className="custom" ref={ref} data-testid="faq">
          <Items />
        </Accordion>,
      )
      const root = screen.getByTestId('faq')
      expect(root).toHaveClass('st-accordion', 'custom')
      expect(ref.current).toBe(root)
    })

    it('forwards className, ref and data-testid to an item', () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <Accordion type="single">
          <AccordionItem value="one" className="custom" ref={ref} data-testid="item">
            <AccordionTrigger>Section 1</AccordionTrigger>
            <AccordionContent>Content 1</AccordionContent>
          </AccordionItem>
        </Accordion>,
      )
      const item = screen.getByTestId('item')
      expect(item).toHaveClass('st-accordion__item', 'custom')
      expect(ref.current).toBe(item)
    })

    it('forwards className, ref and data-testid to the trigger button, not the heading', () => {
      const ref = createRef<HTMLButtonElement>()
      render(
        <Accordion type="single">
          <AccordionItem value="one">
            <AccordionTrigger className="custom" ref={ref} data-testid="trigger">
              Section 1
            </AccordionTrigger>
            <AccordionContent>Content 1</AccordionContent>
          </AccordionItem>
        </Accordion>,
      )
      const button = screen.getByTestId('trigger')
      expect(button.tagName).toBe('BUTTON')
      expect(button).toHaveClass('st-accordion__trigger', 'custom')
      expect(ref.current).toBe(button)
      expect(screen.getByRole('heading')).not.toHaveAttribute('data-testid')
    })

    it('forwards className, ref and data-testid to the content panel', () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <Accordion type="single" defaultValue="one">
          <AccordionItem value="one">
            <AccordionTrigger>Section 1</AccordionTrigger>
            <AccordionContent className="custom" ref={ref} data-testid="panel">
              Content 1
            </AccordionContent>
          </AccordionItem>
        </Accordion>,
      )
      const panel = screen.getByTestId('panel')
      expect(panel).toHaveClass('st-accordion__content', 'custom')
      expect(ref.current).toBe(panel)
    })
  })

  describe('heading', () => {
    it('wraps the trigger in an h3 by default', () => {
      render(<SingleAccordion />)
      const heading = screen.getByRole('heading', { level: 3, name: 'Section 1' })
      expect(heading).toContainElement(trigger('Section 1'))
    })

    it('renders the heading level given by headingLevel', () => {
      render(<SingleAccordion headingLevel={2} />)
      expect(screen.getByRole('heading', { level: 2, name: 'Section 1' })).toBeInTheDocument()
    })

    it('keeps the heading when headingLevel is outside 1 to 6', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SingleAccordion headingLevel={8 as never} />)
      expect(screen.getByRole('heading', { level: 6, name: 'Section 1' })).toBeInTheDocument()
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('AccordionTrigger: `headingLevel` 8'),
      )
      warn.mockRestore()
    })
  })

  describe('type="single"', () => {
    it('opens an item and names its region after the trigger', async () => {
      const user = userEvent.setup()
      render(<SingleAccordion />)
      await user.click(trigger('Section 1'))
      expect(trigger('Section 1')).toHaveAttribute('aria-expanded', 'true')
      expect(screen.getByRole('region', { name: 'Section 1' })).toHaveTextContent('Content 1')
    })

    it('closes the open item when another opens', async () => {
      const user = userEvent.setup()
      render(<SingleAccordion defaultValue="one" />)
      await user.click(trigger('Section 2'))
      expect(trigger('Section 1')).toHaveAttribute('aria-expanded', 'false')
      expect(trigger('Section 2')).toHaveAttribute('aria-expanded', 'true')
    })

    it('keeps the open item open on a second press without collapsible', async () => {
      const user = userEvent.setup()
      render(<SingleAccordion defaultValue="one" />)
      await user.click(trigger('Section 1'))
      expect(trigger('Section 1')).toHaveAttribute('aria-expanded', 'true')
    })

    it('closes the open item and reports "" with collapsible', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<SingleAccordion defaultValue="one" collapsible onValueChange={onValueChange} />)
      await user.click(trigger('Section 1'))
      expect(trigger('Section 1')).toHaveAttribute('aria-expanded', 'false')
      expect(onValueChange).toHaveBeenCalledWith('')
    })

    it('follows a controlled value and reports the requested one', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<SingleAccordion value="one" onValueChange={onValueChange} />)
      await user.click(trigger('Section 2'))
      expect(onValueChange).toHaveBeenCalledWith('two')
      // The parent did not update `value`, so the open item stays put.
      expect(trigger('Section 1')).toHaveAttribute('aria-expanded', 'true')
      expect(trigger('Section 2')).toHaveAttribute('aria-expanded', 'false')
    })
  })

  describe('type="multiple"', () => {
    it('opens items independently', async () => {
      const user = userEvent.setup()
      render(<MultipleAccordion defaultValue={['one']} />)
      await user.click(trigger('Section 2'))
      expect(trigger('Section 1')).toHaveAttribute('aria-expanded', 'true')
      expect(trigger('Section 2')).toHaveAttribute('aria-expanded', 'true')
    })

    it('reports the open values as an array', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<MultipleAccordion value={['one']} onValueChange={onValueChange} />)
      await user.click(trigger('Section 2'))
      expect(onValueChange).toHaveBeenCalledWith(['one', 'two'])
    })
  })

  describe('disabled', () => {
    it('disables every trigger when the root is disabled', () => {
      render(<SingleAccordion disabled />)
      expect(trigger('Section 1')).toBeDisabled()
      expect(trigger('Section 2')).toBeDisabled()
    })

    it('disables only the trigger of a disabled item', async () => {
      const user = userEvent.setup()
      render(<SingleAccordion disabledSecond />)
      expect(trigger('Section 1')).toBeEnabled()
      expect(trigger('Section 2')).toBeDisabled()
      await user.click(trigger('Section 2'))
      expect(trigger('Section 2')).toHaveAttribute('aria-expanded', 'false')
    })
  })

  describe('class API', () => {
    it('emits the canonical st-accordion__* class chain', () => {
      const { container } = render(<SingleAccordion defaultValue="one" />)
      expect(container.querySelector('.st-accordion')).toBeInTheDocument()
      expect(container.querySelectorAll('.st-accordion__item')).toHaveLength(2)
      expect(screen.getByRole('heading', { name: 'Section 1' })).toHaveClass('st-accordion__header')
      expect(trigger('Section 1')).toHaveClass('st-accordion__trigger')
      const region = screen.getByRole('region', { name: 'Section 1' })
      expect(region).toHaveClass('st-accordion__content')
      // The padding lives on the inner wrapper, a direct child of the panel,
      // so the panel itself can collapse to zero height.
      expect(region.firstElementChild).toHaveClass('st-accordion__content-inner')
    })

    it('renders an aria-hidden chevron inside each trigger', () => {
      render(<SingleAccordion />)
      const chevron = trigger('Section 1').querySelector('.st-accordion__chevron')
      expect(chevron).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('types', () => {
    it('rejects collapsible and a string[] value outside their type', () => {
      const typeChecks = () => (
        <>
          {/* @ts-expect-error — collapsible exists only on type="single" */}
          <Accordion type="multiple" collapsible />
          {/* @ts-expect-error — type="single" takes a string, not string[] */}
          <Accordion type="single" value={['one']} />
        </>
      )
      expect(typeChecks).toBeTypeOf('function')
    })
  })
})
