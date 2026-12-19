import type { Meta, StoryObj } from '@storybook/react-vite'
import { Box } from './Box'

/**
 * Parity stories — React `<Box>` and hand-written vanilla `<div>`s carrying
 * the matching `.st-box` class chain must render pixel-identical. Backs the
 * VRT in `Box.parity.vrt.spec.ts`.
 *
 * The React `<Box>` import pulls in `Box.css` as a side effect, so the
 * `.st-box` rules are loaded for the vanilla half too. Box has no ARIA
 * of its own, so there is nothing to wire by hand on the vanilla side.
 */
const meta: Meta<typeof Box> = {
  title: 'Components/lv1/Box',
  component: Box,
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj<typeof Box>

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid max-w-5xl grid-cols-2 gap-12">
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Box padding={4} className="border border-border text-xs text-foreground-muted">
          p4
        </Box>
        <Box
          paddingX={8}
          paddingY={2}
          className="border border-border text-xs text-foreground-muted"
        >
          x8 y2
        </Box>
        <Box
          padding={6}
          paddingX={1}
          className="border border-border text-xs text-foreground-muted"
        >
          p6 x1
        </Box>
        <Box padding={0} className="border border-border text-xs text-foreground-muted">
          p0
        </Box>
      </div>
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="st-box st-box--p-4 border border-border text-xs text-foreground-muted">
          p4
        </div>
        <div className="st-box st-box--px-8 st-box--py-2 border border-border text-xs text-foreground-muted">
          x8 y2
        </div>
        <div className="st-box st-box--p-6 st-box--px-1 border border-border text-xs text-foreground-muted">
          p6 x1
        </div>
        <div className="st-box st-box--p-0 border border-border text-xs text-foreground-muted">
          p0
        </div>
      </div>
    </div>
  ),
}
