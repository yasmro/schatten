import{n}from"./rolldown-runtime-Dxh6kD9_.js";var t,e,r,i;function a(){return(a=n((()=>{t={"2026-10-12":`Sports Day`,"2026-10-24":`Founding Day`,"2026-11-03":`Culture Day`},e=`.st-date-calendar__cell[data-holiday]`,r=(n,t)=>`
  ${n}${e}:not([aria-selected="true"], [aria-disabled="true"]),
  ${n}${e}[data-range-middle]:not([aria-disabled="true"]) {
    color: ${t};
  }`,i=`
  ${r(``,`#b3261e`)}
  ${r(`.dark `,`#ff8a80`)}

  /* The dot: under the number. When days carry content there is no room there,
   * so it goes to the number's upper right, placed from the number's center (6px
   * above the button's) to sit the same way in any cell size. A border, not a
   * background, so forced colors keeps it. */
  ${e} .st-date-calendar__day {
    position: relative;
  }
  ${e} .st-date-calendar__day::before {
    content: "";
    position: absolute;
    inset: auto auto 2px calc(50% - 2px);
    border: 2px solid currentColor;
    border-radius: 50%;
  }
  .st-date-calendar:has(.st-date-calendar__content) ${e} .st-date-calendar__day::before {
    inset: calc(50% - 13px) auto auto calc(50% + 10px);
  }
`})))()}export{i as n,a as r,t};