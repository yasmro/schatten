import { type LucideIcon, X } from 'lucide-react'
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type HTMLAttributes,
  type MouseEvent,
  useId,
} from 'react'
import { cn } from '../../../lib/utils'
import { type TagVariants, tagVariants } from '../../../variants/tag'
import './Tag.css'

export interface TagProps extends HTMLAttributes<HTMLSpanElement>, TagVariants {
  /**
   * Size of the tag.
   * @default 'md'
   */
  size?: TagVariants['size']
  /**
   * Lucide icon component rendered before the label. Pass the component, not a
   * name string, so icon imports stay tree-shakeable.
   */
  icon?: LucideIcon
  /**
   * Called when the remove button is clicked. The remove button is rendered
   * only when this is given; without it the tag is display-only.
   *
   * `Tag` does not handle Backspace / Delete on the tag, and it does not move
   * focus after a removal (the button leaves the DOM with the tag). The caller
   * decides where focus goes.
   */
  onRemove?: (event: MouseEvent<HTMLButtonElement>) => void
  /**
   * Accessible name of the remove button. Replaces the whole name.
   * Pass it to translate the name, or when `children` is not plain text
   * (an icon, a component) and "Remove" + its text would not read well.
   * @default "Remove" + the tag label, e.g. "Remove Apple"
   */
  removeLabel?: string
  /**
   * Attributes for the remove button, such as `tabIndex`, `className` or event
   * handlers. Its type, name, `disabled` and click stay with `Tag` (`onRemove`,
   * `removeLabel`, `disabled`).
   */
  removeButtonProps?: Omit<
    ComponentPropsWithoutRef<'button'>,
    'type' | 'children' | 'disabled' | 'aria-label' | 'aria-labelledby' | 'id' | 'onClick'
  >
  /**
   * Dims the tag and disables the remove button. Without `onRemove` it only
   * dims the tag.
   * @default false
   */
  disabled?: boolean
}

/**
 * Tag — a small label for a value the user can add and remove (a filter, a
 * recipient, a keyword). With `onRemove` it ends in a remove (×) button.
 *
 * Tag or Badge: a `Badge` marks a state the system reports ("Active",
 * "Failed"); a `Tag` is a value the user added and can take away. If the user
 * can remove it, use `Tag`. If it says something about the state of a thing,
 * use `Badge`. Do not give a `Tag` a state colour (it has no tone), and do not
 * put a remove button on a `Badge`. The two differ in shape and fill: a `Badge`
 * is a pill with a fill, a `Tag` has square corners and only a border. Inside
 * the field of `TagsInput` / `MultiSelect` it is drawn with a faint fill and no
 * border instead; the square corners still tell it from a `Badge`.
 *
 * Tag or Button: a `Tag` has square corners like a `Button`, but no fill (a
 * Secondary `Button` is white) and it ends in a × when removable. A `Tag` is not
 * an action; use `Button` for one.
 *
 * Accessibility contract (component-architecture.md §8): the root is a
 * role-less `<span>`, like `Callout`. Whether a group of tags is a list is the
 * caller's decision, e.g. `<ul role="list">` with one `<li>` per tag. The remove
 * button is a native `<button type="button">`. Its default name is "Remove" +
 * the label, built with `aria-label` and `aria-labelledby`, so it reads
 * "Remove Apple" for any `children`.
 *
 * On the `sm` tag the remove button looks smaller than 24px, but its hit area
 * is widened to 24 × 24px (WCAG 2.2 2.5.8) with a pseudo-element.
 */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  (
    {
      className,
      size,
      icon: IconComponent,
      onRemove,
      removeLabel,
      removeButtonProps,
      disabled = false,
      children,
      ...props
    },
    ref,
  ) => {
    const labelId = useId()
    const removeId = useId()

    return (
      <span
        ref={ref}
        className={cn(tagVariants({ size }), className)}
        data-disabled={disabled ? 'true' : undefined}
        {...props}
      >
        {IconComponent && <IconComponent aria-hidden="true" />}
        <span id={labelId} className="st-tag__label">
          {children}
        </span>
        {onRemove && (
          <button
            {...removeButtonProps}
            type="button"
            id={removeId}
            className={cn('st-tag__remove', removeButtonProps?.className)}
            disabled={disabled}
            aria-label={removeLabel || 'Remove'}
            // Default name: this button's own aria-label ("Remove") + the label.
            // A custom `removeLabel` replaces the whole name, so no labelledby.
            aria-labelledby={removeLabel ? undefined : `${removeId} ${labelId}`}
            onClick={onRemove}
          >
            <X aria-hidden="true" />
          </button>
        )}
      </span>
    )
  },
)

Tag.displayName = 'Tag'
