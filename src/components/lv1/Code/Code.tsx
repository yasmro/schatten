import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../../lib/utils'
import { codeVariants } from '../../../variants/code'
import './Code.css'

/**
 * Props of `Code`: the native `<code>` attributes. There is no `size` or
 * `color` prop, because both follow the surrounding text.
 */
export interface CodeProps extends HTMLAttributes<HTMLElement> {}

/**
 * An inline word in a monospace face, with a faint background and border.
 *
 * Renders a `<code>` element for use inside running text: a `Text`, a list
 * item, a table cell, a link or a heading. It takes its colour from the text
 * around it and is slightly smaller (0.9375em). It is not a code block, and it
 * does not style other `<code>` elements on the page.
 *
 * To put the look on your own element, use `codeVariants()`.
 */
export const Code = forwardRef<HTMLElement, CodeProps>(({ className, ...props }, ref) => (
  <code ref={ref} className={cn(codeVariants(), className)} {...props} />
))

Code.displayName = 'Code'
