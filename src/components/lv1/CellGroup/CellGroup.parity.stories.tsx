import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '../Badge'
import { CellGroup, CellGroupItem } from './CellGroup'

/**
 * Parity stories — React `<CellGroup>` and hand-written vanilla HTML carrying
 * the matching `.st-cell-group` class chain must render pixel-identical. Backs
 * the VRT in `CellGroup.parity.vrt.spec.ts`.
 *
 * The React imports pull in `CellGroup.css` and `Badge.css` as side effects, so
 * the rules are loaded for the vanilla half too.
 */
const meta: Meta<typeof CellGroup> = {
  title: 'Components/lv1/CellGroup',
  component: CellGroup,
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj<typeof CellGroup>

const BADGE = 'st-badge st-badge--success st-badge--subtle st-badge--sm'

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
      <div style={{ display: 'grid', gap: '1.5rem', width: 320 }}>
        <p className="text-xs text-foreground-muted">React</p>
        <CellGroup direction="row" as="dl">
          <CellGroupItem
            label="Visitors"
            value="530"
            badge={
              <Badge variant="success" size="sm">
                Up
              </Badge>
            }
          />
          <CellGroupItem label="Likes" value="159" />
        </CellGroup>
        <CellGroup direction="row" variant="unframed" labelPosition="bottom" as="dl">
          <CellGroupItem label="Visitors" value="530" />
          <CellGroupItem label="Likes" value="159" />
        </CellGroup>
        <CellGroup>
          <CellGroupItem
            badge={
              <Badge variant="success" size="sm">
                Up
              </Badge>
            }
          >
            Free content beside a badge
          </CellGroupItem>
          <CellGroupItem label="Total" value="12">
            Content after the pair
          </CellGroupItem>
        </CellGroup>
      </div>
      <div style={{ display: 'grid', gap: '1.5rem', width: 320 }}>
        <p className="text-xs text-foreground-muted">Vanilla HTML</p>
        <dl className="st-cell-group st-cell-group--row st-cell-group--framed st-cell-group--label-top">
          <div className="st-cell-group__item">
            <dt className="st-cell-group__label">Visitors</dt>
            <dd className="st-cell-group__value">530</dd>
            <dd className="st-cell-group__badge">
              <span className={BADGE}>Up</span>
            </dd>
          </div>
          <div className="st-cell-group__item">
            <dt className="st-cell-group__label">Likes</dt>
            <dd className="st-cell-group__value">159</dd>
          </div>
        </dl>
        <dl className="st-cell-group st-cell-group--row st-cell-group--unframed st-cell-group--label-bottom">
          <div className="st-cell-group__item">
            <dt className="st-cell-group__label">Visitors</dt>
            <dd className="st-cell-group__value">530</dd>
          </div>
          <div className="st-cell-group__item">
            <dt className="st-cell-group__label">Likes</dt>
            <dd className="st-cell-group__value">159</dd>
          </div>
        </dl>
        <div className="st-cell-group st-cell-group--column st-cell-group--framed st-cell-group--label-top">
          <div className="st-cell-group__item">
            <div className="st-cell-group__content">Free content beside a badge</div>
            <div className="st-cell-group__badge">
              <span className={BADGE}>Up</span>
            </div>
          </div>
          <div className="st-cell-group__item">
            <div className="st-cell-group__label">Total</div>
            <div className="st-cell-group__value">12</div>
            <div className="st-cell-group__content">Content after the pair</div>
          </div>
        </div>
      </div>
    </div>
  ),
}
