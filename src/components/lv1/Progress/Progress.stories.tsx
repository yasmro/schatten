import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from '../Text'
import { Progress } from './Progress'

const meta: Meta<typeof Progress> = {
  title: 'Components/lv1/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      description:
        'Current value from 0 to `max`. Omit it (or pass `null`) for an indeterminate bar. A value outside the range is clamped.',
      control: { type: 'number' },
      table: {
        type: { summary: 'number | null' },
      },
    },
    max: {
      description: 'Maximum value. Must be greater than 0.',
      control: { type: 'number' },
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '100' },
      },
    },
    size: {
      description: 'Thickness of the bar: `sm` 4px, `md` 8px, `lg` 12px.',
      control: 'select',
      options: ['sm', 'md', 'lg'],
      table: {
        type: { summary: '"sm" | "md" | "lg"' },
        defaultValue: { summary: 'md' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Progress>

export const Playground: Story = {
  name: 'Playground',
  args: {
    'aria-label': 'Upload',
    value: 60,
    max: 100,
    size: 'md',
  },
  render: (args) => (
    <div className="w-[320px]">
      <Progress {...args} />
    </div>
  ),
}

export const Values: Story = {
  name: 'Values',
  render: () => (
    // Five values in one frame: the bar is small, so one image holds the whole
    // range instead of five separate ones.
    <div className="flex w-[320px] flex-col gap-4">
      {[0, 25, 50, 75, 100].map((v) => (
        <Progress key={v} aria-label={`${v}%`} value={v} />
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div className="flex w-[320px] flex-col gap-4">
      <Progress aria-label="Small" size="sm" value={60} />
      <Progress aria-label="Medium" size="md" value={60} />
      <Progress aria-label="Large" size="lg" value={60} />
    </div>
  ),
}

export const Indeterminate: Story = {
  name: 'Indeterminate',
  render: () => (
    // Without `value` the amount is unknown. In use, the band slides (or pulses
    // under reduced motion). The VRT screenshot cancels the animation, so it
    // shows the band at its resting place (the left 40%), not a 40% value.
    <div className="flex w-[320px] flex-col gap-4">
      <Progress aria-label="Loading, small" size="sm" />
      <Progress aria-label="Loading, medium" size="md" />
      <Progress aria-label="Loading, large" size="lg" />
    </div>
  ),
}

export const WithLabel: Story = {
  name: 'With label',
  render: () => (
    // Progress shows no text. A <label for> names it and carries the visible
    // text; `aria-valuetext` changes what a screen reader announces (steps
    // instead of "60%").
    <div className="flex w-[320px] flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <label htmlFor="progress-upload" className="text-sm font-medium text-foreground">
            Uploading report.pdf
          </label>
          <Text as="span" size="sm" color="muted">
            60%
          </Text>
        </div>
        <Progress id="progress-upload" value={60} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <label htmlFor="progress-steps" className="text-sm font-medium text-foreground">
            Setup
          </label>
          <Text as="span" size="sm" color="muted">
            Step 3 of 5
          </Text>
        </div>
        <Progress id="progress-steps" value={3} max={5} aria-valuetext="3 of 5 steps" />
      </div>
    </div>
  ),
}
