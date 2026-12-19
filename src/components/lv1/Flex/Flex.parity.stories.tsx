import type { Meta, StoryObj } from '@storybook/react-vite'
import { Flex } from './Flex'

/**
 * Parity stories — React `<Flex>` and hand-written vanilla `<div>`s carrying
 * the matching `.st-flex` class chain must render pixel-identical. Backs the
 * VRT in `Flex.parity.vrt.spec.ts`.
 *
 * The React `<Flex>` import pulls in `Flex.css` as a side effect, so the
 * `.st-flex` rules are loaded for the vanilla half too. Flex has no ARIA
 * of its own, so there is nothing to wire by hand on the vanilla side.
 */
const meta: Meta<typeof Flex> = {
  title: 'Components/lv1/Flex',
  component: Flex,
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj<typeof Flex>

const CELL =
  'flex h-8 items-center justify-center border border-border bg-surface px-3 text-xs text-foreground-muted'

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid max-w-5xl grid-cols-2 gap-12">
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Flex gap={4} align="center" justify="between" className="w-72">
          <div className={CELL}>1</div>
          <div className={`${CELL} h-16`}>2</div>
          <div className={CELL}>3</div>
        </Flex>
        <Flex direction="column" gap={2} align="start">
          <div className={CELL}>a</div>
          <div className={CELL}>b</div>
        </Flex>
        <Flex wrap gap={1} className="w-40">
          <div className={CELL}>w1</div>
          <div className={CELL}>w2</div>
          <div className={CELL}>w3</div>
          <div className={CELL}>w4</div>
        </Flex>
        <div>
          x{' '}
          <Flex inline gap={2} align="baseline">
            <div className={CELL}>i1</div>
            <div className={CELL}>i2</div>
          </Flex>{' '}
          y
        </div>
      </div>
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="st-flex st-flex--row st-flex--gap-4 st-flex--align-center st-flex--justify-between w-72">
          <div className={CELL}>1</div>
          <div className={`${CELL} h-16`}>2</div>
          <div className={CELL}>3</div>
        </div>
        <div className="st-flex st-flex--column st-flex--gap-2 st-flex--align-start">
          <div className={CELL}>a</div>
          <div className={CELL}>b</div>
        </div>
        <div className="st-flex st-flex--row st-flex--wrap st-flex--gap-1 w-40">
          <div className={CELL}>w1</div>
          <div className={CELL}>w2</div>
          <div className={CELL}>w3</div>
          <div className={CELL}>w4</div>
        </div>
        <div>
          x{' '}
          <div className="st-flex st-flex--row st-flex--inline st-flex--gap-2 st-flex--align-baseline">
            <div className={CELL}>i1</div>
            <div className={CELL}>i2</div>
          </div>{' '}
          y
        </div>
      </div>
    </div>
  ),
}
