import {
  type ChangeEvent,
  type ClipboardEvent,
  type ComponentPropsWithoutRef,
  type CompositionEvent,
  type FocusEvent,
  forwardRef,
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import { useFieldContext } from '../../../contexts/field'
import { isComposing } from '../../../lib/listbox-navigation'
import { mergeIds } from '../../../lib/merge-ids'
import { mergeRefs } from '../../../lib/merge-refs'
import { cn } from '../../../lib/utils'
import { type TagsInputVariants, tagsInputVariants } from '../../../variants/tags-input'
import { Tag } from '../Tag'
import './TagsInput.css'

/** Why a tag was not added. */
export type TagsInputRejectReason = 'duplicate' | 'max' | 'invalid'

/** Wording read out by assistive technology. Every entry has an English default. */
export interface TagsInputLabels {
  /** Accessible name of a tag's remove button. @default (tag) => `Remove ${tag}` */
  remove: (tag: string) => string
  /** Read out after one tag is added. @default (tag) => `${tag} added` */
  added: (tag: string) => string
  /** Read out after several tags are added at once (a paste). @default (count) => `${count} tags added` */
  addedMany: (count: number) => string
  /** Read out after a tag is removed. @default (tag) => `${tag} removed` */
  removed: (tag: string) => string
  /** Read out when a tag is not added. */
  rejected: (tag: string, reason: TagsInputRejectReason) => string
}

const DEFAULT_LABELS: TagsInputLabels = {
  remove: (tag) => `Remove ${tag}`,
  added: (tag) => `${tag} added`,
  addedMany: (count) => `${count} tags added`,
  removed: (tag) => `${tag} removed`,
  rejected: (tag, reason) => {
    if (reason === 'duplicate') return `${tag} is already added`
    if (reason === 'max') return 'The maximum number of tags is reached'
    return `${tag} is not valid`
  },
}

const DEFAULT_DELIMITERS = [',']
const EMPTY: string[] = []

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function separatorPattern(separators: string[]): string {
  return separators.map(escapeRegExp).join('|')
}

function splitOn(text: string, separators: string[]): string[] {
  if (separators.length === 0) return [text]
  return text.split(new RegExp(separatorPattern(separators)))
}

/**
 * Whether the edit from `before` to `after` put a separator there. A refused word
 * stays in the input with its separator, so looking at `after` alone would try
 * (and report) it again on every keystroke.
 */
function insertsSeparator(before: string, after: string, separators: string[]): boolean {
  if (separators.length === 0) return false
  let start = 0
  while (start < before.length && before[start] === after[start]) start++
  let beforeEnd = before.length
  let end = after.length
  while (beforeEnd > start && end > start && before[beforeEnd - 1] === after[end - 1]) {
    beforeEnd--
    end--
  }
  // A separator of several characters counts once the edit completes it.
  return [...after.matchAll(new RegExp(separatorPattern(separators), 'g'))].some(
    (match) => match.index < end && match.index + match[0].length > start,
  )
}

export interface TagsInputProps
  extends Omit<
      ComponentPropsWithoutRef<'input'>,
      'value' | 'defaultValue' | 'size' | 'type' | 'name'
    >,
    TagsInputVariants {
  /** The tags (controlled). */
  value?: string[]
  /** The initial tags (uncontrolled). A form reset returns to it. */
  defaultValue?: string[]
  /** Called with the new tags when a tag is added or removed. */
  onValueChange?: (value: string[]) => void
  /**
   * Characters that turn the typed text into a tag as soon as they are typed.
   * Enter always does. Pasted text is split on these, a newline and a tab.
   * The first one joins the refused words that stay in the input. With an empty
   * array, `, ` joins them.
   * @default [',']
   */
  delimiters?: string[]
  /** Maximum number of tags. A tag over the limit is not added (`onReject` with `'max'`). */
  maxTags?: number
  /**
   * Allow the same tag twice.
   * @default false
   */
  allowDuplicates?: boolean
  /** Return `false` to keep a tag out. It gets the trimmed text (`onReject` with `'invalid'`). */
  validate?: (tag: string) => boolean
  /**
   * Called for each tag that is not added. The refused text stays in the input,
   * and is tried (and reported) again on Enter, on blur and when another
   * delimiter is typed — not on every keystroke.
   */
  onReject?: (tag: string, reason: TagsInputRejectReason) => void
  /**
   * Turn the typed text into a tag when the input loses focus.
   * @default true
   */
  addOnBlur?: boolean
  /**
   * Size of the field.
   * @default 'md'
   */
  size?: TagsInputVariants['size']
  /**
   * Displays the field in an error state. Inside a `<Field>`, either one turns it on.
   * @default false
   */
  isError?: boolean
  /** Overrides for the English wording read out by assistive technology. */
  labels?: Partial<TagsInputLabels>
  /**
   * Name submitted with the form data. Each tag is sent as its own entry with
   * this name (`FormData.getAll(name)`). The typed text is not submitted.
   */
  name?: string
}

/**
 * TagsInput — one field that holds a list of tags and an input. Type a word and
 * press Enter (or a delimiter, `,` by default) to turn it into a `Tag`; remove a
 * tag with its × button, or with Backspace in an empty input. The value is a
 * `string[]`.
 *
 * A word that is not added (a duplicate, over `maxTags`, refused by `validate`)
 * stays in the input. Several refused words of a paste are joined by the first
 * delimiter, after any text already typed.
 *
 * Accessibility contract (component-architecture.md §8):
 * - The input stays a native `textbox`. Inside a `<Field>` its name comes from
 *   the Field label (`htmlFor`). `aria-invalid`, `aria-describedby` and
 *   `aria-required` follow `Input`.
 * - The tags are a `<ul role="list">` named by the Field label; the field's
 *   `<div>` has no name, because a `generic` cannot hold one.
 * - Each remove button is a native `<button>` in the Tab order, named
 *   "Remove <tag>" (`labels.remove`). After a removal focus returns to the input.
 * - Adding, removing and refusing a tag is announced through a `role="status"`
 *   region that is always mounted.
 * - Enter and delimiters do nothing while an IME is composing. Enter with an
 *   empty input is not cancelled, so it still submits the surrounding form.
 * - `required` puts `aria-required` on the input and blocks submission only
 *   while there is no tag. The typed text is never submitted.
 *
 * `ref` and `...rest` (`data-testid`, `aria-*`, `placeholder`, event handlers)
 * go to the input; `className` goes to the field. With `readOnly` the tags are
 * shown without remove buttons.
 */
export const TagsInput = forwardRef<HTMLInputElement, TagsInputProps>(
  (
    {
      className,
      size,
      isError: isErrorProp = false,
      value: valueProp,
      defaultValue,
      onValueChange,
      delimiters = DEFAULT_DELIMITERS,
      maxTags,
      allowDuplicates = false,
      validate,
      onReject,
      addOnBlur = true,
      labels: labelsProp,
      name,
      disabled: disabledProp,
      readOnly,
      required,
      id: idProp,
      'aria-describedby': ariaDescribedByProp,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledByProp,
      onChange,
      onKeyDown,
      onBlur,
      onPaste,
      onCompositionStart,
      onCompositionEnd,
      ...props
    },
    ref,
  ) => {
    const field = useFieldContext()
    const autoId = useId()
    const id = field?.id ?? idProp ?? autoId
    // The Field adds its isError / disabled / description to the control's own
    // and never drops them (#615).
    const isError = field?.isError || isErrorProp
    const disabled = field?.disabled || disabledProp || false
    const ariaDescribedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
    // An entry given as `undefined` falls back to the default instead of replacing it.
    const labels: TagsInputLabels = {
      remove: labelsProp?.remove ?? DEFAULT_LABELS.remove,
      added: labelsProp?.added ?? DEFAULT_LABELS.added,
      addedMany: labelsProp?.addedMany ?? DEFAULT_LABELS.addedMany,
      removed: labelsProp?.removed ?? DEFAULT_LABELS.removed,
      rejected: labelsProp?.rejected ?? DEFAULT_LABELS.rejected,
    }

    const initialRef = useRef(defaultValue ?? EMPTY)
    const [internal, setInternal] = useState<string[]>(initialRef.current)
    const isControlled = valueProp !== undefined
    const tags = valueProp ?? internal

    const [text, setText] = useState('')
    const [message, setMessage] = useState('')
    const inputRef = useRef<HTMLInputElement>(null)
    const composingRef = useRef(false)
    /** The text before the IME composition: what it adds is the edit to look at. */
    const beforeCompositionRef = useRef('')
    const announceTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

    useEffect(() => () => clearTimeout(announceTimer.current), [])

    // The same sentence twice in a row ("Apple added", remove, add again) is not
    // read out again, so the region is emptied first and filled on the next tick.
    const announce = useCallback((sentence: string) => {
      clearTimeout(announceTimer.current)
      setMessage('')
      announceTimer.current = setTimeout(() => setMessage(sentence), 50)
    }, [])

    // A form reset returns an uncontrolled field to its `defaultValue`.
    useEffect(() => {
      const form = inputRef.current?.form
      if (!form) return
      const reset = () => {
        if (!isControlled) setInternal(initialRef.current)
        setText('')
      }
      form.addEventListener('reset', reset)
      return () => form.removeEventListener('reset', reset)
    }, [isControlled])

    const setTags = (next: string[]) => {
      if (!isControlled) setInternal(next)
      onValueChange?.(next)
    }

    /**
     * Adds what it can of `candidates`, reports the rest, and announces once.
     * Returns the refused words, which the caller leaves in the input.
     */
    const add = (candidates: string[]) => {
      let next = tags
      const added: string[] = []
      const rejections: [string, TagsInputRejectReason][] = []
      for (const candidate of candidates) {
        const tag = candidate.trim()
        if (!tag) continue
        let reason: TagsInputRejectReason | null = null
        if (maxTags !== undefined && next.length >= maxTags) reason = 'max'
        else if (!allowDuplicates && next.includes(tag)) reason = 'duplicate'
        else if (validate && !validate(tag)) reason = 'invalid'
        if (reason) {
          rejections.push([tag, reason])
          onReject?.(tag, reason)
          continue
        }
        next = [...next, tag]
        added.push(tag)
      }
      if (added.length > 0) setTags(next)
      const sentences: string[] = []
      if (added.length === 1) sentences.push(labels.added(added[0] as string))
      else if (added.length > 1) sentences.push(labels.addedMany(added.length))
      const first = rejections[0]
      if (first) sentences.push(labels.rejected(first[0], first[1]))
      if (sentences.length > 0) announce(sentences.join('. '))
      return rejections.map(([tag]) => tag)
    }

    // With no delimiter only a paste can refuse several words at once.
    const joiner = delimiters[0] ?? ', '

    /** Adds every word of the typed text (Enter, blur) and keeps the refused ones. */
    const commit = () => {
      setText(add(splitOn(text, delimiters)).join(joiner))
    }

    const removeAt = (index: number) => {
      const tag = tags[index]
      if (tag === undefined) return
      setTags(tags.filter((_, i) => i !== index))
      announce(labels.removed(tag))
      // The × button leaves the DOM with its tag, so focus would fall to <body>.
      inputRef.current?.focus()
    }

    /** Commits every part before the last delimiter and keeps the rest as text. */
    const takeDelimited = (before: string, value: string) => {
      if (disabled || readOnly) return
      if (!insertsSeparator(before, value, delimiters)) {
        // Deleting a refused word can leave its delimiter alone: that is an empty input.
        const parts = splitOn(value, delimiters)
        setText(parts.length > 1 && parts.every((part) => part.trim() === '') ? '' : value)
        return
      }
      const parts = splitOn(value, delimiters)
      const rest = parts.pop() as string
      const rejected = add(parts)
      // The typed delimiter stays after a refused word, so the next one is not glued to it.
      setText(rejected.length > 0 ? [...rejected, rest].join(joiner) : rest)
    }

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event)
      if (composingRef.current) {
        setText(event.target.value)
        return
      }
      takeDelimited(text, event.target.value)
    }

    const handleCompositionEnd = (event: CompositionEvent<HTMLInputElement>) => {
      composingRef.current = false
      onCompositionEnd?.(event)
      takeDelimited(beforeCompositionRef.current, event.currentTarget.value)
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented || disabled || readOnly) return
      if (event.key === 'Enter') {
        if (isComposing(event)) return
        // An empty input leaves Enter alone, so it still submits the form.
        if (text.trim() === '') return
        event.preventDefault()
        commit()
        return
      }
      if (
        event.key === 'Backspace' &&
        text === '' &&
        !event.repeat &&
        !isComposing(event) &&
        tags.length > 0
      ) {
        removeAt(tags.length - 1)
      }
    }

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
      onBlur?.(event)
      if (addOnBlur && !disabled && !readOnly && text.trim() !== '') {
        commit()
      }
    }

    const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
      onPaste?.(event)
      if (event.defaultPrevented || disabled || readOnly) return
      const parts = splitOn(event.clipboardData.getData('text'), [
        ...delimiters,
        '\r\n',
        '\n',
        '\t',
      ])
      if (parts.length < 2) return
      event.preventDefault()
      const rejected = add(parts)
      if (rejected.length === 0) return
      // They follow what was already typed, set apart by one delimiter.
      const typed = text.trim() === '' ? '' : text
      const separated = typed === '' || splitOn(typed, delimiters).at(-1)?.trim() === ''
      setText(`${typed}${separated ? '' : joiner}${rejected.join(joiner)}`)
    }

    const handleRootClick = (event: MouseEvent<HTMLDivElement>) => {
      // Only a click on the empty part of the field; a tag's button keeps its own.
      if (!disabled && event.target === event.currentTarget) inputRef.current?.focus()
    }

    const seen = new Map<string, number>()
    const items = tags.map((tag, index) => {
      const occurrence = seen.get(tag) ?? 0
      seen.set(tag, occurrence + 1)
      return { tag, index, key: `${tag}\u0000${occurrence}` }
    })

    const listLabelledBy = field?.labelId ?? ariaLabelledByProp
    const sizeValue = size ?? 'md'

    return (
      // biome-ignore lint/a11y/noStaticElementInteractions: Root delegates focus to the input
      // biome-ignore lint/a11y/useKeyWithClickEvents: The input handles keyboard events
      <div className={cn(tagsInputVariants({ size }), className)} onClick={handleRootClick}>
        {items.length > 0 && (
          <ul
            // biome-ignore lint/a11y/noRedundantRoles: display: contents plus list-style: none make Safari drop the list role
            role="list"
            className="st-tags-input__list"
            aria-labelledby={listLabelledBy}
            aria-label={listLabelledBy ? undefined : ariaLabel}
          >
            {items.map(({ tag, index, key }) => (
              <li key={key} className="st-tags-input__item">
                <Tag
                  size={sizeValue}
                  disabled={disabled}
                  removeLabel={labels.remove(tag)}
                  onRemove={readOnly ? undefined : () => removeAt(index)}
                >
                  {tag}
                </Tag>
              </li>
            ))}
          </ul>
        )}
        <input
          type="text"
          id={id}
          className="st-tags-input__input"
          ref={mergeRefs(ref, inputRef)}
          value={text}
          disabled={disabled}
          readOnly={readOnly}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledByProp}
          aria-invalid={isError || undefined}
          aria-required={required || field?.required || undefined}
          aria-describedby={ariaDescribedBy}
          autoComplete="off"
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          onPaste={handlePaste}
          onCompositionStart={(event) => {
            composingRef.current = true
            beforeCompositionRef.current = text
            onCompositionStart?.(event)
          }}
          onCompositionEnd={handleCompositionEnd}
          {...props}
        />
        {name &&
          tags.map((tag, index) => (
            <input
              // biome-ignore lint/suspicious/noArrayIndexKey: a hidden entry has no identity of its own
              key={`${tag}\u0000${index}`}
              type="hidden"
              name={name}
              value={tag}
              disabled={disabled}
            />
          ))}
        {/* A native `required` on the text input would block submission even with
            tags. This empty input blocks it only while there are none. */}
        {required && tags.length === 0 && !disabled && (
          <input
            type="text"
            required
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            className="st-tags-input__native-input"
          />
        )}
        <div role="status" className="st-tags-input__status">
          {message}
        </div>
      </div>
    )
  },
)

TagsInput.displayName = 'TagsInput'
