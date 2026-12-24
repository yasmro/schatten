import { createContext, forwardRef, type HTMLAttributes, type ReactNode, useContext } from 'react'
import { cn } from '../../../lib/utils'
import { type CellGroupVariants, cellGroupVariants } from '../../../variants/cell-group'
import './CellGroup.css'

type CellGroupElement = 'div' | 'ul' | 'ol' | 'dl'

/** The element of the surrounding `CellGroup`. It decides the elements of its items. */
const CellGroupContext = createContext<CellGroupElement>('div')

/** Whether React would draw something for this node (`0` and `''` count). */
const isRendered = (node: ReactNode) =>
  node !== undefined && node !== null && typeof node !== 'boolean'

export interface CellGroupProps extends HTMLAttributes<HTMLElement> {
  /**
   * Which way the items are laid out.
   * - `column` — stacked, divided by horizontal lines
   * - `row` — side by side, divided by vertical lines; wraps when narrow
   * @default 'column'
   */
  direction?: CellGroupVariants['direction']
  /**
   * The outer frame.
   * - `framed` — a border around the group
   * - `unframed` — dividers only (inside a Card or another framed surface). The
   *   content of the outer cells meets the group's edges, so it lines up with a
   *   heading above
   * @default 'framed'
   */
  variant?: CellGroupVariants['variant']
  /**
   * Where each item shows its `label`, relative to its `value`. Visual only:
   * the label always comes first in the DOM and is read first.
   * @default 'top'
   */
  labelPosition?: CellGroupVariants['labelPosition']
  /**
   * The element to render. It also decides the elements of the items: `ul` /
   * `ol` make each item an `<li>`, and `dl` makes `label` a `<dt>` and `value`
   * a `<dd>`.
   * @default 'div'
   */
  as?: CellGroupElement
}

/**
 * Cells of equal weight inside one thin frame, divided by hairlines. It adds no
 * role, keyboard or focus behaviour of its own: the meaning comes from the
 * element chosen with `as`.
 *
 * ```tsx
 * <CellGroup direction="row" as="dl" labelPosition="bottom">
 *   <CellGroupItem label="Followers" value="530" />
 *   <CellGroupItem label="Following" value="159" />
 * </CellGroup>
 * ```
 *
 * **Lists.** For `as="ul"` / `as="ol"`, pass `role="list"` yourself: the
 * preflight sets `list-style: none`, and Safari (VoiceOver) then drops the list
 * semantics. Items need no `as`; they follow the group.
 *
 * **Pairs.** Use `as="dl"` for label / value pairs. With `div` / `ul` the two
 * are linked only by reading order. In a `dl`, an item without `label` and
 * `value` must contain its own `<dt>` and `<dd>`.
 *
 * **Overflow.** The group clips what reaches past its edge. Render a popup
 * opened from an item through a portal, as the Schatten popovers do. A focus
 * ring of a control inside a cell stays whole.
 *
 * **Cell layout.** The line above a cell is placed from the top of its content.
 * Changing a cell's own padding, or centring its content vertically, moves the
 * line off the cell boundary; arrange the content in a wrapper element inside
 * the cell instead.
 */
export const CellGroup = forwardRef<HTMLElement, CellGroupProps>(
  ({ className, direction, variant, labelPosition, as = 'div', ...props }, ref) => {
    const Comp = as
    return (
      <CellGroupContext.Provider value={as}>
        <Comp
          ref={ref as React.Ref<never>}
          className={cn(cellGroupVariants({ direction, variant, labelPosition }), className)}
          {...props}
        />
      </CellGroupContext.Provider>
    )
  },
)
CellGroup.displayName = 'CellGroup'

/**
 * Props for {@link CellGroupItem}. `label` and `value` are given together or
 * not at all.
 */
export type CellGroupItemProps = HTMLAttributes<HTMLElement> & {
  /**
   * A small status mark shown at the top right of the item, e.g. a `Badge`.
   * Read after `label` and `value`. When it does not fit next to the label,
   * it moves to its own line.
   */
  badge?: ReactNode
} & (
    | {
        /** What the value is, e.g. `"Followers"`. */
        label: ReactNode
        /** The emphasised value, e.g. `"530"`. `0` is shown. */
        value: ReactNode
      }
    | { label?: never; value?: never }
  )

/**
 * One cell of a {@link CellGroup}. Takes free content as `children`, and / or a
 * `label` and `value` pair, which `children` then follow.
 *
 * ```tsx
 * <CellGroupItem label="Applications" value="12" badge={<Badge size="sm">Up</Badge>} />
 * ```
 */
export const CellGroupItem = forwardRef<HTMLElement, CellGroupItemProps>(
  ({ className, label, value, badge, children, ...props }, ref) => {
    const parent = useContext(CellGroupContext)
    const Comp = parent === 'ul' || parent === 'ol' ? 'li' : 'div'
    const isDl = parent === 'dl'
    const Label = isDl ? 'dt' : 'div'
    const Value = isDl ? 'dd' : 'div'
    const Badge = isDl ? 'dd' : 'div'

    const hasPair = isRendered(label) || isRendered(value)
    const hasBadge = isRendered(badge) && badge !== ''
    // Free content is wrapped when something else shares the cell. A `dl` cell
    // without a pair holds the consumer's own `<dt>` / `<dd>`, which must stay
    // direct children.
    const isWrapped = isRendered(children) && (hasPair || (hasBadge && !isDl))
    const content = isWrapped ? (
      <Value className="st-cell-group__content">{children}</Value>
    ) : (
      children
    )
    const badgeElement = hasBadge ? <Badge className="st-cell-group__badge">{badge}</Badge> : null

    return (
      <Comp
        ref={ref as React.Ref<never>}
        className={cn('st-cell-group__item', className)}
        {...props}
      >
        {hasPair ? (
          <>
            <Label className="st-cell-group__label">{label}</Label>
            <Value className="st-cell-group__value">{value}</Value>
            {badgeElement}
            {content}
          </>
        ) : (
          <>
            {content}
            {badgeElement}
          </>
        )}
      </Comp>
    )
  },
)
CellGroupItem.displayName = 'CellGroupItem'
