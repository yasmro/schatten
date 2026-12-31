// The holiday recipe the day-info stories share: a color and a dot. Color alone
// is lost in forced colors and to many color-blind users; the dot survives both.
// It is consumer CSS, so it sits outside `@layer` and excludes the states whose
// own color has to win.

export const HOLIDAYS: Record<string, string> = {
  '2026-10-12': 'Sports Day',
  // Today in these stories, so the two marks can be compared.
  '2026-10-24': 'Founding Day',
  '2026-11-03': 'Culture Day',
}

const holiday = '.st-date-calendar__cell[data-holiday]'
const color = (scope: string, value: string) => `
  ${scope}${holiday}:not([aria-selected="true"], [aria-disabled="true"]),
  ${scope}${holiday}[data-range-middle]:not([aria-disabled="true"]) {
    color: ${value};
  }`

export const holidayRecipe = `
  ${color('', '#b3261e')}
  ${color('.dark ', '#ff8a80')}

  /* The dot: under the number. When days carry content there is no room there,
   * so it goes to the number's upper right, placed from the number's center (6px
   * above the button's) to sit the same way in any cell size. A border, not a
   * background, so forced colors keeps it. */
  ${holiday} .st-date-calendar__day {
    position: relative;
  }
  ${holiday} .st-date-calendar__day::before {
    content: "";
    position: absolute;
    inset: auto auto 2px calc(50% - 2px);
    border: 2px solid currentColor;
    border-radius: 50%;
  }
  .st-date-calendar:has(.st-date-calendar__content) ${holiday} .st-date-calendar__day::before {
    inset: calc(50% - 13px) auto auto calc(50% + 10px);
  }
`
