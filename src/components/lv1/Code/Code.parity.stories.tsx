import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from '../Text'
import { Code } from './Code'

/**
 * Parity stories — the React `<Code>` and a hand-written `<code class="st-code">`
 * must render pixel-identical. Backs the VRT in `Code.parity.vrt.spec.ts`.
 */
const meta: Meta<typeof Code> = {
  title: 'Components/lv1/Code',
  component: Code,
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj<typeof Code>

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid max-w-3xl grid-cols-2 gap-12">
      <div className="space-y-4">
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Text>
          <Code>Provider</Code> で、最上位を囲む。
        </Text>
        <Text variant="heading" as="h3">
          <Code>Code</Code> の見出し
        </Text>
      </div>

      <div className="space-y-4">
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <p className="st-text st-text--body st-text--sans st-text--md st-text--default">
          <code className="st-code">Provider</code> で、最上位を囲む。
        </p>
        <h3 className="st-text st-text--heading st-text--sans st-text--md st-text--default">
          <code className="st-code">Code</code> の見出し
        </h3>
      </div>
    </div>
  ),
}
