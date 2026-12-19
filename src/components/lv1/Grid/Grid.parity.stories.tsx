import type { Meta, StoryObj } from '@storybook/react-vite'
import { Grid } from './Grid'

/**
 * Parity stories — React `<Grid>` and hand-written vanilla `<div>`s carrying
 * the matching `.st-grid` class chain must render pixel-identical. Backs the
 * VRT in `Grid.parity.vrt.spec.ts`.
 *
 * The React `<Grid>` import pulls in `Grid.css` as a side effect, so the
 * `.st-grid` rules are loaded for the vanilla half too. Grid has no ARIA
 * of its own, so there is nothing to wire by hand on the vanilla side.
 */
const meta: Meta<typeof Grid> = {
  title: 'Components/lv1/Grid',
  component: Grid,
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj<typeof Grid>

const CELL =
  'flex h-8 items-center justify-center border border-border bg-surface px-3 text-xs text-foreground-muted'

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid max-w-5xl grid-cols-2 gap-12">
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Grid columns={3} gap={2} className="w-72">
          <div className={CELL}>1</div>
          <div className={CELL}>2</div>
          <div className={CELL}>3</div>
          <div className={CELL}>4</div>
        </Grid>
        <Grid columns={2} gap={4} align="center" className="w-72">
          <div className={`${CELL} h-16`}>a</div>
          <div className={CELL}>b</div>
        </Grid>
        <Grid autoFit="sm" gap={2} className="w-[30rem]">
          <div className={CELL}>f1</div>
          <div className={CELL}>f2</div>
          <div className={CELL}>f3</div>
        </Grid>
      </div>
      <div className="space-y-6">
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="st-grid st-grid--cols-3 st-grid--gap-2 w-72">
          <div className={CELL}>1</div>
          <div className={CELL}>2</div>
          <div className={CELL}>3</div>
          <div className={CELL}>4</div>
        </div>
        <div className="st-grid st-grid--cols-2 st-grid--gap-4 st-grid--align-center w-72">
          <div className={`${CELL} h-16`}>a</div>
          <div className={CELL}>b</div>
        </div>
        <div className="st-grid st-grid--fit-sm st-grid--gap-2 w-[30rem]">
          <div className={CELL}>f1</div>
          <div className={CELL}>f2</div>
          <div className={CELL}>f3</div>
        </div>
      </div>
    </div>
  ),
}
