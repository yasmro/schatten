import { SEASONAL_THEME_METADATA, type SeasonalThemeId } from '../../themes/seasonal'

/*
 * Shared display data for docs stories that render seasonal Specials in
 * per-cell scopes (`src/docs/foundations/*`). This file is NOT a
 * `*.stories.tsx`, so Storybook does not load it as stories. It carries no
 * public API surface.
 *
 * A cell scopes a Special with a plain `data-theme="season--…"` attribute on
 * the cell element (#689): the shipped themes.css matches `[data-theme]` on
 * any element, so the docs need no scoped copy of the CSS.
 */

/** Docs-facing display view of one seasonal Special. */
export interface SeasonalDisplayEntry {
  /** Full `data-theme` value (`season--spring-early`). */
  id: SeasonalThemeId
  /** English label derived from the id (`Spring Early`). */
  label: string
  /** Solar-term range (`立春 - 春分前`). */
  term: string
  /** Traditional color reference (`桜色・薄紅`). */
  colors: string
}

/**
 * The eight seasonal Specials in calendar order, with display strings
 * derived from `SEASONAL_THEME_METADATA` — the single source of truth.
 * Deriving (instead of hand-copying labels per story) is what keeps a
 * ramp retune or description fix propagating to every docs page; the
 * Theme Audit story used to carry its own copy and drifted on
 * winter-deep ("深紅・墨" vs the actual hue-255 indigo ramp).
 */
export const SEASONAL_DISPLAY: readonly SeasonalDisplayEntry[] = Object.values(
  SEASONAL_THEME_METADATA,
).map((m) => {
  const [term = '', colors = ''] = (m.description ?? '').split(': ')
  return {
    id: m.name,
    label: m.name
      .replace('season--', '')
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' '),
    term,
    colors,
  }
})
