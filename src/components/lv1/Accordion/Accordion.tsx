import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import { type ComponentPropsWithoutRef, forwardRef } from 'react'
import { resolveHeadingLevel } from '../../../lib/heading-level'
import { cn } from '../../../lib/utils'
import './Accordion.css'

/* ----- Root ----- */

/**
 * Props shared by both accordion types.
 *
 * Public props are native `<div>` props plus curated redeclarations — Radix
 * types never appear in the public signature (api-stability.md §Radix type
 * boundary). `dir` is omitted (RTL is out of scope, as for Tabs), and so is
 * the native `defaultValue`, which the two types redeclare with their own
 * value shape. `orientation` is not exposed: a horizontal accordion has no
 * use case yet, and adding it later is additive.
 */
type AccordionBaseProps = Omit<ComponentPropsWithoutRef<'div'>, 'dir' | 'defaultValue'> & {
  /**
   * Disables every item. An item stays disabled when either this or its own
   * `disabled` is true.
   * @default false
   */
  disabled?: boolean
}

export type AccordionSingleProps = AccordionBaseProps & {
  /**
   * How many items can be open at once.
   * - `single` — opening an item closes the one that was open
   * - `multiple` — items open and close independently
   */
  type: 'single'
  /**
   * The open item's value (controlled). `''` when every item is closed.
   */
  value?: string
  /**
   * The initially open item's value (uncontrolled).
   */
  defaultValue?: string
  /**
   * Fired when the open item changes. Receives `''` when the last open item
   * closes (only possible with `collapsible`).
   */
  onValueChange?: (value: string) => void
  /**
   * Lets the open item close when its trigger is pressed again. Without it,
   * one item always stays open once any has been opened.
   * @default false
   */
  collapsible?: boolean
}

export type AccordionMultipleProps = AccordionBaseProps & {
  /**
   * How many items can be open at once.
   * - `single` — opening an item closes the one that was open
   * - `multiple` — items open and close independently
   */
  type: 'multiple'
  /**
   * The open items' values (controlled).
   */
  value?: string[]
  /**
   * The initially open items' values (uncontrolled).
   * @default []
   */
  defaultValue?: string[]
  /**
   * Fired when the set of open items changes.
   */
  onValueChange?: (value: string[]) => void
}

/**
 * Props for the Accordion root. A union on `type`: `value` / `defaultValue` /
 * `onValueChange` take a `string` for `single` and a `string[]` for
 * `multiple`, and `collapsible` exists only on `single`.
 */
export type AccordionProps = AccordionSingleProps | AccordionMultipleProps

/**
 * A vertically stacked set of sections, each opened and closed by its own
 * heading button. Compound: compose `AccordionItem` / `AccordionTrigger` /
 * `AccordionContent` inside it (component-architecture §2).
 *
 * Accessibility: each trigger is a native `<button>` inside a heading (level
 * set by `AccordionTrigger`'s `headingLevel`), carries `aria-expanded`, and
 * names its panel, which renders as `role="region"`. Radix wires the keyboard
 * — Enter / Space toggle, ArrowDown / ArrowUp / Home / End move between
 * triggers. A named region is a landmark, so an accordion with many items
 * adds many landmarks; it is meant for content sections (FAQ, settings
 * groups), not for navigation menus.
 */
const Accordion = forwardRef<HTMLDivElement, AccordionProps>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Root ref={ref} className={cn('st-accordion', className)} {...props} />
))
Accordion.displayName = 'Accordion'

/* ----- Item ----- */

export interface AccordionItemProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * The value identifying this item. Required — it is what the root's
   * `value` / `defaultValue` / `onValueChange` refer to.
   */
  value: string
  /**
   * Disables this item only.
   * @default false
   */
  disabled?: boolean
}

const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, ...props }, ref) => (
    <AccordionPrimitive.Item ref={ref} className={cn('st-accordion__item', className)} {...props} />
  ),
)
AccordionItem.displayName = 'AccordionItem'

/* ----- Trigger ----- */

export interface AccordionTriggerProps extends ComponentPropsWithoutRef<'button'> {
  /**
   * Level of the heading that wraps the trigger. Pick the level that fits the
   * page's heading outline — the accordion does not decide it.
   * @default 3
   */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
}

/**
 * The button that opens and closes its item, wrapped in a heading.
 *
 * Radix's `Header` part is rendered here rather than exported: it only wraps
 * the trigger in a heading, so `headingLevel` replaces it
 * (component-architecture §2, carved exception). `className`, `ref`,
 * `data-testid` and every other prop land on the `<button>`, not on the
 * heading.
 */
const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, headingLevel = 3, children, ...props }, ref) => {
    const Heading = `h${resolveHeadingLevel(headingLevel, 3, 'AccordionTrigger')}` as const
    return (
      <AccordionPrimitive.Header asChild>
        <Heading className="st-accordion__header">
          <AccordionPrimitive.Trigger
            ref={ref}
            className={cn('st-accordion__trigger', className)}
            {...props}
          >
            {children}
            <ChevronDown className="st-accordion__chevron" aria-hidden="true" />
          </AccordionPrimitive.Trigger>
        </Heading>
      </AccordionPrimitive.Header>
    )
  },
)
AccordionTrigger.displayName = 'AccordionTrigger'

/* ----- Content ----- */

export interface AccordionContentProps extends ComponentPropsWithoutRef<'div'> {}

/**
 * The panel of an item (`role="region"`, named by its trigger). `children`
 * are rendered inside an inner wrapper that carries the padding, so the
 * height animation on the panel itself collapses to zero.
 */
const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, ...props }, ref) => (
    <AccordionPrimitive.Content
      ref={ref}
      className={cn('st-accordion__content', className)}
      {...props}
    >
      <div className="st-accordion__content-inner">{children}</div>
    </AccordionPrimitive.Content>
  ),
)
AccordionContent.displayName = 'AccordionContent'

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
