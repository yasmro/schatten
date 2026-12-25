import * as PopoverPrimitive from '@radix-ui/react-popover'
import { Check, ChevronDown, CircleX } from 'lucide-react'
import {
  type ComponentPropsWithoutRef,
  createContext,
  forwardRef,
  isValidElement,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type RefObject,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useFieldContext } from '../../../contexts/field'
import { isComposing, useListboxNavigation } from '../../../lib/listbox-navigation'
import {
  defaultFilter,
  textOf,
  useActiveOption,
  useIsomorphicLayoutEffect,
  useOptionLabels,
} from '../../../lib/listbox-options'
import { mergeIds } from '../../../lib/merge-ids'
import { mergeRefs } from '../../../lib/merge-refs'
import { useControllable } from '../../../lib/use-controllable'
import { cn } from '../../../lib/utils'
import {
  type MultiSelectTriggerVariants,
  multiSelectTriggerVariants,
} from '../../../variants/multi-select'
import { Tag } from '../Tag'
import './MultiSelect.css'

// Every public Props type below is native-element props plus curated
// redeclarations — Radix types never appear in the public signature
// (api-stability.md §Radix type boundary).

/** Wording read out by assistive technology. Every entry has an English default. */
export interface MultiSelectLabels {
  /** Accessible name of a tag's remove button. @default (text) => `Remove ${text}` */
  remove: (text: string) => string
  /** Accessible name of the button that removes every value. @default 'Clear' */
  clear: string
  /** Read out after a value is selected. @default (text) => `${text} selected` */
  selected: (text: string) => string
  /** Read out after values are removed. @default (text) => `${text} removed` */
  removed: (text: string) => string
  /** Read out when `max` is reached. @default (max) => `Maximum of ${max} selected` */
  maxReached: (max: number) => string
}

const DEFAULT_LABELS: MultiSelectLabels = {
  remove: (text) => `Remove ${text}`,
  clear: 'Clear',
  selected: (text) => `${text} selected`,
  removed: (text) => `${text} removed`,
  maxReached: (max) => `Maximum of ${max} selected`,
}

const EMPTY: string[] = []

/** How the panel, the listbox and the tag list are named. */
interface PanelName {
  'aria-labelledby'?: string
  'aria-label'?: string
}

/** The naming props the consumer put on the trigger. */
interface TriggerNaming {
  labelledBy?: string
  label?: string
}

interface MultiSelectContextValue {
  value: string[]
  setValue: (value: string[]) => void
  max?: number
  open: boolean
  setOpen: (open: boolean) => void
  disabled: boolean
  required: boolean
  search: string
  setSearch: (search: string) => void
  /** Empties the search text after a choice, keeping the highlight on it. */
  resetSearchAfterChoice: (id: string) => void
  keepActiveRef: RefObject<boolean>
  filter: ((text: string, search: string) => boolean) | false
  labelOf: (value: string) => string | undefined
  registerLabel: (value: string, label: string, owner: string, inPanel: boolean) => () => void
  anchorRef: RefObject<HTMLDivElement | null>
  inputRef: RefObject<HTMLInputElement | null>
  listRef: RefObject<HTMLDivElement | null>
  listId: string
  panelName: PanelName
  setTriggerNaming: (naming: TriggerNaming) => void
  activeId: string | null
  setActiveId: (id: string | null) => void
  isEmpty: boolean
  setIsEmpty: (isEmpty: boolean) => void
  message: string
  announce: (sentence: string) => void
  /** The wording for `max`, taken from the trigger's `labels`. */
  maxMessageRef: RefObject<MultiSelectLabels>
}

const MultiSelectContext = createContext<MultiSelectContextValue | null>(null)

/** True inside the open panel, false in the hidden pass that collects labels. */
const InPanelContext = createContext(false)

const GroupLabelContext = createContext<string | undefined>(undefined)

function useMultiSelectContext(part: string) {
  const context = useContext(MultiSelectContext)
  if (!context) throw new Error(`${part} must be rendered inside <MultiSelect>.`)
  return context
}

/**
 * The text of the `MultiSelectItem`s written in the tree, by value. Items report
 * their labels from an effect, which does not run on the server, and the trigger
 * renders before them. This gives the tags their text until then.
 *
 * Only elements passed as `children` are seen, not the ones another component
 * renders. `Children.forEach` is not used: it throws on a child that is not a
 * React node, which a component may take as its `children`.
 */
function collectItemTexts(node: unknown, texts = new Map<string, string>()) {
  if (Array.isArray(node)) {
    for (const child of node) collectItemTexts(child, texts)
  } else if (isValidElement<{ children?: unknown }>(node)) {
    if (node.type === MultiSelectItem) {
      const { value, textValue, children } = node.props as MultiSelectItemProps
      // The first item with a value keeps it, as in `useOptionLabels`.
      if (!texts.has(value)) texts.set(value, textValue ?? textOf(children))
    } else {
      collectItemTexts(node.props.children, texts)
    }
  }
  return texts
}

/* ----- Root ----- */

export interface MultiSelectProps {
  /**
   * The selected values (controlled).
   */
  value?: string[]
  /**
   * The initially selected values (uncontrolled). A form reset returns to them.
   */
  defaultValue?: string[]
  /**
   * Fired when a value is selected or removed.
   */
  onValueChange?: (value: string[]) => void
  /**
   * Controlled open state of the panel.
   */
  open?: boolean
  /**
   * Initial open state (uncontrolled).
   */
  defaultOpen?: boolean
  /**
   * Fired when the open state changes.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Fired when the search text changes, and with `''` when an option is chosen
   * or the panel
   * has closed and the text is cleared. Pair with `filter={false}` to fetch
   * the options yourself.
   */
  onSearchChange?: (search: string) => void
  /**
   * How options are matched against the typed text. Receives the option's text
   * and the typed text, and returns whether the option stays.
   *
   * - default — a substring match after `NFKC` normalization and lower-casing,
   *   so case and full-width / half-width differences are ignored.
   * - a function — replaces the match.
   * - `false` — no filtering; the options are already narrowed, for example by
   *   a server through `onSearchChange`.
   */
  filter?: ((text: string, search: string) => boolean) | false
  /**
   * Maximum number of selected values. At the limit the other options become
   * unavailable; the selected ones can still be removed.
   */
  max?: number
  /**
   * Disables the field.
   */
  disabled?: boolean
  /**
   * Blocks native form submission while nothing is selected. Inside
   * `<Field required>`, the field's `required` adds `aria-required` only
   * (announce-only) — see field-context-guideline.
   */
  required?: boolean
  /**
   * Name submitted with the form data. Each value is sent as its own entry
   * with this name (`FormData.getAll(name)`), as `<select multiple>` does.
   */
  name?: string
  children?: ReactNode
}

/**
 * Multiple-select dropdown: the selected values are shown as `Tag`s inside the
 * field, and the panel stays open while options are picked. The value is a
 * `string[]`.
 *
 * Choosing between the components:
 * - `Combobox` / `Select` — one value.
 * - `MultiSelect` — several values from a given list.
 * - `TagsInput` — several words typed freely.
 *
 * Focus stays in the field's input, which is a `role="combobox"`; the
 * highlighted option is exposed through `aria-activedescendant`.
 *
 * Keyboard: ArrowDown / ArrowUp open the panel and move the highlight, Enter
 * selects or removes the highlighted option, Esc closes, Tab closes and moves
 * on, and Backspace in an empty input removes the last value. The tags' remove
 * buttons are not in the Tab order (unlike `TagsInput`): a keyboard user
 * removes a value by choosing it again in the list, or with Backspace. Without
 * `searchable`, Enter and Space also open the panel.
 *
 * Inside a `<Field>`, the Field's `disabled` / `isError` / description are
 * added to the control's own (component-architecture.md §5).
 *
 * Server rendering: the tags take their text from the `MultiSelectItem`s written
 * inside `MultiSelect`. Two kinds of item show their `value` until hydration,
 * `textValue` included: one that your own component creates, and one written in
 * a React Server Component (its element type is not `MultiSelectItem` here).
 * To get their text on the server, write `MultiSelect` and its items together in
 * one Client Component.
 */
const MultiSelect = ({
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onSearchChange,
  filter = defaultFilter,
  max,
  disabled: disabledProp,
  required = false,
  name,
  children,
}: MultiSelectProps) => {
  const field = useFieldContext()
  // The Field adds its `disabled` to the control's own (#615).
  const disabled = field?.disabled || disabledProp || false

  const initialRef = useRef(defaultValue ?? EMPTY)
  const [value, setValue] = useControllable(valueProp, initialRef.current, onValueChange)
  const [openState, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const open = openState && !disabled
  const [search, setSearchState] = useState('')
  const [triggerNaming, setTriggerNaming] = useState<TriggerNaming>({})
  const [activeId, setActiveId] = useState<string | null>(null)
  const [isEmpty, setIsEmpty] = useState(false)
  const [message, setMessage] = useState('')

  const anchorRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const maxMessageRef = useRef(DEFAULT_LABELS)
  const listId = useId()

  const { labelOf: registeredLabelOf, registerLabel } = useOptionLabels('MultiSelect', value)
  const itemTexts = useMemo(() => collectItemTexts(children), [children])
  // A registered label wins: it follows the item as rendered, and outlives it.
  const labelOf = (item: string) => registeredLabelOf(item) || itemTexts.get(item)

  const onSearchChangeRef = useRef(onSearchChange)
  onSearchChangeRef.current = onSearchChange
  const searchRef = useRef(search)
  const setSearch = useCallback((next: string) => {
    if (next === searchRef.current) return
    searchRef.current = next
    setSearchState(next)
    onSearchChangeRef.current?.(next)
  }, [])

  const keepActiveRef = useRef(false)
  const resetSearchAfterChoice = useCallback(
    (id: string) => {
      if (searchRef.current === '') return
      // Widening the list would otherwise move the highlight to the first option.
      keepActiveRef.current = true
      setActiveId(id)
      setSearch('')
    },
    [setSearch],
  )

  // The same sentence twice in a row ("Apple selected", remove, select again)
  // is not read out again, so the region is emptied first and filled later.
  const announceTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(announceTimer.current), [])
  const announce = useCallback((sentence: string) => {
    clearTimeout(announceTimer.current)
    setMessage('')
    announceTimer.current = setTimeout(() => setMessage(sentence), 50)
  }, [])

  // Hidden inputs and the search text do not follow a form reset on their own.
  useEffect(() => {
    const form = inputRef.current?.form
    if (!form) return
    const handleReset = () => {
      setValue(initialRef.current)
      setSearch('')
    }
    form.addEventListener('reset', handleReset)
    return () => form.removeEventListener('reset', handleReset)
  }, [setSearch, setValue])

  // The panel and the listbox are named like the input, but never through the
  // input itself: a `combobox` referenced by `aria-labelledby` lends its
  // *value*, not its name (accname 1.2, embedded control).
  const panelLabelledBy =
    triggerNaming.labelledBy ?? (triggerNaming.label ? undefined : field?.labelId)
  const panelLabel = triggerNaming.labelledBy ? undefined : triggerNaming.label
  const panelName = useMemo<PanelName>(
    () => ({ 'aria-labelledby': panelLabelledBy, 'aria-label': panelLabel }),
    [panelLabelledBy, panelLabel],
  )

  const context: MultiSelectContextValue = {
    value,
    setValue,
    max,
    open,
    setOpen,
    disabled,
    required,
    search,
    setSearch,
    resetSearchAfterChoice,
    keepActiveRef,
    filter,
    labelOf,
    registerLabel,
    anchorRef,
    inputRef,
    listRef,
    listId,
    panelName,
    setTriggerNaming,
    activeId,
    setActiveId,
    isEmpty,
    setIsEmpty,
    message,
    announce,
    maxMessageRef,
  }

  return (
    <MultiSelectContext.Provider value={context}>
      <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
        {children}
      </PopoverPrimitive.Root>
      {name &&
        value.map((item) => (
          <input key={item} type="hidden" name={name} value={item} disabled={disabled} />
        ))}
      {/* An empty input that blocks submission while nothing is selected. */}
      {required && value.length === 0 && !disabled && (
        <input
          type="text"
          required
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
          className="st-multi-select__native-input"
          // A form that fails validation focuses the first invalid control.
          // This one is hidden, so send focus to the visible input.
          onFocus={() => inputRef.current?.focus()}
        />
      )}
    </MultiSelectContext.Provider>
  )
}
MultiSelect.displayName = 'MultiSelect'

/* ----- Trigger ----- */

/**
 * Props for the field that holds the tags and the input.
 *
 * `ref`, `className` and `...rest` (`data-testid`, event handlers) go to the
 * field's `<div>`. The naming and state attributes (`id`, `aria-label`,
 * `aria-labelledby`, `aria-describedby`, `aria-invalid`) go to the
 * `role="combobox"` input inside it.
 *
 * Accessible name: always render it inside a `<Field label="…">` or pass an
 * explicit `aria-label`.
 */
export interface MultiSelectTriggerProps
  extends Omit<ComponentPropsWithoutRef<'div'>, 'children'>,
    MultiSelectTriggerVariants {
  /**
   * Size of the field.
   * @default 'md'
   */
  size?: MultiSelectTriggerVariants['size']
  /**
   * Displays the field in an error state. Inside a `<Field>`, either the
   * field's error or this prop turns it on.
   * @default false
   */
  isError?: boolean
  /** Shown while nothing is selected. */
  placeholder?: string
  /**
   * Type in the field to narrow the options.
   * @default false
   */
  searchable?: boolean
  /**
   * Show a button that removes every value.
   * @default false
   */
  clearable?: boolean
  /** Overrides for the English wording read out by assistive technology. */
  labels?: Partial<MultiSelectLabels>
}

const MultiSelectTrigger = forwardRef<HTMLDivElement, MultiSelectTriggerProps>(
  (
    {
      className,
      size,
      isError: isErrorProp = false,
      placeholder,
      searchable = false,
      clearable = false,
      labels: labelsProp,
      id: idProp,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedByProp,
      'aria-invalid': ariaInvalid,
      onClick,
      onMouseDown,
      ...props
    },
    ref,
  ) => {
    const context = useMultiSelectContext('MultiSelectTrigger')
    const {
      value,
      setValue,
      open,
      setOpen,
      disabled,
      required,
      search,
      setSearch,
      labelOf,
      anchorRef,
      inputRef,
      listRef,
      listId,
      setTriggerNaming,
      activeId,
      setActiveId,
      message,
      announce,
      maxMessageRef,
    } = context
    const field = useFieldContext()
    const autoId = useId()

    // The Field id wins, so its `<label htmlFor>` names the input. The other
    // Field values are added to the control's own (#615).
    const id = field?.id ?? idProp ?? autoId
    const isError = field?.isError || isErrorProp
    const ariaDescribedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
    // An entry given as `undefined` falls back to the default.
    const labels: MultiSelectLabels = {
      remove: labelsProp?.remove ?? DEFAULT_LABELS.remove,
      clear: labelsProp?.clear ?? DEFAULT_LABELS.clear,
      selected: labelsProp?.selected ?? DEFAULT_LABELS.selected,
      removed: labelsProp?.removed ?? DEFAULT_LABELS.removed,
      maxReached: labelsProp?.maxReached ?? DEFAULT_LABELS.maxReached,
    }
    maxMessageRef.current = labels

    useIsomorphicLayoutEffect(
      () => setTriggerNaming({ labelledBy: ariaLabelledBy, label: ariaLabel }),
      [ariaLabelledBy, ariaLabel, setTriggerNaming],
    )

    const textFor = (item: string) => labelOf(item) || item
    const sizeValue = size ?? 'md'

    // The pressed button leaves the DOM with its value, so focus would fall to
    // <body>.
    const remove = (items: string[]) => {
      setValue(value.filter((item) => !items.includes(item)))
      announce(labels.removed(items.map(textFor).join(', ')))
      inputRef.current?.focus()
    }

    // Tab is handled before this runs: the listbox helper would cancel it, and
    // here focus is not inside the portaled panel, so it moves on normally.
    const navigate = useListboxNavigation({
      listRef,
      activeId,
      setActiveId,
      onClose: () => setOpen(false),
    })

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.defaultPrevented || isComposing(event)) return
      const isSpace = !searchable && event.key === ' '
      if (event.key === 'Backspace') {
        const last = value[value.length - 1]
        // A held key would otherwise remove every value.
        if (search === '' && !event.repeat && last !== undefined) {
          event.preventDefault()
          remove([last])
        }
      } else if (!open) {
        const opens = event.key === 'ArrowDown' || event.key === 'ArrowUp'
        // With `searchable`, Enter stays with the form, as in any text input.
        if (opens || isSpace || (!searchable && event.key === 'Enter')) {
          event.preventDefault()
          setOpen(true)
        }
      } else if (event.key === 'Tab') {
        setOpen(false)
      } else if (isSpace) {
        event.preventDefault()
        listRef.current
          ?.querySelector<HTMLElement>(`[id="${activeId}"]:not([aria-disabled="true"])`)
          ?.click()
      } else {
        navigate(event)
      }
    }

    // A press anywhere in the field keeps (or puts) the focus in the input.
    const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
      onMouseDown?.(event)
      if (event.defaultPrevented || disabled || event.target === inputRef.current) return
      event.preventDefault()
      inputRef.current?.focus()
    }

    const handleClick = (event: MouseEvent<HTMLDivElement>) => {
      onClick?.(event)
      const target = event.target as Element
      if (event.defaultPrevented || disabled || target.closest('button')) return
      // Without a search field, a second click closes, as a select does. With
      // one, a click also places the caret, so only the chevron closes.
      const toggles = !searchable || target.closest('.st-multi-select__icon') !== null
      setOpen(toggles ? !open : true)
    }

    return (
      <PopoverPrimitive.Anchor asChild>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: the input inside handles the keyboard */}
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: the input inside handles the keyboard */}
        <div
          ref={mergeRefs(ref, anchorRef)}
          className={cn(multiSelectTriggerVariants({ size }), className)}
          data-state={open ? 'open' : 'closed'}
          onClick={handleClick}
          onMouseDown={handleMouseDown}
          {...props}
        >
          <div className="st-multi-select__control">
            {value.length > 0 && (
              <ul
                // biome-ignore lint/a11y/noRedundantRoles: display: contents plus list-style: none make Safari drop the list role
                role="list"
                className="st-multi-select__tags"
                {...context.panelName}
              >
                {value.map((item) => (
                  <li key={item} className="st-multi-select__tag-item">
                    <Tag
                      size={sizeValue}
                      disabled={disabled}
                      removeLabel={labels.remove(textFor(item))}
                      removeButtonProps={{ tabIndex: -1 }}
                      onRemove={() => remove([item])}
                    >
                      {textFor(item)}
                    </Tag>
                  </li>
                ))}
              </ul>
            )}
            <input
              ref={inputRef}
              type="text"
              id={id}
              role="combobox"
              className="st-multi-select__input"
              value={search}
              readOnly={!searchable}
              disabled={disabled}
              placeholder={value.length === 0 ? placeholder : undefined}
              autoComplete="off"
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledBy}
              aria-expanded={open}
              aria-controls={open ? listId : undefined}
              aria-activedescendant={(open && activeId) || undefined}
              aria-autocomplete={searchable ? 'list' : undefined}
              aria-invalid={isError ? true : ariaInvalid}
              aria-required={field?.required || required || undefined}
              aria-describedby={ariaDescribedBy}
              onChange={(event) => {
                setSearch(event.target.value)
                setOpen(true)
              }}
              onKeyDown={handleKeyDown}
            />
          </div>
          {clearable && value.length > 0 && !disabled && (
            <button
              type="button"
              className="st-multi-select__clear"
              aria-label={labels.clear}
              onClick={() => remove(value)}
            >
              <CircleX aria-hidden="true" />
            </button>
          )}
          <ChevronDown className="st-multi-select__icon" aria-hidden="true" />
          <div role="status" className="st-multi-select__status">
            {message}
          </div>
        </div>
      </PopoverPrimitive.Anchor>
    )
  },
)
MultiSelectTrigger.displayName = 'MultiSelectTrigger'

/* ----- Content ----- */

export interface MultiSelectContentProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * Element the panel is portaled into. Defaults to `document.body`, which
   * also works inside a `Dialog`.
   */
  container?: Element | DocumentFragment | null
}

/** Clears the search text once the panel has finished closing. */
function SearchReset() {
  const { setSearch } = useMultiSelectContext('MultiSelectContent')
  useEffect(() => () => setSearch(''), [setSearch])
  return null
}

const MultiSelectContent = forwardRef<HTMLDivElement, MultiSelectContentProps>(
  ({ className, children, container, onMouseDown, ...props }, ref) => {
    const { open, panelName, anchorRef } = useMultiSelectContext('MultiSelectContent')
    return (
      <>
        {/* Rendered while closed so the items can report their labels to the
            tags. Nothing inside draws: the parts check InPanelContext. They
            report from an effect, so on the server nothing is reported and
            the tags use `collectItemTexts`. */}
        {!open && <div hidden>{children}</div>}
        <PopoverPrimitive.Portal container={container}>
          <PopoverPrimitive.Content
            ref={ref}
            align="start"
            sideOffset={4}
            className={cn('st-multi-select__content', className)}
            // Focus stays in the field's input, on open and on close.
            onOpenAutoFocus={(event) => event.preventDefault()}
            onCloseAutoFocus={(event) => event.preventDefault()}
            // The field is where the panel is operated from, not "outside".
            onInteractOutside={(event) => {
              if (anchorRef.current?.contains(event.target as Node)) event.preventDefault()
            }}
            // Esc during an IME conversion cancels the conversion only.
            onEscapeKeyDown={(event) => {
              // keyCode 229 covers Safari, as in `isComposing` of listbox-navigation.
              if (event.isComposing || event.keyCode === 229) event.preventDefault()
            }}
            onMouseDown={(event) => {
              onMouseDown?.(event)
              event.preventDefault()
            }}
            {...panelName}
            {...props}
          >
            <SearchReset />
            <InPanelContext.Provider value={true}>{children}</InPanelContext.Provider>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </>
    )
  },
)
MultiSelectContent.displayName = 'MultiSelectContent'

/* ----- List ----- */

export interface MultiSelectListProps extends ComponentPropsWithoutRef<'div'> {}

const MultiSelectListbox = forwardRef<HTMLDivElement, MultiSelectListProps>(
  ({ className, children, ...props }, ref) => {
    const { listRef, listId, panelName, search, activeId, setActiveId, setIsEmpty, keepActiveRef } =
      useMultiSelectContext('MultiSelectList')
    useActiveOption({
      listRef,
      search,
      activeId,
      setActiveId,
      setIsEmpty,
      keepOnSearchChange: keepActiveRef,
    })

    return (
      <div
        ref={mergeRefs(ref, listRef)}
        id={listId}
        role="listbox"
        aria-multiselectable="true"
        className={cn('st-multi-select__list', className)}
        {...panelName}
        {...props}
      >
        {children}
      </div>
    )
  },
)
MultiSelectListbox.displayName = 'MultiSelectListbox'

/** The scrolling `role="listbox"` that holds the items. */
const MultiSelectList = forwardRef<HTMLDivElement, MultiSelectListProps>(
  ({ children, ...props }, ref) => {
    // The hidden label pass mounts no listbox: it has nothing to highlight, and
    // it renders on the server too, where useLayoutEffect can warn.
    if (!useContext(InPanelContext)) return <>{children}</>
    return (
      <MultiSelectListbox ref={ref} {...props}>
        {children}
      </MultiSelectListbox>
    )
  },
)
MultiSelectList.displayName = 'MultiSelectList'

/* ----- Empty ----- */

export interface MultiSelectEmptyProps extends ComponentPropsWithoutRef<'div'> {}

/**
 * Shown when no option matches. It stays mounted as an empty `role="status"`
 * region so assistive tech announces the text when it appears.
 */
const MultiSelectEmpty = forwardRef<HTMLDivElement, MultiSelectEmptyProps>(
  ({ className, children, ...props }, ref) => {
    const { isEmpty } = useMultiSelectContext('MultiSelectEmpty')
    if (!useContext(InPanelContext)) return null
    return (
      <div ref={ref} role="status" className={cn('st-multi-select__empty', className)} {...props}>
        {isEmpty ? children : null}
      </div>
    )
  },
)
MultiSelectEmpty.displayName = 'MultiSelectEmpty'

/* ----- Group ----- */

export interface MultiSelectGroupProps extends ComponentPropsWithoutRef<'div'> {}

/** Groups items under a `MultiSelectLabel`. Hidden while no item in it matches. */
const MultiSelectGroup = forwardRef<HTMLDivElement, MultiSelectGroupProps>(
  ({ className, children, ...props }, ref) => {
    const labelId = useId()
    if (!useContext(InPanelContext)) return <>{children}</>
    return (
      <GroupLabelContext.Provider value={labelId}>
        {/* biome-ignore lint/a11y/useSemanticElements: <fieldset> is not allowed inside role="listbox" */}
        <div
          ref={ref}
          role="group"
          className={cn('st-multi-select__group', className)}
          aria-labelledby={labelId}
          {...props}
        >
          {children}
        </div>
      </GroupLabelContext.Provider>
    )
  },
)
MultiSelectGroup.displayName = 'MultiSelectGroup'

/* ----- Label ----- */

export interface MultiSelectLabelProps extends ComponentPropsWithoutRef<'div'> {}

/** Names the enclosing `MultiSelectGroup`. */
const MultiSelectLabel = forwardRef<HTMLDivElement, MultiSelectLabelProps>(
  ({ className, ...props }, ref) => {
    const labelId = useContext(GroupLabelContext)
    if (!useContext(InPanelContext)) return null
    return (
      <div ref={ref} id={labelId} className={cn('st-multi-select__label', className)} {...props} />
    )
  },
)
MultiSelectLabel.displayName = 'MultiSelectLabel'

/* ----- Item ----- */

export interface MultiSelectItemProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * The value added to (or removed from) the selection when this item is
   * chosen. Required.
   */
  value: string
  /**
   * Disables the item.
   */
  disabled?: boolean
  /**
   * Text used for matching and for the tag. Defaults to the item's text
   * content — pass it when the children render no text, such as an icon only.
   * In server rendering it reaches the tag only for the items described under
   * "Server rendering" on `MultiSelect`.
   */
  textValue?: string
}

const MultiSelectItem = forwardRef<HTMLDivElement, MultiSelectItemProps>(
  (
    {
      className,
      children,
      value: itemValue,
      disabled: disabledProp = false,
      textValue,
      id: idProp,
      onClick,
      onPointerMove,
      ...props
    },
    ref,
  ) => {
    const {
      value,
      setValue,
      max,
      search,
      filter,
      resetSearchAfterChoice,
      registerLabel,
      activeId,
      setActiveId,
      announce,
      maxMessageRef,
    } = useMultiSelectContext('MultiSelectItem')
    const inPanel = useContext(InPanelContext)
    const autoId = useId()
    const id = idProp ?? autoId
    const text = textValue ?? textOf(children)

    // A layout effect, so a selected label reaches its tag before the first
    // paint on the client.
    useIsomorphicLayoutEffect(
      () => registerLabel(itemValue, text, autoId, inPanel),
      [registerLabel, text, itemValue, autoId, inPanel],
    )

    if (!inPanel) return null
    if (filter && search.trim() && !filter(text, search)) return null

    const selected = value.includes(itemValue)
    const full = !selected && max !== undefined && value.length >= max
    const disabled = disabledProp || full

    const handleClick = (event: MouseEvent<HTMLDivElement>) => {
      onClick?.(event)
      if (event.defaultPrevented || disabledProp) return
      const labels = maxMessageRef.current
      if (full) {
        announce(labels.maxReached(max))
        return
      }
      const next = selected ? value.filter((v) => v !== itemValue) : [...value, itemValue]
      setValue(next)
      resetSearchAfterChoice(id)
      const sentences = [selected ? labels.removed(text) : labels.selected(text)]
      if (!selected && max !== undefined && next.length >= max) {
        sentences.push(labels.maxReached(max))
      }
      announce(sentences.join('. '))
    }

    return (
      // biome-ignore lint/a11y/useFocusableInteractive: focus stays in the input; aria-activedescendant points here
      // biome-ignore lint/a11y/useKeyWithClickEvents: the input handles the keyboard
      <div
        ref={ref}
        id={id}
        role="option"
        className={cn('st-multi-select__item', className)}
        aria-selected={selected}
        aria-disabled={disabled || undefined}
        data-state={selected ? 'checked' : 'unchecked'}
        data-disabled={disabled ? '' : undefined}
        data-highlighted={activeId === id ? '' : undefined}
        onClick={handleClick}
        onPointerMove={(event) => {
          onPointerMove?.(event)
          if (!disabled && activeId !== id) setActiveId(id)
        }}
        {...props}
      >
        <span className="st-multi-select__item-indicator">
          {selected && <Check aria-hidden="true" />}
        </span>
        <span>{children}</span>
      </div>
    )
  },
)
MultiSelectItem.displayName = 'MultiSelectItem'

/* ----- Separator ----- */

export interface MultiSelectSeparatorProps extends ComponentPropsWithoutRef<'div'> {}

/**
 * Hidden while searching, when it would divide nothing. For options without a
 * group label: groups that have a `MultiSelectLabel` are already divided by it.
 */
const MultiSelectSeparator = forwardRef<HTMLDivElement, MultiSelectSeparatorProps>(
  ({ className, ...props }, ref) => {
    const { search } = useMultiSelectContext('MultiSelectSeparator')
    if (!useContext(InPanelContext) || search.trim()) return null
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn('st-multi-select__separator', className)}
        {...props}
      />
    )
  },
)
MultiSelectSeparator.displayName = 'MultiSelectSeparator'

export {
  MultiSelect,
  MultiSelectContent,
  MultiSelectEmpty,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectLabel,
  MultiSelectList,
  MultiSelectSeparator,
  MultiSelectTrigger,
}
