import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { ENABLED_OPTION_SELECTOR, OPTION_SELECTOR } from './listbox-navigation'

/*
 * What Combobox and MultiSelect share about the options of their hand-built
 * listbox: how they are matched, how their text reaches the field while the
 * panel is closed, and which one is highlighted.
 */

/** `useLayoutEffect` without the server-render warning. */
export const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Case- and width-insensitive, so `ｱｲｳ` finds `アイウ` and `abc` finds `ABC`. */
const normalize = (text: string) => text.normalize('NFKC').toLowerCase()

export const defaultFilter = (text: string, search: string) =>
  normalize(text).includes(normalize(search.trim()))

/** The text of a React node, for matching when `textValue` is not given. */
export const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) => {
      if (typeof child === 'string' || typeof child === 'number') return String(child)
      return isValidElement(child)
        ? textOf((child as ReactElement<{ children?: ReactNode }>).props.children)
        : ''
    })
    .join('')

/**
 * The text of each option, by value. Options only exist in the DOM while the
 * panel is open, so their labels are kept here for the field. Entries outlive
 * the option: a selected option that a server search no longer returns must
 * still display.
 *
 * `component` names the parts in the duplicate-value warning.
 */
export function useOptionLabels(component: string, selected: readonly string[]) {
  const labels = useRef(new Map<string, string>())
  // Which item owns each value, per pass (the hidden label pass and the open
  // panel can both be mounted while the panel fades out). Unlike the labels,
  // an owner is released when its item unmounts.
  const owners = useRef(new Map<string, string>())
  const [labelVersion, setLabelVersion] = useState(0)
  const selectedRef = useRef(selected)
  selectedRef.current = selected

  const registerLabel = useCallback(
    (itemValue: string, label: string, owner: string, inPanel: boolean) => {
      const key = `${inPanel ? 'panel' : 'hidden'}:${itemValue}`
      const current = owners.current.get(key)
      if (current !== undefined && current !== owner) {
        // The first item with a value keeps it.
        if (process.env.NODE_ENV !== 'production') {
          console.warn(
            `[${component}] More than one ${component}Item has value "${itemValue}". ` +
              'The first one is used for the label; give each item a unique value.',
          )
        }
        return () => {}
      }
      owners.current.set(key, owner)
      if (labels.current.get(itemValue) !== label) {
        labels.current.set(itemValue, label)
        if (selectedRef.current.includes(itemValue)) setLabelVersion((version) => version + 1)
      }
      return () => {
        if (owners.current.get(key) === owner) owners.current.delete(key)
      }
    },
    [component],
  )
  // A new function per label version, so the context changes and the field
  // re-renders when a selected label arrives.
  // biome-ignore lint/correctness/useExhaustiveDependencies: labelVersion is the change signal for the ref-held Map
  const labelOf = useCallback((itemValue: string) => labels.current.get(itemValue), [labelVersion])

  return { labelOf, registerLabel }
}

/**
 * Keeps the highlight on an option that exists and can be chosen. A changed
 * search text moves it to the first match; otherwise a highlight that is gone
 * moves to the selected option, then to the first one. Runs after every render:
 * the options can change without any prop here, when a server search resolves.
 */
export function useActiveOption({
  listRef,
  search,
  activeId,
  setActiveId,
  setIsEmpty,
  keepOnSearchChange,
}: {
  listRef: RefObject<HTMLElement | null>
  search: string
  activeId: string | null
  setActiveId: (id: string | null) => void
  setIsEmpty: (isEmpty: boolean) => void
  /** Set to `true` to keep the highlight across the next change of `search`. */
  keepOnSearchChange?: RefObject<boolean>
}) {
  const previousSearch = useRef(search)

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    setIsEmpty(!list.querySelector(OPTION_SELECTOR))

    const first = list.querySelector<HTMLElement>(ENABLED_OPTION_SELECTOR)
    if (search !== previousSearch.current) {
      previousSearch.current = search
      if (keepOnSearchChange?.current) {
        keepOnSearchChange.current = false
        list.querySelector(`[id="${activeId}"]`)?.scrollIntoView({ block: 'nearest' })
      } else {
        setActiveId(first?.id ?? null)
        first?.scrollIntoView({ block: 'nearest' })
      }
    } else if (!activeId || !list.querySelector(`[id="${activeId}"]:not([aria-disabled="true"])`)) {
      const next =
        list.querySelector<HTMLElement>(`${ENABLED_OPTION_SELECTOR}[aria-selected="true"]`) ?? first
      setActiveId(next?.id ?? null)
      next?.scrollIntoView({ block: 'nearest' })
    }
  })
}
