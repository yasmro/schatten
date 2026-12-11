import type { KeyboardEvent, RefObject } from 'react'

/*
 * Keyboard handling for a hand-built `role="listbox"` whose highlighted option
 * is exposed through `aria-activedescendant`.
 *
 * The handler is not tied to a text input: Combobox attaches it to its search
 * field, and a future MultiSelect, which has no input, would attach it to the
 * listbox itself. It stays next to Combobox until that second consumer exists
 * (component-architecture.md §6 — `lib/` needs a real second consumer).
 */

export const OPTION_SELECTOR = '[role="option"]'
export const ENABLED_OPTION_SELECTOR = `${OPTION_SELECTOR}:not([aria-disabled="true"])`

export interface ListboxNavigationOptions {
  /** The `role="listbox"` element. */
  listRef: RefObject<HTMLElement | null>
  /** The id of the highlighted option, or `null` when none is. */
  activeId: string | null
  setActiveId: (id: string | null) => void
  /** Called on Tab, to close the popup and return focus to its trigger. */
  onClose: () => void
}

/**
 * True while an IME is composing. Safari fires the Enter that commits a
 * conversion after `compositionend`, so `isComposing` is already `false`;
 * `keyCode` 229 is what still marks it.
 */
export function isComposing(event: KeyboardEvent): boolean {
  return event.nativeEvent.isComposing || event.keyCode === 229
}

/**
 * Returns an `onKeyDown` handler for the element that holds focus while the
 * listbox is open:
 *
 * - `ArrowDown` / `ArrowUp` move the highlight between enabled options and stop
 *   at either end.
 * - `Enter` selects the highlighted option by clicking it, so selection goes
 *   through the option's own handler.
 * - `Tab` closes. The popup is portaled to `<body>`, so moving on with Tab
 *   would leave the page order.
 * - Nothing happens while an IME is composing.
 *
 * `Escape` is left to Radix's DismissableLayer.
 */
export function useListboxNavigation({
  listRef,
  activeId,
  setActiveId,
  onClose,
}: ListboxNavigationOptions) {
  const move = (direction: 1 | -1) => {
    const options = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>(ENABLED_OPTION_SELECTOR) ?? [],
    )
    if (options.length === 0) return
    const index = options.findIndex((option) => option.id === activeId)
    const next = options[Math.min(Math.max(index + direction, 0), options.length - 1)]
    setActiveId(next.id)
    next.scrollIntoView({ block: 'nearest' })
  }

  return (event: KeyboardEvent) => {
    if (event.defaultPrevented || isComposing(event)) return
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault()
        move(event.key === 'ArrowDown' ? 1 : -1)
        break
      case 'Enter': {
        event.preventDefault()
        if (!activeId) return
        // React ids hold no quote, so the attribute selector needs no escaping.
        listRef.current
          ?.querySelector<HTMLElement>(`[id="${activeId}"]:not([aria-disabled="true"])`)
          ?.click()
        break
      }
      case 'Tab':
        event.preventDefault()
        onClose()
        break
    }
  }
}
