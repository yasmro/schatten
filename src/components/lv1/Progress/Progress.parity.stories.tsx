import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from './Progress'

/**
 * Parity stories — React `<Progress>` and a hand-written vanilla `<progress>`
 * with the matching `.st-progress` class chain must render pixel-identical.
 * Backs the VRT in `Progress.parity.vrt.spec.ts`.
 *
 * The React `<Progress>` import pulls in `Progress.css` as a side effect, so the
 * rules are loaded for the vanilla half too. The VRT spec pauses animations, so
 * the indeterminate bar is a still frame.
 *
 * The vanilla side writes `value`, `max` and `aria-label` by hand: the React
 * layer defaults `max` to 100, while the native default is 1.
 */
const meta: Meta<typeof Progress> = {
  title: 'Components/lv1/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Progress>

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="flex w-[240px] flex-col gap-4">
        <p className="text-xs text-foreground-muted">React</p>
        <Progress aria-label="Small" size="sm" value={25} />
        <Progress aria-label="Medium" size="md" value={60} />
        <Progress aria-label="Large" size="lg" value={100} />
        <Progress aria-label="Indeterminate" />
      </div>
      <div className="flex w-[240px] flex-col gap-4">
        <p className="text-xs text-foreground-muted">Vanilla HTML</p>
        <progress className="st-progress st-progress--sm" value={25} max={100} aria-label="Small" />
        <progress
          className="st-progress st-progress--md"
          value={60}
          max={100}
          aria-label="Medium"
        />
        <progress
          className="st-progress st-progress--lg"
          value={100}
          max={100}
          aria-label="Large"
        />
        <progress className="st-progress st-progress--md" max={100} aria-label="Indeterminate" />
      </div>
    </div>
  ),
}
