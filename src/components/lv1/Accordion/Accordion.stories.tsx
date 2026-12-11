import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './Accordion'

const meta: Meta<typeof Accordion> = {
  title: 'Components/lv1/Accordion',
  component: Accordion,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      description:
        'How many items can be open at once. `single` closes the open item when another opens; `multiple` lets items open independently.',
      control: 'inline-radio',
      options: ['single', 'multiple'],
      table: {
        type: { summary: '"single" | "multiple"' },
      },
    },
    collapsible: {
      description:
        'Lets the open item close when its trigger is pressed again. Only with `type="single"`.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      description: 'Disables every item.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Accordion>

export const Playground: Story = {
  name: 'Playground',
  args: {
    type: 'single',
    collapsible: true,
    disabled: false,
  },
  render: (args) => (
    <Accordion {...args} style={{ width: 400 }}>
      <AccordionItem value="shipping">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Orders ship within two business days and arrive in three to five days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>
          You can return any unused item within 30 days for a full refund.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>How do I contact support?</AccordionTrigger>
        <AccordionContent>
          Write to us from the Help page. We reply within one business day.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

/**
 * `type="single"` with `collapsible`: one item is open at a time, and the open
 * item closes when its trigger is pressed again.
 */
export const Default: Story = {
  name: 'Default',
  render: () => (
    <Accordion type="single" collapsible defaultValue="shipping" style={{ width: 400 }}>
      <AccordionItem value="shipping">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Orders ship within two business days and arrive in three to five days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>
          You can return any unused item within 30 days for a full refund.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>How do I contact support?</AccordionTrigger>
        <AccordionContent>
          Write to us from the Help page. We reply within one business day.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

/**
 * `type="multiple"`: items open and close independently, so several can be
 * open at once.
 */
export const Multiple: Story = {
  name: 'Multiple',
  render: () => (
    <Accordion type="multiple" defaultValue={['shipping', 'support']} style={{ width: 400 }}>
      <AccordionItem value="shipping">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Orders ship within two business days and arrive in three to five days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>
          You can return any unused item within 30 days for a full refund.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>How do I contact support?</AccordionTrigger>
        <AccordionContent>
          Write to us from the Help page. We reply within one business day.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

/**
 * `disabled` on one item disables that item only; `disabled` on the root
 * disables every item.
 */
export const Disabled: Story = {
  name: 'Disabled',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, width: 400 }}>
      <Accordion type="single" collapsible defaultValue="shipping">
        <AccordionItem value="shipping">
          <AccordionTrigger>How long does shipping take?</AccordionTrigger>
          <AccordionContent>Orders ship within two business days.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns" disabled>
          <AccordionTrigger>Can I return an item? (disabled item)</AccordionTrigger>
          <AccordionContent>You can return any unused item within 30 days.</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion type="single" collapsible disabled defaultValue="shipping">
        <AccordionItem value="shipping">
          <AccordionTrigger>Disabled root, open item</AccordionTrigger>
          <AccordionContent>
            The content stays readable while the root is disabled.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>Disabled root, closed item</AccordionTrigger>
          <AccordionContent>Hidden.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
}
