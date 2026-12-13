/*
 * Token table of the `Tokens/Backdrop` page. It lives in a plain `.ts` module,
 * not in `Backdrop.stories.tsx`: Storybook treats every named export of a
 * stories file as a story, which puts a bogus entry in the sidebar.
 */

/**
 * The public `--st-backdrop-*` custom properties, sourced from
 * `src/styles/backdrop.css` (the defaults are `var()` fallbacks there, not
 * `:root` declarations — `Backdrop.drift.test.ts` pins this table to them).
 *
 * `default` is the literal fallback; `follows` names the token it resolves to
 * when the fallback is itself a token, so the table reads as
 * "what does this follow, and where".
 */
export const BACKDROP_TOKENS = [
  {
    name: '--st-backdrop-base',
    default: 'var(--color-background)',
    note: 'Flat color under the mesh. Also the single color shown when the gradient is off (forced colors, more contrast, reduced transparency, print). Text contrast is not guaranteed once you change it.',
  },
  {
    name: '--st-backdrop-accent',
    default: 'var(--color-theme-500)',
    note: 'The one hue of the mesh. It follows the active Special, so a seasonal theme gives the backdrop a slight tint.',
  },
  {
    name: '--st-backdrop-accent-2',
    default: 'var(--st-backdrop-accent, var(--color-theme-300))',
    note: 'An optional second hue. It follows --st-backdrop-accent, so one accent gives a one-hue mesh. With neither set it is a lighter rung of the theme ramp.',
  },
  {
    name: '--st-backdrop-grain',
    default: '0.08',
    note: 'Grain strength, a number. 0 turns it off. Mostly for turning it down: the cap, 0.1, looks almost like the default. Larger values are clamped, and a non-number such as 8% falls back to 0.08.',
  },
  {
    name: '--st-backdrop-grain-size',
    default: '240px',
    note: 'Edge of the repeating grain tile.',
  },
] as const
