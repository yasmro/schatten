import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { resolveHeadingLevel } from '../../../lib/heading-level'
import { cn } from '../../../lib/utils'
import { type PageHeaderVariants, pageHeaderVariants } from '../../../variants/page-header'
import { Text, type TextProps } from '../../lv1/Text'
import './PageHeader.css'

type PageHeaderSize = NonNullable<PageHeaderVariants['size']>

// The type scale each `size` freezes. `Text` owns the semantic element and the
// typography; PageHeader only picks the step.
const TITLE_SIZE: Record<PageHeaderSize, TextProps['size']> = { sm: 'lg', md: 'xl', lg: '2xl' }
const DESCRIPTION_SIZE: Record<PageHeaderSize, TextProps['size']> = { sm: 'sm', md: 'md', lg: 'md' }

export interface PageHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'>,
    PageHeaderVariants {
  /**
   * Heading text. Rendered as a heading through `Text`; pick the level with
   * `headingLevel`.
   */
  title: ReactNode
  /**
   * Supporting copy below the title. Rendered inside a `<p>`, so pass inline
   * content only (no block elements).
   */
  description?: ReactNode
  /**
   * Page-level actions on the inline end of the title — usually one or more
   * `Button`s, several wrapped in a fragment (`<><Button /><Button /></>`).
   * Items sit in a wrapping row. On a narrow viewport the row moves below the
   * title.
   */
  actions?: ReactNode
  /**
   * Navigation above the title — pass a `Breadcrumb`. It is rendered as the
   * first child, before the title in the DOM, so the reading order matches the
   * visual order. PageHeader adds no landmark of its own: the `Breadcrumb`
   * brings its own `<nav>`.
   */
  breadcrumb?: ReactNode
  /**
   * Heading level of the title. The consumer decides the page outline;
   * PageHeader does not. A page title is normally the page's one `h1`.
   * @default 1
   */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
  /**
   * Overall scale — title size, description size and spacing.
   * - `sm` — inside a panel or a drawer
   * - `md` — an ordinary page
   * - `lg` — a landing or a top-level section page
   * @default 'md'
   */
  size?: PageHeaderVariants['size']
}

/**
 * The top of a page: an optional breadcrumb, a title with its description, and
 * the page's actions in one frozen layout. It sets no background and no border;
 * add them with `className` when the page wants a divider.
 *
 * Ships role-less and renders no `<header>`: that element is a `banner`
 * landmark only at the top level of the page, and the consumer knows where this
 * sits. Wrap it in `<header>` or `<main>` yourself when it should be a landmark.
 *
 * lv2 — React only. Without React, compose the `.st-text` / `.st-btn` classes
 * directly.
 */
export const PageHeader = forwardRef<HTMLDivElement, PageHeaderProps>(
  (
    { title, description, actions, breadcrumb, headingLevel = 1, size, className, ...props },
    ref,
  ) => {
    const resolvedSize = size ?? 'md'

    return (
      <div ref={ref} className={cn(pageHeaderVariants({ size }), className)} {...props}>
        {breadcrumb ?? null}
        <div>
          <div>
            <Text
              as={`h${resolveHeadingLevel(headingLevel, 1, 'PageHeader')}`}
              variant="heading"
              size={TITLE_SIZE[resolvedSize]}
            >
              {title}
            </Text>
            {description ? (
              <Text as="p" variant="body" size={DESCRIPTION_SIZE[resolvedSize]} color="muted">
                {description}
              </Text>
            ) : null}
          </div>
          {actions ? <div>{actions}</div> : null}
        </div>
      </div>
    )
  },
)

PageHeader.displayName = 'PageHeader'
