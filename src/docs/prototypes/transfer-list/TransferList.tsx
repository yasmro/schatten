import { createParts, type PartProps } from '@ui-sdk/react/primitive'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useId } from 'react'
import { Button } from '../../../components/lv1/Button'
import { Text } from '../../../components/lv1/Text'
import { listOf, type TransferItem, type TransferListOptions, transferList } from './primitive'
import './TransferList.css'

const parts = createParts(transferList, {
  root: 'div',
  available: 'ul',
  availableOption: 'li',
  assigned: 'ul',
  assignedOption: 'li',
  assign: 'button',
  unassign: 'button',
})

export interface TransferListProps
  extends Pick<TransferListOptions, 'onValueChange'>,
    Omit<PartProps<'div'>, 'defaultValue' | 'children' | 'value' | 'onValueChange'> {
  /** Accessible name of the whole group. */
  label: string
  items: TransferItem[]
  /** Ids of the assigned items. The parent owns it (controlled component). */
  value: string[]
  availableLabel?: string
  assignedLabel?: string
  assignLabel?: string
  unassignLabel?: string
  emptyAvailableText?: string
  emptyAssignedText?: string
}

export function TransferList({
  label,
  items,
  value,
  onValueChange,
  availableLabel = 'Available',
  assignedLabel = 'Assigned',
  assignLabel = 'Assign selected',
  unassignLabel = 'Unassign selected',
  emptyAvailableText = 'Nothing left to assign',
  emptyAssignedText = 'Nothing assigned yet',
  className,
  ...rest
}: TransferListProps) {
  const id = useId()
  // The lists are derived at render time from `items` + the assigned ids.
  // The wrapper is controlled-only: the primitive's state is not readable from
  // the part tree, so an uncontrolled `defaultValue` could not draw the lists.
  const state = { items, value }
  const available = listOf(state, 'available')
  const assigned = listOf(state, 'assigned')

  const column = (
    side: 'available' | 'assigned',
    heading: string,
    list: TransferItem[],
    empty: string,
  ) => {
    const List = side === 'available' ? parts.Available : parts.Assigned
    const Option = side === 'available' ? parts.AvailableOption : parts.AssignedOption
    const headingId = `${id}-${side}`
    return (
      <div className="st-transfer-list__column">
        <Text as="h3" variant="label" size="md" id={headingId}>
          {heading}
        </Text>
        <List aria-labelledby={headingId} className="st-transfer-list__list">
          {list.map((item, index) => (
            <Option
              key={item.id}
              value={item.id}
              index={index}
              aria-disabled={item.disabled ? 'true' : undefined}
              className="st-transfer-list__option"
            >
              {item.label}
            </Option>
          ))}
        </List>
        {list.length === 0 && (
          <Text size="sm" color="muted" className="st-transfer-list__empty">
            {empty}
          </Text>
        )}
      </div>
    )
  }

  return (
    <parts.Root
      aria-label={label}
      items={items}
      value={value}
      onValueChange={onValueChange}
      className={['st-transfer-list', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {column('available', availableLabel, available, emptyAvailableText)}
      <div className="st-transfer-list__actions">
        <parts.Assign
          aria-label={assignLabel}
          render={<Button variant="secondary" size="md" icon={ArrowRight} iconPosition="end" />}
        >
          Assign
        </parts.Assign>
        <parts.Unassign
          aria-label={unassignLabel}
          render={<Button variant="secondary" size="md" icon={ArrowLeft} />}
        >
          Unassign
        </parts.Unassign>
      </div>
      {column('assigned', assignedLabel, assigned, emptyAssignedText)}
    </parts.Root>
  )
}
