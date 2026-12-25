import {
  announce,
  type ChangeDetails,
  createChange,
  createFocusRecovery,
  createRovingFocus,
  createSelection,
  createTypeahead,
  definePrimitive,
  isTypeaheadKey,
  selects,
} from '@ui-sdk/core'

/*
 * PROTOTYPE — not shipped. Exploration of @ui-sdk/core (0.1.0-beta.25) for #<none>.
 * Lives under src/docs/ so the shipped-source scan in
 * src/runtime-dependencies.test.ts (which skips `/docs/`) and tsup (no entry
 * reaches here) never see the `@ui-sdk/*` imports.
 */

type Side = 'available' | 'assigned'

export interface TransferItem {
  id: string
  label: string
  disabled?: boolean
}

export type TransferReason = 'assign' | 'unassign'

export interface TransferListOptions {
  /** Every item that can sit in either list. */
  items?: TransferItem[]
  /** Ids of the assigned items (controlled). */
  value?: string[]
  /** Ids of the assigned items at the start (uncontrolled). */
  defaultValue?: string[]
  onValueChange?: (value: string[], details: ChangeDetails<TransferReason>) => void
}

type TransferListState = {
  items: TransferItem[]
  value: string[]
  selectedAvailable: string[]
  selectedAssigned: string[]
  focusedAvailable: string | null
  focusedAssigned: string | null
}

type OptionProps = { value: string; index: number }
type SelectionReason = 'item-press' | 'list-navigation' | 'select-all'

const SELECTED = { available: 'selectedAvailable', assigned: 'selectedAssigned' } as const
const FOCUSED = { available: 'focusedAvailable', assigned: 'focusedAssigned' } as const
const OPTION = { available: 'availableOption', assigned: 'assignedOption' } as const
const OTHER: Record<Side, Side> = { available: 'assigned', assigned: 'available' }

/** Items on one side, in the order of `items`. */
export function listOf(
  state: Pick<TransferListState, 'items' | 'value'>,
  side: Side,
): TransferItem[] {
  const assigned = new Set(state.value)
  return state.items.filter((item) => assigned.has(item.id) === (side === 'assigned'))
}

const plural = (n: number) => (n === 1 ? 'item' : 'items')

export const transferList = definePrimitive({
  name: 'transfer-list',
  options: {
    items: 'value',
    value: 'list',
    defaultValue: 'list',
    onValueChange: 'callback',
  },
  controlled: ['value'],
  state: (options: TransferListOptions): TransferListState => ({
    items: options.items ?? [],
    value: options.value ?? options.defaultValue ?? [],
    selectedAvailable: [],
    selectedAssigned: [],
    focusedAvailable: null,
    focusedAssigned: null,
  }),
  // `items` is derived into the two lists at render time, so only the options
  // need copying into state.
  sync: (options) => ({
    ...(options.items === undefined ? {} : { items: options.items }),
    ...(options.value === undefined ? {} : { value: options.value }),
  }),
  api: (context) => {
    const { store } = context
    const change = createChange(context)
    const itemById = (id: string) => store.get().items.find((item) => item.id === id)

    const block = (side: Side) => {
      const roving = createRovingFocus<TransferListState, OptionProps>(context, {
        slot: OPTION[side],
        key: FOCUSED[side],
        // Shift + arrow extends a range, so the move key is not swallowed.
      })
      const selection = createSelection<
        TransferListOptions,
        TransferListState,
        (typeof SELECTED)[Side],
        SelectionReason
      >(context, {
        key: SELECTED[side],
        // Selection is internal state, so it skips `change` (no reason fits `onValueChange`).
        set: (selected) => {
          store.set({ [SELECTED[side]]: selected })
          return true
        },
        order: () => listOf(store.get(), side).map((item) => item.id),
        multiple: () => true,
        selectable: (id) => !itemById(id)?.disabled,
      })
      const recovery = createFocusRecovery<OptionProps>({
        // The item that held focus left this list. Prefer the neighbour that
        // took its place; if this list is now empty follow the item to the
        // other list; if that is not rendered yet fall back to the move button.
        fallback: (lost) => {
          const rest = roving.items()
          const near = rest[lost.props.index] ?? rest.at(-1)
          return (
            near?.el ??
            context.element(OPTION[OTHER[side]], lost.key) ??
            context.element(side === 'available' ? 'assign' : 'unassign')
          )
        },
      })
      const typeahead = createTypeahead()
      return { roving, selection, recovery, typeahead }
    }
    const blocks = { available: block('available'), assigned: block('assigned') }

    const move = (to: Side, requested: string[] | undefined, event?: Event) => {
      const from = OTHER[to]
      const state = store.get()
      const pool = new Set(listOf(state, from).map((item) => item.id))
      const ids = (requested ?? state[SELECTED[from]]).filter(
        (id) => pool.has(id) && !itemById(id)?.disabled,
      )
      if (ids.length === 0) return false
      const moved = new Set(ids)
      const value =
        to === 'assigned'
          ? [...state.value, ...state.items.filter((i) => moved.has(i.id)).map((i) => i.id)]
          : state.value.filter((id) => !moved.has(id))
      // `change` asks `onValueChange` first; a parent can cancel (details.cancel()).
      if (!change('value', value, { reason: to === 'assigned' ? 'assign' : 'unassign', event })) {
        return false
      }
      store.set({
        [SELECTED[from]]: state[SELECTED[from]].filter((id) => !moved.has(id)),
      } as Partial<TransferListState>)
      announce(
        to === 'assigned'
          ? `${ids.length} ${plural(ids.length)} assigned`
          : `${ids.length} ${plural(ids.length)} unassigned`,
      )
      // Focus the neighbour that stays in the source list; with none left,
      // follow the first moved item into the target list (roving.focus waits
      // for an item that is not rendered yet).
      const order = listOf(state, from).map((item) => item.id)
      const first = order.indexOf(ids[0])
      const stay =
        order.slice(first + 1).find((id) => !moved.has(id)) ??
        [...order.slice(0, first)].reverse().find((id) => !moved.has(id))
      if (stay) blocks[from].roving.focus(stay)
      else blocks[to].roving.focus(ids[0])
      return true
    }

    return {
      blocks,
      assign: (ids?: string[], event?: Event) => move('assigned', ids, event),
      unassign: (ids?: string[], event?: Event) => move('available', ids, event),
      sendFrom: (side: Side, focusedKey: string, event?: Event) => {
        const selected = store.get()[SELECTED[side]]
        const ids = selected.length > 0 ? selected : [focusedKey]
        return move(OTHER[side], ids, event)
      },
      items: () => store.get().items.map((item) => ({ value: item.id, label: item.label })),
    }
  },
  slots: (slot) => {
    const list = (side: Side) =>
      slot({
        role: 'listbox',
        keys: { none: 'Each option handles its own keys.' },
        attrs: () => ({ 'aria-multiselectable': 'true', 'data-side': side }),
      })

    const option = (side: Side) =>
      slot<OptionProps>({
        role: 'option',
        focus: 'roving',
        props: { value: 'string', index: 'number' },
        selects:
          side === 'available'
            ? selects({ focusedAvailable: ({ key }) => [key, null] })
            : selects({ focusedAssigned: ({ key }) => [key, null] }),
        attrs: (state, part) => {
          const selected = state[SELECTED[side]].includes(part.key)
          return {
            tabindex: part.api.blocks[side].roving.tabIndex(state, part),
            'aria-selected': String(selected),
            'data-selected': selected ? '' : undefined,
          }
        },
        press: ({ api, key }, event) => {
          const mouse = event as MouseEvent | undefined
          const sel = api.blocks[side].selection
          if (mouse?.shiftKey) {
            sel.extend(key, {
              from: null,
              reason: 'item-press',
              event: mouse,
            })
          } else {
            sel.toggle(key, { reason: 'item-press', event: mouse })
          }
        },
        on: {
          keydown: (event, { el, api, key }) => {
            if (!el) return
            const b = api.blocks[side]
            if (isTypeaheadKey(event) && (event.key !== ' ' || b.typeahead.active())) {
              const options = b.roving.items()
              const index = b.typeahead(
                event.key,
                options.map((o) => o.el.textContent ?? ''),
                options.findIndex((o) => o.el === el),
              )
              if (index !== -1) {
                event.preventDefault()
                b.roving.focus(options[index].key)
              }
            } else if (event.key === ' ') {
              event.preventDefault()
              b.selection.toggle(key, { reason: 'item-press', event })
            } else if ((event.metaKey || event.ctrlKey) && event.key === 'a') {
              event.preventDefault()
              b.selection.toggleAll({ reason: 'select-all', event })
            } else if (event.key === 'Enter') {
              // No APG rule: Enter sends the selected items, or the focused one
              // when nothing is selected, to the other list.
              event.preventDefault()
              api.sendFrom(side, key, event)
            } else {
              const moved = b.roving.keydown(event, el)
              if (moved?.shift) {
                b.selection.extend(moved.key, {
                  from: moved.from,
                  reason: 'list-navigation',
                  event,
                })
              }
            }
          },
        },
        bind: (el, part) => {
          const b = part.api.blocks[side]
          const unbindFocus = b.roving.bind(el, part)
          const unbindRecovery = b.recovery.bind(el, part)
          return () => {
            unbindFocus()
            unbindRecovery()
          }
        },
      })

    const mover = (to: Side) =>
      slot({
        role: 'button',
        focus: 'native',
        press: ({ api }, event) =>
          to === 'assigned' ? api.assign(undefined, event) : api.unassign(undefined, event),
        attrs: (state) => {
          const from = OTHER[to]
          return {
            type: 'button',
            'aria-disabled': state[SELECTED[from]].length === 0 ? 'true' : undefined,
          }
        },
      })

    return {
      root: slot({ role: 'group', keys: { none: 'The group itself never handles keys.' } }),
      available: list('available'),
      availableOption: option('available'),
      assigned: list('assigned'),
      assignedOption: option('assigned'),
      assign: mover('assigned'),
      unassign: mover('available'),
    }
  },
  agent: { actions: ['assign', 'unassign'], items: (api) => api.items() },
})
