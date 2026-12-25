import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Field } from '../../components/lv1/Field'
import { Slider } from './Slider'

const meta: Meta<typeof Slider> = {
  title: 'Exploration/UI SDK Slider',
  component: Slider,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
}
export default meta
type Story = StoryObj<typeof Slider>

export const Playground: Story = {
  args: { label: 'Volume', defaultValue: 40, size: 'md' },
}

export const Single: Story = {
  name: 'Single value',
  render: () => (
    <div className="flex flex-col gap-6">
      <Slider label="Volume" defaultValue={40} />
      <Slider
        label="Opacity"
        defaultValue={0.6}
        min={0}
        max={1}
        step={0.05}
        format={{ style: 'percent' }}
      />
    </div>
  ),
}

export const Range: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Slider
        label="Price"
        defaultValue={[25, 70]}
        step={5}
        thumbLabel={['Minimum price', 'Maximum price']}
        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
      />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Slider size="sm" label="Small" defaultValue={30} />
      <Slider size="md" label="Medium" defaultValue={50} />
      <Slider size="lg" label="Large" defaultValue={[20, 80]} />
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Slider label="Error" defaultValue={70} isError />
      <Slider label="Disabled" defaultValue={50} disabled />
      <Slider label="Disabled range" defaultValue={[20, 60]} disabled />
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex gap-8">
      <Slider orientation="vertical" aria-label="Bass" defaultValue={50} hideValue />
      <Slider orientation="vertical" aria-label="Treble" defaultValue={[20, 70]} hideValue />
    </div>
  ),
}

export const InsideField: Story = {
  name: 'Inside Field',
  render: () => (
    <Field label="Brightness" description="Applies to the whole screen.">
      <Slider defaultValue={60} />
    </Field>
  ),
}

export const Controlled: Story = {
  render: function Render() {
    const [value, setValue] = useState<[number, number]>([30, 70])
    return (
      <div className="flex flex-col gap-3">
        <Slider
          label="Controlled"
          value={value}
          onValueChange={(v: [number, number]) => setValue(v)}
        />
        <button type="button" onClick={() => setValue([30, 70])}>
          Reset
        </button>
      </div>
    )
  },
}
