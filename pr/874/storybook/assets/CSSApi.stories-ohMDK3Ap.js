import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Bz0SaXgz.js";import"./Accordion-Dexz-tUO.js";import"./Avatar-DKNpgX-x.js";import"./Badge-D5X8X1rY.js";import"./Box-DARcmBj2.js";import"./Breadcrumb-BOsIuaN-.js";import"./Spinner-DIPZOapU.js";import"./Button-D6UL4v_f.js";import"./Callout-BZzC2qqB.js";import"./Card-CAjkXb6o.js";import"./CellGroup-D0XHM3iU.js";import"./Text-CqzxMHWx.js";import"./Checkbox-CdLKfpEm.js";import"./Code-C1W-Kxx-.js";import"./Table-CqvTzT8T.js";import"./Separator-SSOI-jos.js";import"./Dialog-CCs_hjhx.js";import"./Tooltip-DHWIEx2k.js";import"./Field-psWPwe1e.js";import"./Combobox-XlOJMzy9.js";import{n,r}from"./DateCalendar-xL7m9_H4.js";import"./DropdownMenu-DdfV1PRy.js";import"./Input-CyT0Ofs0.js";import"./Radio-BMncpDXo.js";import"./Select-1jv9nYY3.js";import"./Switch-B23a8fzq.js";import"./Textarea-DcrHVah4.js";import"./FieldSet-CfuWmI2P.js";import"./Flex-DCRVfV3v.js";import"./Grid-CVPM_E2M.js";import"./Icon-By967XYO.js";import"./Tag-BvEeHXW1.js";import"./MultiSelect-Cfeco1Ct.js";import"./Popover-B8uo39qr.js";import"./Progress-Cdn5QfiC.js";import"./Sidebar-_YV5uwSK.js";import"./Skeleton-DNScSgKe.js";import"./Tabs-CfACd6T5.js";import"./TagsInput-BtE6rgxK.js";import"./Toast-_2-flQg-.js";var i,a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{r(),i=t(),a={title:`CSS API/Overview`,parameters:{docs:{description:{component:`# CSS API

Schatten ships both a React component surface and a framework-agnostic
CSS layer. This page is the **reference catalogue** for the CSS layer:
every \`.st-*\` class consumers can write directly in vanilla HTML, with
the matching markup and a11y requirements.

- The class names follow the convention in [css-api.md](.claude/rules/css-api.md):
  \`.st-{block}\` / \`.st-{block}--{modifier}\` / \`.st-{block}__{element}\`,
  one axis per modifier, attribute-driven state (\`[aria-invalid]\`,
  \`[aria-busy]\`, \`[data-state]\`, …).
- Pixel parity between the React side and the vanilla HTML side is
  verified per-component in each \`{Component}.parity.stories.tsx\` and
  pinned by \`{Component}.parity.vrt.spec.ts\`.

**Coverage**: every lv1 component. The original 18 landed via #154
sweep-1〜7; each later lv1 adds its own section on arrival (the CSS API
fixture section is required by the audit-coverage gate, and this page
mirrors it).`}},layout:`fullscreen`}},o=()=>(0,i.jsx)(`style`,{children:`
    .cssapi-doc { padding: 2rem; max-width: 64rem; margin: 0 auto; }
    .cssapi-doc__section { margin-bottom: 3rem; }
    .cssapi-doc__panel {
      padding: 1rem;
      border: 1px solid var(--color-border);
      border-radius: 0.375rem;
      background-color: var(--color-surface);
    }
    .cssapi-doc__title-spacing { margin-bottom: 0.5rem; }
    .cssapi-doc__intro-spacing { margin-bottom: 1rem; }
    .cssapi-doc__intro-spacing--lg { margin-bottom: 2rem; }
    .cssapi-doc__attr-wrapper { margin-bottom: 1rem; }
    .cssapi-doc__attr-table {
      width: 100%;
      max-width: 42rem;
      font-size: 0.875rem;
      border-collapse: collapse;
    }
    .cssapi-doc__attr-table th,
    .cssapi-doc__attr-table td {
      padding: 0.25rem 1rem 0.25rem 0;
      text-align: left;
      border-bottom: 1px solid var(--color-border);
    }
    .cssapi-doc__attr-table th { font-weight: 500; }
    .cssapi-doc__attr-table--wide { max-width: none; min-width: 40rem; }
    .cssapi-doc__scroll { overflow-x: auto; margin-bottom: 1rem; }
    .cssapi-doc__nowrap { white-space: nowrap; }
    .cssapi-doc__link { text-decoration: underline; text-underline-offset: 0.2em; }
    .cssapi-doc__attr-table td:last-child,
    .cssapi-doc__attr-table th:last-child {
      padding-right: 0;
      color: var(--color-foreground-muted);
    }
    .cssapi-doc__attr-name {
      font-family: var(--font-mono);
      font-variant-ligatures: none;
      font-size: 0.75rem;
    }
    .cssapi-doc__code {
      margin-top: 0.75rem;
      padding: 0.75rem;
      background-color: var(--color-surface-hover);
      border-radius: 0.25rem;
      overflow-x: auto;
      font-size: 0.75rem;
    }
    .cssapi-doc__row {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .cssapi-doc__row--tight { gap: 0.75rem; }
    .cssapi-doc__row--wide  { gap: 1.5rem; }
    .cssapi-doc__stack {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .cssapi-doc__stack--tight { gap: 0.5rem; }
    .cssapi-doc__layout-frame {
      padding: 0.25rem 0.5rem;
      border: 1px solid var(--color-border);
      background-color: var(--color-surface);
      color: var(--color-foreground-muted);
      font-size: 0.75rem;
    }
    .cssapi-doc__col-narrow { width: 5rem; }
    .cssapi-doc__col-wide   { width: 18rem; }
    .cssapi-doc__col-form   { width: 20rem; }
    .cssapi-doc__label {
      font-family: var(--font-mono);
      font-variant-ligatures: none;
      font-size: 0.75rem;
      color: var(--color-foreground-muted);
    }
    .cssapi-doc__sr-only {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden;
      clip: rect(0,0,0,0);
      white-space: nowrap;
      border-width: 0;
    }
  `}),s=({id:e,title:t,intro:n,attributes:r,children:a})=>(0,i.jsxs)(`section`,{id:e,className:`cssapi-doc__section`,children:[(0,i.jsx)(`h2`,{className:`st-text st-text--heading st-text--lg st-text--default cssapi-doc__title-spacing`,children:t}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing`,children:n}),r&&r.length>0&&(0,i.jsxs)(`div`,{className:`cssapi-doc__attr-wrapper`,children:[(0,i.jsx)(`h3`,{className:`st-text st-text--label st-text--sm st-text--default cssapi-doc__title-spacing`,children:`Required attributes for vanilla HTML usage`}),(0,i.jsxs)(`table`,{className:`cssapi-doc__attr-table`,children:[(0,i.jsx)(`thead`,{children:(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`th`,{scope:`col`,children:`Attribute`}),(0,i.jsx)(`th`,{scope:`col`,children:`Meaning`}),(0,i.jsx)(`th`,{scope:`col`,children:`When`})]})}),(0,i.jsx)(`tbody`,{children:r.map(e=>(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`td`,{className:`cssapi-doc__attr-name`,children:e.name}),(0,i.jsx)(`td`,{children:e.meaning}),(0,i.jsx)(`td`,{children:e.required})]},e.name))})]})]}),(0,i.jsx)(`div`,{className:`cssapi-doc__panel`,children:a})]}),c=({children:e})=>(0,i.jsx)(`pre`,{className:`cssapi-doc__code`,children:(0,i.jsx)(`code`,{children:e})}),l={name:`Reference (all 39 lv1 components)`,parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}},render:()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(o,{}),(0,i.jsxs)(`div`,{className:`cssapi-doc`,children:[(0,i.jsx)(`h1`,{className:`st-text st-text--heading st-text--2xl st-text--default cssapi-doc__title-spacing`,children:`CSS API — every lv1 component`}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing`,children:"The classes below are emitted by `dist/schatten.css`. Import it once and the markup samples render with no React and no consumer Tailwind setup."}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing--lg`,children:"What counts as public is machine-tracked: every `.st-*` class, state attribute, and CSS variable is enumerated in `schatten.manifest.json` (shipped with the package), and the CSS variables are sourced from the public-token registrar (`src/styles/public-tokens.css`). A name absent from the manifest is internal and may change without notice."}),(0,i.jsxs)(s,{id:`separator`,title:`Separator — .st-separator`,intro:`Visual divider. Orientation is an author configuration and goes through a modifier class (--horizontal / --vertical), matching the css-api.md author-config → modifier principle.`,attributes:[{name:`role`,meaning:`"separator" for semantic dividers, "none" / omit for decorative`,required:`recommended`},{name:`aria-orientation`,meaning:`For non-decorative vertical separators (assistive tech announces orientation)`,required:`role="separator" + vertical only`},{name:`data-orientation`,meaning:`Informational only — Radix emits this on the React side; vanilla HTML may include it for DOM parity but it does not drive styling`,required:`optional`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__col-wide cssapi-doc__stack`,children:[(0,i.jsx)(`span`,{className:`st-text st-text--body st-text--sm st-text--muted`,children:`Above`}),(0,i.jsx)(`div`,{className:`st-separator st-separator--horizontal`,role:`none`}),(0,i.jsx)(`span`,{className:`st-text st-text--body st-text--sm st-text--muted`,children:`Below`})]}),(0,i.jsx)(c,{children:`<!-- Decorative -->
<div class="st-separator st-separator--horizontal" role="none"></div>

<!-- Semantic vertical separator (announced to screen readers) -->
<div class="st-separator st-separator--vertical"
     role="separator" aria-orientation="vertical"></div>

<!-- Modifier vocabulary -->
<!-- orientation: --horizontal | --vertical -->`})]}),(0,i.jsxs)(s,{id:`text`,title:`Text — .st-text`,intro:`Typography primitive. Five orthogonal axes (variant × size × color × align × truncate), all emitted as side-by-side modifiers — never collapsed.`,children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack cssapi-doc__stack--tight`,children:[(0,i.jsx)(`h2`,{className:`st-text st-text--heading st-text--lg st-text--default`,children:`Heading lg`}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--md st-text--default`,children:`Body md, default color.`}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--sm st-text--muted`,children:`Body sm, muted color.`}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--md st-text--error`,children:`Body md, error color.`}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--md st-text--vermillion`,children:`Body md, vermillion (朱).`}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--md st-text--default st-text--align-right`,children:`Right-aligned body.`}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--md st-text--default st-text--truncate w-64`,children:`A very long line that should be truncated on overflow.`})]}),(0,i.jsx)(c,{children:`<p class="st-text st-text--body st-text--md st-text--default">Body text.</p>
<h2 class="st-text st-text--heading st-text--lg st-text--default">Heading.</h2>
<label class="st-text st-text--label st-text--sm st-text--default" for="x">Label</label>

<!-- Modifier vocabulary -->
<!-- variant : --body | --label | --heading -->
<!-- size    : --xs | --sm | --md | --lg | --xl | --2xl
              (heading: sm–2xl, body/label: xs–lg) -->
<!-- color   : --default | --muted | --subtle | --inherit
              | --inverted | --inverted-muted | --inverted-subtle
              | --error | --success | --warning | --info
              | --vermillion | --indigo -->
<!-- align   : --align-left | --align-center | --align-right -->
<!-- truncate: --truncate (presence-only) -->`})]}),(0,i.jsxs)(s,{id:`icon`,title:`Icon — .st-icon`,intro:`SVG icon primitive. The root class itself has no CSS body — every visual property lives on a modifier. Pair with any inline SVG (e.g. a Lucide path).`,attributes:[{name:`aria-hidden="true"`,meaning:`Decorative icons`,required:`always (decorative)`},{name:`role="img" + aria-label`,meaning:`Meaningful icons that carry information`,required:`when-applicable`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__row`,children:[(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:`st-icon st-icon--sm st-icon--default`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{cx:`11`,cy:`11`,r:`8`}),(0,i.jsx)(`path`,{d:`m21 21-4.3-4.3`})]}),(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:`st-icon st-icon--md st-icon--error`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{cx:`11`,cy:`11`,r:`8`}),(0,i.jsx)(`path`,{d:`m21 21-4.3-4.3`})]}),(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:`st-icon st-icon--lg st-icon--vermillion`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{cx:`11`,cy:`11`,r:`8`}),(0,i.jsx)(`path`,{d:`m21 21-4.3-4.3`})]})]}),(0,i.jsx)(c,{children:`<svg class="st-icon st-icon--md st-icon--inherit" aria-hidden="true"
     xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round">
  <!-- … icon path … -->
</svg>

<!-- Modifier vocabulary -->
<!-- size : --sm (16px) | --md (20px) | --lg (24px) -->
<!-- color: same vocabulary as Text — default / muted / subtle / inherit
            / inverted-* / error / success / warning / info
            / vermillion / indigo -->

<!-- Note: .st-icon itself has no CSS body. The dist minifier (lightningcss)
     strips it from dist/schatten.css, so the manifest's classes[] list
     won't include "st-icon". The class still works in JSX (.st-icon
     st-icon--md st-icon--inherit) and in vanilla HTML — every visual
     contribution comes from a modifier. -->`})]}),(0,i.jsxs)(s,{id:`spinner`,title:`Spinner — .st-spinner`,intro:`Loading indicator. Two modifier axes (variant × size) plus six sub-element classes spanning the two animation types (default: rotor / track / arc; ripple: dot / ripple-1 / ripple-2). SVG sizing is handled automatically via the .st-spinner > svg child selector — no Tailwind utility needed. Ripple timing is exposed via two consumer-overridable CSS variables (--st-spinner-duration / --st-spinner-ripple-delay); default-type rotation is hardcoded to 1s linear infinite.`,attributes:[{name:`role="status"`,meaning:`Announces the loading state to assistive tech`,required:`always`},{name:`aria-hidden="true" (on inner SVG)`,meaning:`The SVG is decorative; the visually-hidden label carries the meaning`,required:`always`},{name:`<span class="sr-only">…</span>`,meaning:`Accessible label rendered visually-hidden`,required:`always`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--wide`,children:[(0,i.jsxs)(`div`,{className:`st-spinner st-spinner--default st-spinner--sm`,role:`status`,children:[(0,i.jsxs)(`svg`,{className:`st-spinner__rotor`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{className:`st-spinner__track`,cx:`12`,cy:`12`,r:`10`,stroke:`currentColor`,strokeWidth:`3`}),(0,i.jsx)(`path`,{className:`st-spinner__arc`,d:`M22 12a10 10 0 0 0-10-10`,stroke:`currentColor`,strokeWidth:`3`,strokeLinecap:`round`})]}),(0,i.jsx)(`span`,{className:`cssapi-doc__sr-only`,children:`Loading`})]}),(0,i.jsxs)(`div`,{className:`st-spinner st-spinner--default st-spinner--md`,role:`status`,children:[(0,i.jsxs)(`svg`,{className:`st-spinner__rotor`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{className:`st-spinner__track`,cx:`12`,cy:`12`,r:`10`,stroke:`currentColor`,strokeWidth:`3`}),(0,i.jsx)(`path`,{className:`st-spinner__arc`,d:`M22 12a10 10 0 0 0-10-10`,stroke:`currentColor`,strokeWidth:`3`,strokeLinecap:`round`})]}),(0,i.jsx)(`span`,{className:`cssapi-doc__sr-only`,children:`Loading`})]}),(0,i.jsxs)(`div`,{className:`st-spinner st-spinner--default st-spinner--lg`,role:`status`,children:[(0,i.jsxs)(`svg`,{viewBox:`0 0 72 72`,fill:`none`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{className:`st-spinner__dot`,cx:`36`,cy:`36`,r:`2.6`}),(0,i.jsx)(`circle`,{className:`st-spinner__ripple-1`,cx:`36`,cy:`36`,r:`10`,stroke:`currentColor`,strokeWidth:`1.4`}),(0,i.jsx)(`circle`,{className:`st-spinner__ripple-2`,cx:`36`,cy:`36`,r:`10`,stroke:`currentColor`,strokeWidth:`1.2`})]}),(0,i.jsx)(`span`,{className:`cssapi-doc__sr-only`,children:`Loading`})]})]}),(0,i.jsx)(c,{children:`<!-- Default (rotating circle) — SVG carries the rotor + opacity stack -->
<div class="st-spinner st-spinner--default st-spinner--md" role="status">
  <svg class="st-spinner__rotor" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle class="st-spinner__track" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
    <path class="st-spinner__arc" d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" stroke-width="3" />
  </svg>
  <span class="sr-only">Loading</span>
</div>

<!-- Ripple (concentric pulsing rings) -->
<div class="st-spinner st-spinner--default st-spinner--md" role="status">
  <svg viewBox="0 0 72 72" fill="none" aria-hidden="true">
    <circle class="st-spinner__dot" cx="36" cy="36" r="2.6" />
    <circle class="st-spinner__ripple-1" cx="36" cy="36" r="10" stroke="currentColor" />
    <circle class="st-spinner__ripple-2" cx="36" cy="36" r="10" stroke="currentColor" />
  </svg>
  <span class="sr-only">Loading</span>
</div>

<!-- Modifier vocabulary -->
<!-- variant: --default | --inverted (use --inverted on saturated surfaces) -->
<!-- size   : --sm (16px) | --md (24px) | --lg (32px) -->

<!-- Sub-elements (default type) -->
<!-- __rotor : the SVG itself, rotates 360deg / 1s (replaces Tailwind animate-spin) -->
<!-- __track : background ring (opacity 0.25) -->
<!-- __arc   : moving arc (opacity 0.75) -->

<!-- Sub-elements (ripple type) -->
<!-- __dot       : central pulsing dot -->
<!-- __ripple-1  : outer ripple wave (no delay) -->
<!-- __ripple-2  : outer ripple wave (delayed by --st-spinner-ripple-delay) -->

<!-- Consumer-overridable timing (@theme-registered, ripple type only) -->
<!-- --st-spinner-duration        default 2.8s -->
<!-- --st-spinner-ripple-delay    default 1.1s -->

<!-- Default-type rotation is hardcoded 1s linear infinite. SVG sizing is
     handled by the .st-spinner > svg child selector — no Tailwind utility
     is required on the inner SVG. -->`})]}),(0,i.jsxs)(s,{id:`badge`,title:`Badge — .st-badge`,intro:`Status descriptor. Pattern B (tone × shape): five variants × three appearances, all written as double-class selectors so every combination shares the same specificity. Includes --icon-only modifier for square icon-only chips.`,attributes:[{name:`role`,meaning:`Set role="img" on icon-only badges so the aria-label is exposed (a bare div is role generic and drops the name)`,required:`when --icon-only`},{name:`aria-label`,meaning:`Required for icon-only badges (no visible text)`,required:`when --icon-only`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack`,children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--tight`,children:[(0,i.jsx)(`span`,{className:`cssapi-doc__col-narrow cssapi-doc__label`,children:`subtle`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--neutral st-badge--subtle st-badge--md`,children:`neutral`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--success st-badge--subtle st-badge--md`,children:`success`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--error st-badge--subtle st-badge--md`,children:`error`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--warning st-badge--subtle st-badge--md`,children:`warning`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--info st-badge--subtle st-badge--md`,children:`info`})]}),(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--tight`,children:[(0,i.jsx)(`span`,{className:`cssapi-doc__col-narrow cssapi-doc__label`,children:`solid`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--neutral st-badge--solid st-badge--md`,children:`neutral`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--success st-badge--solid st-badge--md`,children:`success`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--error st-badge--solid st-badge--md`,children:`error`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--warning st-badge--solid st-badge--md`,children:`warning`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--info st-badge--solid st-badge--md`,children:`info`})]}),(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--tight`,children:[(0,i.jsx)(`span`,{className:`cssapi-doc__col-narrow cssapi-doc__label`,children:`outline`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--neutral st-badge--outline st-badge--md`,children:`neutral`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--success st-badge--outline st-badge--md`,children:`success`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--error st-badge--outline st-badge--md`,children:`error`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--warning st-badge--outline st-badge--md`,children:`warning`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--info st-badge--outline st-badge--md`,children:`info`})]})]}),(0,i.jsx)(c,{children:`<!-- variant × appearance combination resolved by double-class selectors -->
<span class="st-badge st-badge--success st-badge--subtle st-badge--md">Saved</span>
<span class="st-badge st-badge--error st-badge--solid st-badge--md">Failed</span>
<span class="st-badge st-badge--info st-badge--outline st-badge--md">Beta</span>

<!-- Icon-only — square, padded; requires role="img" + aria-label -->
<span class="st-badge st-badge--success st-badge--subtle st-badge--md st-badge--icon-only"
      role="img" aria-label="Done">
  <svg aria-hidden="true">…</svg>
</span>

<!-- Modifier vocabulary -->
<!-- variant    : --neutral | --success | --error | --warning | --info -->
<!-- appearance : --subtle | --solid | --outline
                  (all three are first-class; emit alongside variant) -->
<!-- size       : --sm | --md | --lg -->
<!-- icon-only  : --icon-only (presence-only; square aspect ratio) -->`})]}),(0,i.jsxs)(s,{id:`callout`,title:`Callout — .st-callout`,intro:`Inline status block. Pattern B (tone × shape): five variants × two appearances. Sub-elements (__icon / __content / __title / __body / __action) sit directly under the block — layout (display: flex) is on .st-callout itself, with align-items auto-switching between center (single-content) and start (multi-line, via :has()). No default ARIA role — pass role="status" (polite) or role="alert" (assertive) for dynamic callouts.`,attributes:[{name:`role`,meaning:`"status" (polite) or "alert" (assertive) for dynamic callouts; omit for static`,required:`when-dynamic`},{name:`aria-hidden="true" (on icon SVG)`,meaning:`The icon is decorative; the title text carries the meaning`,required:`always (icon)`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack`,children:[(0,i.jsxs)(`div`,{className:`st-callout st-callout--info st-callout--subtle`,children:[(0,i.jsxs)(`svg`,{className:`st-callout__icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,i.jsx)(`path`,{d:`M12 16v-4`}),(0,i.jsx)(`path`,{d:`M12 8h.01`})]}),(0,i.jsxs)(`div`,{className:`st-callout__content`,children:[(0,i.jsx)(`div`,{className:`st-callout__title`,children:`Heads up`}),(0,i.jsx)(`div`,{className:`st-callout__body`,children:`Subtle appearance — tinted background, tone color text.`})]})]}),(0,i.jsxs)(`div`,{className:`st-callout st-callout--error st-callout--solid`,children:[(0,i.jsxs)(`svg`,{className:`st-callout__icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,i.jsx)(`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}),(0,i.jsx)(`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`})]}),(0,i.jsxs)(`div`,{className:`st-callout__content`,children:[(0,i.jsx)(`div`,{className:`st-callout__title`,children:`Failed`}),(0,i.jsx)(`div`,{className:`st-callout__body`,children:`Solid appearance — saturated fill, inverted foreground.`})]})]})]}),(0,i.jsx)(c,{children:`<!-- Layout is on .st-callout itself — sub-elements sit directly under it -->
<div class="st-callout st-callout--info st-callout--subtle">
  <svg class="st-callout__icon" aria-hidden="true">…</svg>
  <div class="st-callout__content">
    <div class="st-callout__title">Heads up</div>
    <div class="st-callout__body">…</div>
  </div>
</div>

<!-- Action sits below the body (in __content); close is a dedicated corner button -->
<div class="st-callout st-callout--warning st-callout--subtle">
  <svg class="st-callout__icon" aria-hidden="true">…</svg>
  <div class="st-callout__content">
    <div class="st-callout__title">Unsaved changes</div>
    <div class="st-callout__body">…</div>
    <div class="st-callout__action"><button>Save now</button></div>
  </div>
  <button type="button" class="st-callout__close" aria-label="Close">…</button>
</div>

<!-- Modifier vocabulary -->
<!-- variant    : --neutral | --success | --error | --warning | --info -->
<!-- appearance : --subtle | --solid
                  (both first-class; emit alongside variant) -->

<!-- Sub-elements -->
<!-- __icon    : variant icon wrapper (sizes itself to 20px square) -->
<!-- __content : title + body + action column (flex-col, fills remaining space) -->
<!-- __title   : bold heading -->
<!-- __body    : description content -->
<!-- __action  : action slot, below the body (align-self: flex-start) -->
<!-- __close   : dedicated bare close (X) button, top-right (NOT .st-btn) -->

<!-- Layout alignment is automatic:
       - title-only or body-only → align-items: center
       - title AND body present  → align-items: flex-start  (via :has()) -->`})]}),(0,i.jsxs)(s,{id:`button`,title:`Button — .st-btn`,intro:`Action element. Pattern A (single-axis role): six variants × three sizes plus the --icon-only modifier. Loading state is signalled by aria-busy='true' alongside disabled; CSS routes the cursor to wait and fades the content / spinner overlay sub-elements. The link variant uses a flat DOM (no overlay / content wrapper) and inherits font-size by default so a <a class='st-btn st-btn--link'> embedded in a paragraph follows the surrounding text.`,attributes:[{name:`type="button"`,meaning:`Avoid implicit form submission on <button>`,required:`when inside <form>`},{name:`aria-label`,meaning:`Required for icon-only buttons (no visible text)`,required:`when --icon-only`},{name:`aria-busy="true" + disabled`,meaning:`Loading state — CSS reveals the spinner overlay and switches cursor to wait`,required:`while loading`},{name:`aria-hidden on spinner overlay`,meaning:`Set on .st-btn__spinner-overlay when NOT loading (hide from a11y tree)`,required:`always (toggle inverse of loading)`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack`,children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--tight`,children:[(0,i.jsxs)(`button`,{type:`button`,className:`st-btn st-btn--primary st-btn--md`,children:[(0,i.jsx)(`span`,{className:`st-btn__spinner-overlay`,"aria-hidden":`true`}),(0,i.jsx)(`span`,{className:`st-btn__content`,children:`Primary`})]}),(0,i.jsxs)(`button`,{type:`button`,className:`st-btn st-btn--secondary st-btn--md`,children:[(0,i.jsx)(`span`,{className:`st-btn__spinner-overlay`,"aria-hidden":`true`}),(0,i.jsx)(`span`,{className:`st-btn__content`,children:`Secondary`})]}),(0,i.jsxs)(`button`,{type:`button`,className:`st-btn st-btn--tertiary st-btn--md`,children:[(0,i.jsx)(`span`,{className:`st-btn__spinner-overlay`,"aria-hidden":`true`}),(0,i.jsx)(`span`,{className:`st-btn__content`,children:`Tertiary`})]}),(0,i.jsxs)(`button`,{type:`button`,className:`st-btn st-btn--destructive st-btn--md`,children:[(0,i.jsx)(`span`,{className:`st-btn__spinner-overlay`,"aria-hidden":`true`}),(0,i.jsx)(`span`,{className:`st-btn__content`,children:`Destructive`})]})]}),(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--tight`,children:[(0,i.jsx)(`button`,{type:`button`,className:`st-btn st-btn--link st-btn--sm`,children:`Small link`}),(0,i.jsx)(`button`,{type:`button`,className:`st-btn st-btn--link st-btn--md`,children:`Medium link`}),(0,i.jsx)(`button`,{type:`button`,className:`st-btn st-btn--link st-btn--lg`,children:`Large link`})]})]}),(0,i.jsx)(c,{children:`<!-- Non-link variants — keep the __spinner-overlay + __content structure -->
<button type="button" class="st-btn st-btn--primary st-btn--md">
  <span class="st-btn__spinner-overlay" aria-hidden="true">
    <!-- Spinner SVG, only visible when host has aria-busy="true" -->
  </span>
  <span class="st-btn__content">Save</span>
</button>

<!-- Loading — set both aria-busy and disabled; remove aria-hidden from overlay -->
<button type="button" class="st-btn st-btn--primary st-btn--md"
        aria-busy="true" disabled>
  <span class="st-btn__spinner-overlay">…spinner…</span>
  <span class="st-btn__content">Saving</span>
</button>

<!-- Icon-only — add --icon-only and aria-label -->
<button type="button" class="st-btn st-btn--primary st-btn--md st-btn--icon-only"
        aria-label="Add">
  <span class="st-btn__spinner-overlay" aria-hidden="true"></span>
  <span class="st-btn__content"><svg aria-hidden="true">…</svg></span>
</button>

<!-- Link — flat DOM, no overlay / content wrapper. Size modifier only
     affects font-size; height + padding stay at zero / inherit. -->
<a href="/docs" class="st-btn st-btn--link st-btn--md">Docs</a>

<!-- Modifier vocabulary -->
<!-- variant   : --primary | --secondary | --tertiary | --inverted | --destructive | --link -->
<!-- size      : --sm | --md | --lg
                 (link uses these for font-size only; height/padding reset) -->
<!-- icon-only : --icon-only (presence-only; square aspect ratio) -->

<!-- Sub-elements (non-link variants only) -->
<!-- __spinner-overlay : absolute-positioned loading box (CSS shows on [aria-busy]) -->
<!-- __content         : inline-flex row holding icon + children (CSS fades on [aria-busy]) -->

<!-- State attributes -->
<!-- :disabled                       — standard disabled treatment -->
<!-- [aria-busy="true"]:disabled     — restores variant colour + cursor: wait -->`})]}),(0,i.jsxs)(s,{id:`checkbox`,title:`Checkbox — .st-checkbox + .st-checkbox-wrapper`,intro:`Two blocks: the wrapper carries the inline-flex layout for [checkbox] + <label>; the inner block is the Radix Root (the actual button). The label's font-size is derived from the inner checkbox's size modifier via :has(), so vanilla HTML consumers only set the size class on the checkbox itself.`,attributes:[{name:`role="checkbox"`,meaning:`Schatten renders Radix Root which already provides the role`,required:`always (Radix-provided)`},{name:`aria-checked`,meaning:`"true" / "false" / "mixed" (mixed for indeterminate)`,required:`always`},{name:`data-state`,meaning:`"checked" / "unchecked" / "indeterminate" — drives the indicator visibility`,required:`always`},{name:`aria-invalid="true"`,meaning:`Error state — CSS shifts border + bg-subtle + focus-ring`,required:`when in error`},{name:`<label for={id}>`,meaning:`Associates with the checkbox via id (the wrapper sees it)`,required:`when label present`}],children:[(0,i.jsx)(`div`,{className:`cssapi-doc__stack`,children:(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--wide`,children:[(0,i.jsxs)(`div`,{className:`st-checkbox-wrapper`,children:[(0,i.jsx)(`button`,{type:`button`,id:`doc-cb-1`,role:`checkbox`,"aria-checked":!1,"data-state":`unchecked`,className:`st-checkbox st-checkbox--md`,children:(0,i.jsx)(`span`,{className:`st-checkbox__indicator`,children:(0,i.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z`,fill:`currentColor`})})})}),(0,i.jsx)(`label`,{htmlFor:`doc-cb-1`,className:`st-checkbox-wrapper__label`,children:`Unchecked`})]}),(0,i.jsxs)(`div`,{className:`st-checkbox-wrapper`,children:[(0,i.jsx)(`button`,{type:`button`,id:`doc-cb-2`,role:`checkbox`,"aria-checked":!0,"data-state":`checked`,className:`st-checkbox st-checkbox--md`,children:(0,i.jsx)(`span`,{className:`st-checkbox__indicator`,children:(0,i.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z`,fill:`currentColor`})})})}),(0,i.jsx)(`label`,{htmlFor:`doc-cb-2`,className:`st-checkbox-wrapper__label`,children:`Checked`})]}),(0,i.jsxs)(`div`,{className:`st-checkbox-wrapper`,children:[(0,i.jsx)(`button`,{type:`button`,id:`doc-cb-3`,role:`checkbox`,"aria-checked":`mixed`,"data-state":`indeterminate`,className:`st-checkbox st-checkbox--md`,children:(0,i.jsx)(`span`,{className:`st-checkbox__indicator`,children:(0,i.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`M3 8H13`,stroke:`currentColor`,strokeWidth:`2.5`})})})}),(0,i.jsx)(`label`,{htmlFor:`doc-cb-3`,className:`st-checkbox-wrapper__label`,children:`Indeterminate`})]})]})}),(0,i.jsx)(c,{children:`<div class="st-checkbox-wrapper">
  <button type="button" id="terms"
          role="checkbox" aria-checked="false"
          data-state="unchecked"
          class="st-checkbox st-checkbox--md">
    <span class="st-checkbox__indicator">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="…" fill="currentColor" />
      </svg>
    </span>
  </button>
  <label for="terms" class="st-checkbox-wrapper__label">Accept terms</label>
</div>

<!-- Modifier vocabulary -->
<!-- size: --sm (16px) | --md (20px) | --lg (24px) -->

<!-- Sub-elements -->
<!-- .st-checkbox-wrapper          — outer flex container (label sizing derived via :has) -->
<!-- .st-checkbox-wrapper__label   — internal <label> -->
<!-- .st-checkbox__indicator       — absolute-positioned check / minus icon
                                      (hidden via CSS when [data-state="unchecked"]) -->

<!-- State attributes -->
<!-- [data-state]      — "checked" / "unchecked" / "indeterminate" -->
<!-- [aria-invalid]    — error styling -->
<!-- :disabled         — disabled tokens (wrapper :has() also picks this up) -->`})]}),(0,i.jsxs)(s,{id:`switch`,title:`Switch — .st-switch + .st-switch-wrapper`,intro:`On/off toggle. Same wrapper + block shape as Checkbox. The thumb's position and the check-icon's opacity are both driven by .st-switch[data-state='checked'] descendant selectors — no Tailwind 'group' utility on the JSX.`,attributes:[{name:`role="switch"`,meaning:`Radix Root provides the role`,required:`always (Radix-provided)`},{name:`aria-checked`,meaning:`"true" / "false" — switches are binary`,required:`always`},{name:`data-state`,meaning:`"checked" / "unchecked" — drives thumb position + check icon visibility`,required:`always`},{name:`aria-invalid="true"`,meaning:`Error state — CSS shifts border + bg + checked-state bg to error tokens`,required:`when in error`}],children:[(0,i.jsx)(`div`,{className:`cssapi-doc__stack`,children:(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--wide`,children:[(0,i.jsxs)(`div`,{className:`st-switch-wrapper`,children:[(0,i.jsxs)(`button`,{type:`button`,id:`doc-sw-1`,role:`switch`,"aria-checked":!1,"data-state":`unchecked`,className:`st-switch st-switch--md`,children:[(0,i.jsx)(`span`,{className:`st-switch__check`,children:(0,i.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z`,fill:`currentColor`})})}),(0,i.jsx)(`span`,{className:`st-switch__thumb`,"data-state":`unchecked`})]}),(0,i.jsx)(`label`,{htmlFor:`doc-sw-1`,className:`st-switch-wrapper__label`,children:`Off`})]}),(0,i.jsxs)(`div`,{className:`st-switch-wrapper`,children:[(0,i.jsxs)(`button`,{type:`button`,id:`doc-sw-2`,role:`switch`,"aria-checked":!0,"data-state":`checked`,className:`st-switch st-switch--md`,children:[(0,i.jsx)(`span`,{className:`st-switch__check`,children:(0,i.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z`,fill:`currentColor`})})}),(0,i.jsx)(`span`,{className:`st-switch__thumb`,"data-state":`checked`})]}),(0,i.jsx)(`label`,{htmlFor:`doc-sw-2`,className:`st-switch-wrapper__label`,children:`On`})]})]})}),(0,i.jsx)(c,{children:`<div class="st-switch-wrapper">
  <button type="button" id="notifications"
          role="switch" aria-checked="false"
          data-state="unchecked"
          class="st-switch st-switch--md">
    <span class="st-switch__check">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="…" fill="currentColor" />
      </svg>
    </span>
    <span class="st-switch__thumb" data-state="unchecked"></span>
  </button>
  <label for="notifications" class="st-switch-wrapper__label">Notifications</label>
</div>

<!-- Modifier vocabulary -->
<!-- size: --sm | --md | --lg (track width × height pairs) -->

<!-- Sub-elements -->
<!-- .st-switch-wrapper          — outer flex container (cursor: pointer) -->
<!-- .st-switch-wrapper__label   — internal <label> -->
<!-- .st-switch__thumb           — sliding circle (translate driven by parent [data-state]) -->
<!-- .st-switch__check           — checkmark icon (opacity driven by parent [data-state]) -->

<!-- State attributes -->
<!-- [data-state]      — "checked" / "unchecked" -->
<!-- [aria-invalid]    — error styling -->
<!-- :disabled         — disabled tokens -->`})]}),(0,i.jsxs)(s,{id:`input`,title:`Input — .st-input-wrapper + .st-input`,intro:`Single-line text input. Two blocks: the wrapper carries the flex row, border, background, focus ring, and the disabled / readOnly / error surfaces; the inner .st-input is just flex-1 with inherited font + color. State (aria-invalid / read-only / disabled) is read off the inner input via :has() — vanilla HTML consumers set the attributes on the <input> and the wrapper restyles automatically. Sub-elements .st-input__icon-left/right and .st-input__text-left/right inherit sizing from the wrapper size modifier.`,attributes:[{name:`<label for={id}>`,meaning:`Pairs with the inner input via id`,required:`when externally labelled`},{name:`aria-invalid="true"`,meaning:`Error state — wrapper recolors border + background via .st-input-wrapper:has(.st-input[aria-invalid="true"])`,required:`when in error`},{name:`readonly`,meaning:`Warm-tint readOnly surface; value still focusable`,required:`when display-only`},{name:`disabled`,meaning:`Disabled tokens; cursor flips to not-allowed`,required:`when not interactable`},{name:`aria-describedby`,meaning:`Links to description / error message id (Schatten <Field> auto-wires this)`,required:`when description present`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack cssapi-doc__col-form`,children:[(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{type:`text`,placeholder:`Default`,className:`st-input`,"aria-label":`doc-input-default`})}),(0,i.jsxs)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:[(0,i.jsx)(`span`,{className:`st-input__text-left`,children:`$`}),(0,i.jsx)(`input`,{type:`number`,placeholder:`0.00`,className:`st-input`,"aria-label":`doc-input-amount`}),(0,i.jsx)(`span`,{className:`st-input__text-right`,children:`USD`})]}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{type:`text`,placeholder:`Error`,className:`st-input`,"aria-invalid":`true`,"aria-label":`doc-input-error`})}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{type:`text`,defaultValue:`Read-only`,readOnly:!0,className:`st-input`,"aria-label":`doc-input-readonly`})}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{type:`text`,defaultValue:`Disabled`,disabled:!0,className:`st-input`,"aria-label":`doc-input-disabled`})})]}),(0,i.jsx)(c,{children:`<div class="st-input-wrapper st-input-wrapper--md">
  <input id="email" type="email" class="st-input" placeholder="you@example.com" />
</div>

<!-- With text adornments -->
<div class="st-input-wrapper st-input-wrapper--md">
  <span class="st-input__text-left">$</span>
  <input id="amount" type="number" class="st-input" placeholder="0.00" />
  <span class="st-input__text-right">USD</span>
</div>

<!-- With icon adornments — inline SVG carries the sub-element class -->
<div class="st-input-wrapper st-input-wrapper--md">
  <svg class="st-input__icon-left" aria-hidden="true">…</svg>
  <input id="search" type="search" class="st-input" placeholder="Search" />
</div>

<!-- Error state — wrapper restyles via :has() -->
<div class="st-input-wrapper st-input-wrapper--md">
  <input class="st-input" aria-invalid="true" />
</div>

<!-- Date input — JSX emits the .st-input--date derived modifier -->
<div class="st-input-wrapper st-input-wrapper--md">
  <input type="date" class="st-input st-input--date" />
</div>

<!-- Modifier vocabulary -->
<!-- wrapper size: --sm | --md | --lg (height + padding + gap + font) -->
<!-- input --date: presence-only; emit when type is one of
                   date / datetime-local / month / week / time -->

<!-- Sub-elements -->
<!-- .st-input-wrapper          outer flex container (focus ring via :has) -->
<!-- .st-input                  inner <input> (font/color inherit) -->
<!-- .st-input__icon-left/right leading/trailing decorative SVG -->
<!-- .st-input__text-left/right leading/trailing text span -->

<!-- State (all on the inner <input>) -->
<!-- [aria-invalid="true"] — error tokens -->
<!-- :read-only            — warm readOnly surface -->
<!-- :disabled             — disabled tokens (wins on source order) -->

<!-- NB: wrapper-click → focus-input is React-only ergonomics.
     Vanilla HTML consumers click the <input> itself. -->`})]}),(0,i.jsxs)(s,{id:`textarea`,title:`Textarea — .st-textarea`,intro:`Multi-line text input. Single-element primitive: all state (aria-invalid / read-only / disabled) lives on the same <textarea>, so precedence is plain CSS source order (default < error < readOnly < disabled). Same focus ring shape as Input / Checkbox / Switch.`,attributes:[{name:`<label for={id}>`,meaning:`Pairs with the textarea via id`,required:`when externally labelled`},{name:`aria-invalid="true"`,meaning:`Error state — border + bg-subtle + error focus ring`,required:`when in error`},{name:`readonly`,meaning:`Warm-tint readOnly surface`,required:`when display-only`},{name:`disabled`,meaning:`Disabled tokens; wins over readOnly + error on source order`,required:`when not interactable`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack cssapi-doc__col-form`,children:[(0,i.jsx)(`textarea`,{rows:3,placeholder:`Default`,className:`st-textarea st-textarea--md`,"aria-label":`doc-textarea-default`}),(0,i.jsx)(`textarea`,{rows:2,placeholder:`Error`,className:`st-textarea st-textarea--md`,"aria-invalid":`true`,"aria-label":`doc-textarea-error`}),(0,i.jsx)(`textarea`,{rows:2,defaultValue:`Read-only`,readOnly:!0,className:`st-textarea st-textarea--md`,"aria-label":`doc-textarea-readonly`}),(0,i.jsx)(`textarea`,{rows:2,defaultValue:`Disabled`,disabled:!0,className:`st-textarea st-textarea--md`,"aria-label":`doc-textarea-disabled`})]}),(0,i.jsx)(c,{children:`<textarea id="bio" rows="4" class="st-textarea st-textarea--md"
          placeholder="Tell us about yourself"></textarea>

<!-- Error -->
<textarea class="st-textarea st-textarea--md" aria-invalid="true"></textarea>

<!-- ReadOnly + error (readOnly wins visually via source order;
     aria-invalid still announces the error to AT) -->
<textarea class="st-textarea st-textarea--md" readonly aria-invalid="true">…</textarea>

<!-- Modifier vocabulary -->
<!-- size: --sm | --md | --lg (padding + font-size + line-height) -->

<!-- State (all on the <textarea> itself) -->
<!-- [aria-invalid="true"] — error tokens -->
<!-- :read-only            — warm readOnly surface -->
<!-- :disabled             — disabled tokens (wins on source order) -->`})]}),(0,i.jsxs)(s,{id:`radio`,title:`Radio — .st-radio-group + .st-radio-wrapper + .st-radio`,intro:`Single-select group. Three nested levels: the group root (Radix RadioGroup.Root), the per-item wrapper carrying the [radio] + <label> row, and the inner Radix RadioGroup.Item. Radix unmounts the indicator when unchecked, so vanilla HTML consumers omit the .st-radio__indicator element entirely for unchecked items (compare with Checkbox where the indicator is always in the tree).`,attributes:[{name:`role="radiogroup" (on the group root)`,meaning:`Radix RadioGroup.Root provides the role`,required:`always (Radix-provided)`},{name:`role="radio"`,meaning:`Radix RadioGroup.Item provides the role`,required:`always (Radix-provided)`},{name:`aria-checked`,meaning:`"true" or "false" — radios are binary within the group`,required:`always`},{name:`data-state`,meaning:`"checked" / "unchecked" — drives indicator presence`,required:`always`},{name:`aria-invalid="true"`,meaning:`Error state — border + bg-subtle + focus-ring re-colour`,required:`when in error`},{name:`<label for={id}>`,meaning:`Associates with the radio via id (the wrapper sees it)`,required:`when label present`}],children:[(0,i.jsx)(`div`,{className:`cssapi-doc__stack`,children:(0,i.jsxs)(`div`,{role:`radiogroup`,className:`st-radio-group`,children:[(0,i.jsxs)(`div`,{className:`st-radio-wrapper`,children:[(0,i.jsx)(`button`,{type:`button`,id:`doc-radio-a`,role:`radio`,"aria-checked":!1,"data-state":`unchecked`,className:`st-radio st-radio--md`}),(0,i.jsx)(`label`,{htmlFor:`doc-radio-a`,className:`st-radio-wrapper__label`,children:`Option A`})]}),(0,i.jsxs)(`div`,{className:`st-radio-wrapper`,children:[(0,i.jsx)(`button`,{type:`button`,id:`doc-radio-b`,role:`radio`,"aria-checked":!0,"data-state":`checked`,className:`st-radio st-radio--md`,children:(0,i.jsx)(`span`,{className:`st-radio__indicator`,children:(0,i.jsx)(`span`,{className:`st-radio__dot`})})}),(0,i.jsx)(`label`,{htmlFor:`doc-radio-b`,className:`st-radio-wrapper__label`,children:`Option B (selected)`})]}),(0,i.jsxs)(`div`,{className:`st-radio-wrapper`,children:[(0,i.jsx)(`button`,{type:`button`,id:`doc-radio-c`,role:`radio`,"aria-checked":!1,"data-state":`unchecked`,disabled:!0,className:`st-radio st-radio--md`}),(0,i.jsx)(`label`,{htmlFor:`doc-radio-c`,className:`st-radio-wrapper__label`,children:`Option C (disabled)`})]})]})}),(0,i.jsx)(c,{children:`<div role="radiogroup" class="st-radio-group">
  <div class="st-radio-wrapper">
    <button type="button" id="r-a"
            role="radio" aria-checked="false"
            data-state="unchecked"
            class="st-radio st-radio--md"></button>
    <label for="r-a" class="st-radio-wrapper__label">Option A</label>
  </div>
  <div class="st-radio-wrapper">
    <button type="button" id="r-b"
            role="radio" aria-checked="true"
            data-state="checked"
            class="st-radio st-radio--md">
      <!-- Radix unmounts this in unchecked state — omit it for unchecked items -->
      <span class="st-radio__indicator">
        <span class="st-radio__dot"></span>
      </span>
    </button>
    <label for="r-b" class="st-radio-wrapper__label">Option B</label>
  </div>
</div>

<!-- Modifier vocabulary -->
<!-- radio size: --sm (16px) | --md (20px) | --lg (24px)
                 (label sizing + dot sizing both derive via :has()) -->

<!-- Sub-elements -->
<!-- .st-radio-group           group root (flex-col gap-2; consumer
                                 className wins for horizontal layouts) -->
<!-- .st-radio-wrapper         per-item flex row -->
<!-- .st-radio-wrapper__label  internal <label> -->
<!-- .st-radio__indicator      absolute-positioned centring wrapper
                                 (omit when unchecked — Radix unmounts it) -->
<!-- .st-radio__dot            inner filled circle (background: currentColor) -->

<!-- State attributes -->
<!-- [data-state]      "checked" / "unchecked" — drives indicator presence -->
<!-- [aria-invalid]    error styling -->
<!-- :disabled         disabled tokens (wrapper :has() recolours label too) -->`})]}),(0,i.jsxs)(s,{id:`toast`,title:`Toast — .st-toast`,intro:`Transient notification rendered by Sonner via toast.custom(), so the body markup is Schatten's — same .st-toast structure as Callout, with a real lv1 Button for the action / close. The .st-toast block uses Pattern B (tone × shape) double-class selectors. Sonner owns the wrapper, viewport positioning, stacking, swipe, enter/exit animation, and auto-dismiss (no .st-toaster class, no [data-state] / [data-swipe] hooks since #318). Vanilla HTML consumers get the visual shell only; the toast() / <Toaster> JS is required for any behavior (區分 D — JS 必須).`,attributes:[{name:`aria-live`,meaning:`Announcement politeness — in the React path Sonner provides a dedicated live region; a vanilla consumer pairs role="status"/"alert" + aria-live on the toast`,required:`vanilla only`},{name:`aria-label`,meaning:`On the close / action Button (Schatten sets "Close" on the close Button)`,required:`always`}],children:[(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--sm st-text--muted mb-3`,children:`The toaster renders fixed-positioned against the viewport, so an inline live preview here would visually overlap the rest of the reference page. See Components/lv1/Toast for the rendered behaviour; the snippet below is the markup contract.`}),(0,i.jsx)(c,{children:`<!-- Schatten renders this via toast.custom() — same shape as Callout -->
<div class="st-toast st-toast--success st-toast--subtle">
  <svg class="st-toast__icon" aria-hidden="true">…</svg>
  <div class="st-toast__content">
    <div class="st-toast__title">Saved</div>
    <div class="st-toast__description">…</div>
    <!-- action (when present) sits below the description -->
    <button class="st-btn st-btn--tertiary st-btn--sm st-toast__action">Undo</button>
  </div>
  <!-- otherwise a dedicated corner close button — action XOR close -->
  <button type="button" class="st-toast__close" aria-label="Close">…</button>
</div>

<!-- Modifier vocabulary -->
<!-- .st-toast variant (tone, Pattern B axis 1):
       --neutral | --success | --error | --warning | --info -->
<!-- .st-toast appearance (shape, Pattern B axis 2):
       --subtle | --solid -->

<!-- Position is a <Toaster position> prop (→ Sonner), NOT a CSS class.
     There is no .st-toaster--* viewport class since #318. -->

<!-- Sub-elements (mirror Callout) -->
<!-- .st-toast__icon         variant icon / loading spinner (20px) -->
<!-- .st-toast__content      title + description + action column (min-w-0, flex-col) -->
<!-- .st-toast__action       action <Button>, below the description (align-self: flex-start) -->
<!-- .st-toast__close        dedicated bare close (X) button, top-right (NOT .st-btn) -->
<!-- .st-toast__title        bold heading -->
<!-- .st-toast__description  optional body; with a title, triggers icon-top
                             alignment via :has(title):has(description) -->

<!-- Loading: Toast.tsx renders a <Spinner class="st-toast__icon"> in place
     of the variant icon; there is no .st-toast--loading class. -->

<!-- Sonner owns positioning / stacking / swipe / enter-exit / auto-dismiss.
     Vanilla HTML gets the visual shell only. -->`})]}),(0,i.jsxs)(s,{id:`dialog`,title:`Dialog — .st-dialog__*`,intro:`Modal overlay + content panel mounted into a portal. Dialog has no .st-dialog block root: Radix's Root emits no DOM, and Overlay + Content are sibling portal children. The 12 sub-element classes below are the SSOT. Vanilla HTML consumers DO NOT get Radix's focus trap, ESC dismissal, or aria-* auto-wiring — those must be implemented separately if needed.`,attributes:[{name:`role="dialog"`,meaning:`Identifies the content panel as a dialog`,required:`always (vanilla)`},{name:`aria-modal="true"`,meaning:`Tells assistive tech the dialog blocks the rest of the page`,required:`always (vanilla)`},{name:`aria-labelledby`,meaning:`Points at the .st-dialog__title id`,required:`always (vanilla)`},{name:`aria-describedby`,meaning:`Points at the .st-dialog__description id (when present)`,required:`when description is rendered`},{name:`aria-label`,meaning:`On the close button`,required:`always`}],children:[(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--sm st-text--muted mb-3`,children:`The dialog renders fixed-positioned at the viewport center. The static reference below shows the markup; in production the overlay covers the page and the content sits on top.`}),(0,i.jsx)(c,{children:`<!-- DialogPrimitive.Root: no DOM output in React.
     For vanilla HTML, write the overlay + content as portal children. -->
<div class="st-dialog__overlay"></div>
<div class="st-dialog__content"
     role="dialog"
     aria-modal="true"
     aria-labelledby="dialog-title"
     aria-describedby="dialog-desc">
  <div class="st-dialog__header">
    <h2 id="dialog-title" class="st-dialog__title">Confirm action</h2>
    <p  id="dialog-desc"  class="st-dialog__description">
      Are you sure you want to proceed?
    </p>
  </div>
  <div class="st-dialog__body">
    <p>Optional body content. Long content scrolls inside the
       cap-height of the dialog frame.</p>
  </div>
  <div class="st-dialog__footer">
    <!-- Write the React DOM order (action first, so it is the first
         tabbable). The footer sub-element classes recover the visual
         order: stacked on mobile, "Delete … Cancel Confirm" from sm+.
         Cancel / sub-action (+ its separator) are optional. -->
    <button type="button"
            class="st-btn st-btn--primary st-btn--md st-dialog__action">Confirm</button>
    <button type="button"
            class="st-btn st-btn--secondary st-btn--md st-dialog__cancel">Cancel</button>
    <div class="st-separator st-separator--horizontal st-dialog__separator"
         aria-hidden="true"></div>
    <button type="button"
            class="st-btn st-btn--tertiary st-btn--md st-dialog__sub-action">Delete</button>
  </div>
  <div class="st-dialog__close">
    <button type="button"
            class="st-btn st-btn--tertiary st-btn--sm st-btn--icon-only"
            aria-label="Close">
      <svg aria-hidden="true">…</svg>
    </button>
  </div>
</div>

<!-- Sub-elements -->
<!-- .st-dialog__overlay      fixed-inset dim layer (z-modal-backdrop) -->
<!-- .st-dialog__content      fixed center-stage panel (z-modal) -->
<!-- .st-dialog__header       title + description block; reserves
                              padding-right for the close button -->
<!-- .st-dialog__title        Radix Title (h2 by default) -->
<!-- .st-dialog__description  Radix Description (optional, but
                              required by aria-describedby) -->
<!-- .st-dialog__body         children scroll region — capped height,
                              overflow-y-auto inside the frame -->
<!-- .st-dialog__footer       flex container; column on mobile, row on
                              sm+ -->
<!-- .st-dialog__action       footer action button; rightmost on sm+ -->
<!-- .st-dialog__cancel       footer cancel button; left of action on sm+ -->
<!-- .st-dialog__separator    rule above the sub-action; mobile only -->
<!-- .st-dialog__sub-action   footer sub-action button; pushed to the
                              left edge on sm+ -->
<!-- .st-dialog__close        absolute-positioned wrapper for the
                              close ✕ button (top-right) -->

<!-- State attributes (set by Radix in the React path; vanilla HTML
     consumers do NOT get the enter / exit animation) -->
<!-- [data-state="open"|"closed"]  on overlay AND content — drives the
                                    fade-in / fade-out keyframes -->

<!-- Consumer-overridable timing (public motion tokens, overlay tier) -->
<!-- open  uses --motion-overlay-enter + --motion-ease-enter   default 200ms -->
<!-- close uses --motion-overlay-exit  + --motion-ease-exit    default 150ms -->`})]}),(0,i.jsxs)(s,{id:`field`,title:`Field — .st-field`,intro:`Layout + a11y wrapper around a single form input. Stacks label / description / children / error vertically and pairs the external <label htmlFor> with the input id. Vanilla HTML consumers wire htmlFor / id / aria-describedby manually — the framework-agnostic CSS does not auto-wire ARIA.`,attributes:[{name:`htmlFor (label) + id (input)`,meaning:`Pairs the external label with the form control`,required:`always when label is present`},{name:`aria-describedby`,meaning:`Links the input to the description / error message id`,required:`when description or error is present`},{name:`aria-invalid="true"`,meaning:`Set on the inner input to drive the error visual (NOT on the .st-field root)`,required:`when the value is invalid`},{name:`data-error="true"`,meaning:`Observability hook on .st-field root — does NOT drive built-in visuals; consumers may attach external styling to it`,required:`optional (mirror of aria-invalid for external observability)`},{name:`data-disabled="true"`,meaning:`Set on .st-field root when the field is disabled`,required:`optional`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__col-form cssapi-doc__stack`,children:[(0,i.jsxs)(`div`,{className:`st-field`,children:[(0,i.jsx)(`div`,{className:`st-field__label-row`,children:(0,i.jsx)(`label`,{htmlFor:`cssapi-field-email`,className:`st-field__label`,children:`Email`})}),(0,i.jsx)(`div`,{id:`cssapi-field-email-desc`,className:`st-field__description`,children:`We never share your email`}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{id:`cssapi-field-email`,type:`email`,className:`st-input`,defaultValue:`user@example.com`,"aria-describedby":`cssapi-field-email-desc`})})]}),(0,i.jsxs)(`div`,{className:`st-field`,"data-error":`true`,children:[(0,i.jsx)(`div`,{className:`st-field__label-row`,children:(0,i.jsxs)(`label`,{htmlFor:`cssapi-field-name`,className:`st-field__label`,children:[`Name`,(0,i.jsx)(`span`,{className:`st-field__required-marker`,children:`*`})]})}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{id:`cssapi-field-name`,className:`st-input`,required:!0,"aria-invalid":`true`,"aria-describedby":`cssapi-field-name-error`})}),(0,i.jsx)(`p`,{id:`cssapi-field-name-error`,className:`st-field__error`,children:`Name is required`})]}),(0,i.jsxs)(`div`,{className:`st-field`,children:[(0,i.jsxs)(`div`,{className:`st-field__label-row`,children:[(0,i.jsx)(`label`,{htmlFor:`cssapi-field-phone`,className:`st-field__label`,children:`Phone`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--neutral st-badge--subtle st-badge--sm st-field__optional-badge`,"aria-hidden":`true`,children:`Optional`})]}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{id:`cssapi-field-phone`,type:`tel`,className:`st-input`})})]}),(0,i.jsxs)(`div`,{className:`st-field`,children:[(0,i.jsxs)(`div`,{className:`st-field__label-row`,children:[(0,i.jsx)(`label`,{htmlFor:`cssapi-field-contact`,className:`st-field__label`,children:`Email`}),(0,i.jsx)(`div`,{className:`st-badge st-badge--error st-badge--subtle st-badge--sm st-field__required-badge`,"aria-hidden":`true`,children:`Required`})]}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{id:`cssapi-field-contact`,type:`email`,className:`st-input`,"aria-required":`true`})})]})]}),(0,i.jsx)(c,{children:`<!-- Basic field (label + description + input) -->
<div class="st-field">
  <div class="st-field__label-row">
    <label for="email" class="st-field__label">Email</label>
  </div>
  <div id="email-desc" class="st-field__description">
    We never share your email
  </div>
  <div class="st-input-wrapper st-input-wrapper--md">
    <input id="email" type="email" class="st-input"
           aria-describedby="email-desc">
  </div>
</div>

<!-- Required + error -->
<div class="st-field" data-error="true">
  <div class="st-field__label-row">
    <label for="name" class="st-field__label">
      Name<span class="st-field__required-marker">*</span>
    </label>
  </div>
  <div class="st-input-wrapper st-input-wrapper--md">
    <input id="name" class="st-input" required
           aria-invalid="true" aria-describedby="name-error">
  </div>
  <p id="name-error" class="st-field__error">Name is required</p>
</div>

<!-- Required badge (instead of the *) and optional badge: a Badge in the
     label row, outside the <label>, aria-hidden. Wire aria-required yourself.
     Use ONE convention per form: mark the required fields or the optional
     ones, never both. Needs the Badge CSS too (css/badge). -->
<div class="st-field">
  <div class="st-field__label-row">
    <label for="contact" class="st-field__label">Email</label>
    <div class="st-badge st-badge--error st-badge--subtle st-badge--sm st-field__required-badge"
         aria-hidden="true">Required</div>
  </div>
  <div class="st-input-wrapper st-input-wrapper--md">
    <input id="contact" type="email" class="st-input" aria-required="true">
  </div>
</div>
<div class="st-field">
  <div class="st-field__label-row">
    <label for="phone" class="st-field__label">Phone</label>
    <div class="st-badge st-badge--neutral st-badge--subtle st-badge--sm st-field__optional-badge"
         aria-hidden="true">Optional</div>
  </div>
  <div class="st-input-wrapper st-input-wrapper--md">
    <input id="phone" type="tel" class="st-input">
  </div>
</div>

<!-- Modifier vocabulary (derived from props in React; emit alongside .st-field) -->
<!-- flex grow:    --grow | --grow-0 -->
<!-- flex shrink:  --shrink | --shrink-0 -->
<!-- flex basis:   inline style="flex-basis: 12rem" (CSS values are arbitrary) -->

<!-- Sub-elements -->
<!-- .st-field__label-row       label + optional tooltip info icon  -->
<!-- .st-field__label           the <label htmlFor> for the input    -->
<!-- .st-field__required-marker the * span next to the label (part of the name) -->
<!-- .st-field__required-badge  red Badge replacing the * (aria-hidden)   -->
<!-- .st-field__optional-badge  neutral Badge for optional fields (aria-hidden) -->
<!-- .st-field__info            tooltip info icon (Lucide Info)      -->
<!-- .st-field__description     description <div>, linked by
                                aria-describedby (not a <label>) -->
<!-- .st-field__error           error <p> below the input            -->`})]}),(0,i.jsxs)(s,{id:`fieldset`,title:`FieldSet — .st-fieldset`,intro:`Group wrapper around multiple Field instances. Uses native <fieldset> + <legend> so disabling the fieldset cascades to every form control inside. Direction (column / row) and wrap layout live on the inner .st-fieldset__children wrapper.`,attributes:[{name:`aria-describedby`,meaning:`Links the fieldset to its description / error message ids`,required:`when description or error is present`},{name:`aria-invalid="true"`,meaning:`Set on the root <fieldset> when the group has an error`,required:`when isError is true`},{name:`disabled`,meaning:`Native <fieldset disabled> — browser cascades to every descendant form control automatically`,required:`when the group is disabled`},{name:`data-error="true" / data-disabled="true"`,meaning:`Observability hooks mirroring aria-invalid / disabled`,required:`optional`}],children:[(0,i.jsxs)(`fieldset`,{className:`st-fieldset`,"aria-describedby":`cssapi-fs-desc`,children:[(0,i.jsx)(`legend`,{className:`st-fieldset__legend`,children:`Personal Info`}),(0,i.jsx)(`p`,{id:`cssapi-fs-desc`,className:`st-fieldset__description`,children:`Optional details`}),(0,i.jsxs)(`div`,{className:`st-fieldset__children`,children:[(0,i.jsxs)(`div`,{className:`st-field`,children:[(0,i.jsx)(`div`,{className:`st-field__label-row`,children:(0,i.jsx)(`label`,{htmlFor:`cssapi-fs-first`,className:`st-field__label`,children:`First name`})}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{id:`cssapi-fs-first`,className:`st-input`})})]}),(0,i.jsxs)(`div`,{className:`st-field`,children:[(0,i.jsx)(`div`,{className:`st-field__label-row`,children:(0,i.jsx)(`label`,{htmlFor:`cssapi-fs-last`,className:`st-field__label`,children:`Last name`})}),(0,i.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,i.jsx)(`input`,{id:`cssapi-fs-last`,className:`st-input`})})]})]})]}),(0,i.jsx)(c,{children:`<fieldset class="st-fieldset" aria-describedby="fs-desc">
  <legend class="st-fieldset__legend">Personal Info</legend>
  <p id="fs-desc" class="st-fieldset__description">Optional details</p>
  <div class="st-fieldset__children">
    <div class="st-field"> … </div>
    <div class="st-field"> … </div>
  </div>
  <!-- optional group-level error message -->
  <p id="fs-error" class="st-fieldset__error">Address is required</p>
</fieldset>

<!-- Modifier vocabulary (on .st-fieldset__children, not the root) -->
<!-- direction:  --row     (default = column, no modifier emitted) -->
<!-- wrap:       --wrap                                            -->

<!-- Structural CSS -->
<!-- The 1rem margin-top between header (legend or description) and
     children is driven by :has(> .st-fieldset__legend) /
     :has(> .st-fieldset__description) selectors — header presence is
     determined by the DOM shape itself. No "hasHeader" class is needed
     on the root. -->

<!-- Sub-elements -->
<!-- .st-fieldset__legend       the <legend> (HTML-mandated first child) -->
<!-- .st-fieldset__description  description <p> below the legend         -->
<!-- .st-fieldset__children     inner <div> flex container with the
                                actual fields                            -->
<!-- .st-fieldset__error        group-level error <p>                    -->`})]}),(0,i.jsxs)(s,{id:`card`,title:`Card — .st-card`,intro:`Surface container. Out-of-pattern single axis: variant toggles the background — --filled (surface fill + --shadow-card) vs --plain (transparent, border only). The bare .st-card is a layout shell with no fill or shadow, so always pair it with --filled or --plain (with no modifier it degrades to the plain look). Sub-elements (__header / __title / __description / __content / __footer) sit directly under the block; region padding is per-region, with a :first-child rule restoring top padding when content or footer leads.`,children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__row`,children:[(0,i.jsxs)(`div`,{className:`st-card st-card--filled`,style:{width:`13rem`},children:[(0,i.jsxs)(`div`,{className:`st-card__header`,children:[(0,i.jsx)(`div`,{className:`st-card__title`,children:`Filled`}),(0,i.jsx)(`div`,{className:`st-card__description`,children:`surface + shadow`})]}),(0,i.jsx)(`div`,{className:`st-card__content`,children:`Raised card.`})]}),(0,i.jsxs)(`div`,{className:`st-card st-card--plain`,style:{width:`13rem`},children:[(0,i.jsxs)(`div`,{className:`st-card__header`,children:[(0,i.jsx)(`div`,{className:`st-card__title`,children:`Plain`}),(0,i.jsx)(`div`,{className:`st-card__description`,children:`transparent, border only`})]}),(0,i.jsx)(`div`,{className:`st-card__content`,children:`Surface shows through.`})]})]}),(0,i.jsx)(c,{children:`<!-- variant toggles the background; always pair .st-card with a modifier -->
<div class="st-card st-card--filled">
  <div class="st-card__header">
    <div class="st-card__title">Title</div>
    <div class="st-card__description">Description</div>
  </div>
  <div class="st-card__content">…</div>
  <div class="st-card__footer">…</div>
</div>

<!-- Modifier vocabulary -->
<!-- variant: --filled (default; surface + --shadow-card) | --plain (transparent) -->
<!-- bare .st-card has no fill / shadow — degrades to the plain look -->

<!-- Sub-elements: __header / __title / __description / __content / __footer -->`})]}),(0,i.jsx)(s,{id:`combobox`,title:`Combobox — .st-combobox`,intro:`Single-select dropdown with a search field inside the panel. The class API covers the static shape only: filtering, the highlighted option and positioning need JS. Compound block with no root element. The trigger has a --sm / --md / --lg size axis and the same state hooks as Select: [aria-invalid], :disabled, [data-state]. Options use [aria-selected], [data-highlighted] and [data-disabled].`,children:(0,i.jsx)(c,{children:`<button class="st-combobox__trigger st-combobox__trigger--md" role="combobox"
        aria-label="Fruit" aria-expanded="true" aria-haspopup="dialog">
  <span class="st-combobox__value">Apple</span>
  <svg class="st-combobox__icon" aria-hidden="true">…</svg>
</button>
<div class="st-combobox__content" role="dialog" aria-label="Fruit">
  <div class="st-combobox__search">
    <svg class="st-combobox__search-icon" aria-hidden="true">…</svg>
    <input class="st-combobox__input" type="search" aria-label="Search" />
  </div>
  <div class="st-combobox__list" role="listbox" aria-label="Fruit">
    <div class="st-combobox__item" role="option" aria-selected="true">
      <span class="st-combobox__item-indicator">…</span>
      <span class="st-combobox__item-text">Apple</span>
    </div>
  </div>
  <div class="st-combobox__empty" role="status"></div>
</div>

<!-- Sub-elements: __value / __icon / __search / __search-icon / __input / __list /
     __empty / __group / __label / __item-indicator / __item-text / __separator /
     __native-input -->`})}),(0,i.jsxs)(s,{id:`datecalendar`,title:`DateCalendar — .st-date-calendar`,intro:`Month grid shared by DateCalendar and DateRangeCalendar. The class API covers the static shape only: navigation, selection and the roving tabindex need JS. Out of pattern, with no size axis. State is attribute-driven and lives on the cell: [aria-selected], [aria-disabled], [data-outside], and for a range [data-range-start] / [data-range-end] / [data-range-middle]. Today is [aria-current="date"] on __day. Add .st-date-range-calendar next to .st-date-calendar to lay several months side by side. Name the grid with aria-labelledby pointing at __caption, and keep aria-live on the caption so a month change is announced.`,children:[(0,i.jsx)(`div`,{className:`cssapi-doc__row`,children:(0,i.jsx)(n,{"aria-label":`Stay`,today:`2026-10-24`,defaultValue:{from:`2026-10-13`,to:`2026-10-22`}})}),(0,i.jsx)(c,{children:`<div class="st-date-calendar" role="group" aria-label="Check-in">
  <div class="st-date-calendar__months">
    <div class="st-date-calendar__month">
      <div class="st-date-calendar__header">
        <button class="st-date-calendar__nav st-date-calendar__nav--previous" aria-label="Previous month">…</button>
        <div class="st-date-calendar__caption" id="caption" aria-live="polite">October 2026</div>
        <button class="st-date-calendar__nav st-date-calendar__nav--next" aria-label="Next month">…</button>
      </div>
      <table class="st-date-calendar__grid" role="grid" aria-labelledby="caption">
        <thead><tr><th class="st-date-calendar__weekday" scope="col">Sun</th>…</tr></thead>
        <tbody>
          <tr>
            <td class="st-date-calendar__cell" role="gridcell" aria-selected="true">
              <button class="st-date-calendar__day" aria-label="October 20, 2026">20</button>
            </td>
            …
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- Sub-elements: __months / __month / __header / __nav / __nav-icon / __caption /
     __selects / __select / __grid / __weekday / __cell / __day -->
<!-- Modifiers: __nav--previous / __nav--next / __caption--hidden -->`})]}),(0,i.jsxs)(s,{id:`table`,title:`Table — .st-table`,intro:`Presentational-only data table (no sort / filter / pagination logic — compose a headless layer on top). Out of pattern: three orthogonal boolean treatments (--striped / --bordered / --hoverable) plus a --sm / --md / --lg density axis, all root modifiers that reach cells via descendant selectors. Cells carry their own align modifier (__cell--start / --center / --end, same for __head). Selection is a state attribute, not a class: .st-table__row[data-state="selected"]. The table renders inside a .st-table-scroll container for horizontal overflow. Name the table with a __caption (or aria-label).`,children:[(0,i.jsx)(`div`,{className:`cssapi-doc__row`,children:(0,i.jsx)(`div`,{className:`st-table-scroll`,style:{width:`20rem`},children:(0,i.jsxs)(`table`,{className:`st-table st-table--md st-table--striped st-table--bordered`,children:[(0,i.jsx)(`caption`,{className:`st-table__caption`,children:`Team members`}),(0,i.jsx)(`thead`,{className:`st-table__header`,children:(0,i.jsxs)(`tr`,{className:`st-table__row`,children:[(0,i.jsx)(`th`,{className:`st-table__head st-table__head--start`,children:`Name`}),(0,i.jsx)(`th`,{className:`st-table__head st-table__head--end`,children:`Role`})]})}),(0,i.jsxs)(`tbody`,{className:`st-table__body`,children:[(0,i.jsxs)(`tr`,{className:`st-table__row`,children:[(0,i.jsx)(`td`,{className:`st-table__cell st-table__cell--start`,children:`Taro Tanaka`}),(0,i.jsx)(`td`,{className:`st-table__cell st-table__cell--end`,children:`Admin`})]}),(0,i.jsxs)(`tr`,{className:`st-table__row`,"data-state":`selected`,children:[(0,i.jsx)(`td`,{className:`st-table__cell st-table__cell--start`,children:`Hanako Sato`}),(0,i.jsx)(`td`,{className:`st-table__cell st-table__cell--end`,children:`Editor`})]})]})]})})}),(0,i.jsx)(c,{children:`<!-- Treatments are orthogonal root modifiers; cells get an align modifier -->
<div class="st-table-scroll">
  <table class="st-table st-table--md st-table--striped st-table--bordered">
    <caption class="st-table__caption">Team members</caption>
    <thead class="st-table__header">
      <tr class="st-table__row">
        <th class="st-table__head st-table__head--start">Name</th>
        <th class="st-table__head st-table__head--end">Role</th>
      </tr>
    </thead>
    <tbody class="st-table__body">
      <tr class="st-table__row">
        <td class="st-table__cell st-table__cell--start">Taro Tanaka</td>
        <td class="st-table__cell st-table__cell--end">Admin</td>
      </tr>
      <!-- selection is a state attribute, not a class -->
      <tr class="st-table__row" data-state="selected">
        <td class="st-table__cell st-table__cell--start">Hanako Sato</td>
        <td class="st-table__cell st-table__cell--end">Editor</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- Modifier vocabulary -->
<!-- density:  --sm | --md (default) | --lg -->
<!-- treatment (orthogonal booleans): --striped, --bordered, --hoverable -->
<!-- cell align: __cell--start (default) | --center | --end (same for __head) -->`})]}),(0,i.jsxs)(s,{id:`avatar`,title:`Avatar — .st-avatar`,intro:`User's profile image with an initials fallback. One size axis (--sm / --md / --lg → 32 / 40 / 48px); the image→fallback swap is JS-driven (Radix), so vanilla HTML renders a static avatar. Fixed circle. The fallback font-size tracks the root size via a descendant rule, so a vanilla consumer writes only the root --size modifier. An optional presence dot (.st-avatar__status) takes its state from [data-status]; each state has its own shape (filled / notched / barred / hollow), so colour is not the only signal.`,attributes:[{name:`alt="…"`,meaning:`Accessible name for the image; use alt="" when the avatar is decorative`,required:`recommended`},{name:`data-status="online | away | busy | offline"`,meaning:`On .st-avatar__status: which presence the dot shows. Also set role="img" and aria-label on the dot — it carries no text`,required:`when a dot is shown`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__row`,children:[(0,i.jsx)(`span`,{className:`st-avatar st-avatar--sm`,children:(0,i.jsx)(`span`,{className:`st-avatar__fallback`,children:`JD`})}),(0,i.jsx)(`span`,{className:`st-avatar st-avatar--md`,children:(0,i.jsx)(`span`,{className:`st-avatar__fallback`,children:`AB`})}),(0,i.jsx)(`span`,{className:`st-avatar st-avatar--lg`,children:(0,i.jsx)(`span`,{className:`st-avatar__fallback`,children:`CD`})})]}),(0,i.jsxs)(`div`,{className:`cssapi-doc__row`,children:[(0,i.jsxs)(`span`,{className:`st-avatar st-avatar--md`,children:[(0,i.jsx)(`span`,{className:`st-avatar__fallback`,children:`JD`}),(0,i.jsx)(`span`,{className:`st-avatar__status`,"data-status":`online`,role:`img`,"aria-label":`Online`})]}),(0,i.jsxs)(`span`,{className:`st-avatar st-avatar--md`,children:[(0,i.jsx)(`span`,{className:`st-avatar__fallback`,children:`JD`}),(0,i.jsx)(`span`,{className:`st-avatar__status`,"data-status":`away`,role:`img`,"aria-label":`Away`})]}),(0,i.jsxs)(`span`,{className:`st-avatar st-avatar--md`,children:[(0,i.jsx)(`span`,{className:`st-avatar__fallback`,children:`JD`}),(0,i.jsx)(`span`,{className:`st-avatar__status`,"data-status":`busy`,role:`img`,"aria-label":`Busy`})]}),(0,i.jsxs)(`span`,{className:`st-avatar st-avatar--md`,children:[(0,i.jsx)(`span`,{className:`st-avatar__fallback`,children:`JD`}),(0,i.jsx)(`span`,{className:`st-avatar__status`,"data-status":`offline`,role:`img`,"aria-label":`Offline`})]})]}),(0,i.jsx)(c,{children:`<!-- size: --sm | --md | --lg (32 / 40 / 48px); circle fixed -->
<!-- image:    <img class="st-avatar__image"> (JS swaps to fallback on load error) -->
<!-- fallback: <span class="st-avatar__fallback">JD</span> (initials) -->
<!-- status:   <span class="st-avatar__status" data-status="online" role="img" aria-label="Online"></span>
               last child of the root; online (filled) | away (notch) | busy (bar) | offline (ring) -->`})]}),(0,i.jsxs)(s,{id:`skeleton`,title:`Skeleton — .st-skeleton`,intro:`Loading placeholder. A single decorative block class with no modifiers — width / height / border-radius are class- or style-driven. Decorative: set aria-hidden and announce loading on the container (role='status' aria-busy='true'). The shimmer pauses under prefers-reduced-motion.`,attributes:[{name:`aria-hidden="true"`,meaning:`Skeletons are decorative; hide them and announce loading on the container instead`,required:`recommended`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack`,children:[(0,i.jsx)(`div`,{className:`st-skeleton`,style:{height:`1rem`,width:`14rem`},"aria-hidden":`true`}),(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--tight`,children:[(0,i.jsx)(`div`,{className:`st-skeleton`,style:{height:`3rem`,width:`3rem`,borderRadius:`9999px`},"aria-hidden":`true`}),(0,i.jsx)(`div`,{className:`st-skeleton`,style:{height:`3rem`,width:`9rem`},"aria-hidden":`true`})]})]}),(0,i.jsx)(c,{children:`<!-- size + shape via class / style; announce loading on the container -->
<div role="status" aria-busy="true">
  <div class="st-skeleton" style="height:1rem;width:200px" aria-hidden="true"></div>
  <div class="st-skeleton" style="height:3rem;width:3rem;border-radius:9999px" aria-hidden="true"></div>
</div>`})]}),(0,i.jsxs)(s,{id:`cellgroup`,title:`CellGroup — .st-cell-group`,intro:`Cells of equal weight in one frame. Modifiers: --column | --row (row wraps), --framed | --unframed (outer border, or dividers only), --label-top | --label-bottom; write one of each. Parts: __item, __label, __value, __badge (top right), __content (free content that shares a cell with a pair or a badge). Put the label before the value in the markup; --label-bottom only changes what is shown. On a dl, wrap each pair in a div with __item; on a ul / ol, add role='list'.`,children:[(0,i.jsx)(`div`,{className:`cssapi-doc__stack`,children:(0,i.jsxs)(`dl`,{className:`st-cell-group st-cell-group--row st-cell-group--framed st-cell-group--label-top`,style:{width:`24rem`},children:[(0,i.jsxs)(`div`,{className:`st-cell-group__item`,children:[(0,i.jsx)(`dt`,{className:`st-cell-group__label`,children:`Applications`}),(0,i.jsx)(`dd`,{className:`st-cell-group__value`,children:`12`}),(0,i.jsx)(`dd`,{className:`st-cell-group__badge`,children:(0,i.jsx)(`span`,{className:`st-badge st-badge--success st-badge--subtle st-badge--sm`,children:`Up`})})]}),(0,i.jsxs)(`div`,{className:`st-cell-group__item`,children:[(0,i.jsx)(`dt`,{className:`st-cell-group__label`,children:`Offers`}),(0,i.jsx)(`dd`,{className:`st-cell-group__value`,children:`1`})]})]})}),(0,i.jsx)(c,{children:`<dl class="st-cell-group st-cell-group--row st-cell-group--framed st-cell-group--label-top">
  <div class="st-cell-group__item">
    <dt class="st-cell-group__label">Applications</dt>
    <dd class="st-cell-group__value">12</dd>
    <dd class="st-cell-group__badge"><span class="st-badge st-badge--success st-badge--subtle st-badge--sm">Up</span></dd>
  </div>
</dl>`})]}),(0,i.jsxs)(s,{id:`box`,title:`Box — .st-box`,intro:`Padding container. Padding is author configuration and goes through modifier classes: --p-<step> (all sides), --px-<step> (left / right), --py-<step> (top / bottom). The step is a --spacing-<step> token: 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16. A Box has no role of its own; the element you choose decides it.`,children:[(0,i.jsx)(`div`,{className:`cssapi-doc__stack`,children:(0,i.jsx)(`div`,{className:`st-box st-box--p-4 st-box--py-2 cssapi-doc__layout-frame`,children:`p-4, py-2`})}),(0,i.jsx)(c,{children:`<!-- padding: --p-<step>; one axis: --px-<step> / --py-<step> (the axis wins over --p-*) -->
<div class="st-box st-box--p-4 st-box--py-2">…</div>`})]}),(0,i.jsxs)(s,{id:`flex`,title:`Flex — .st-flex`,intro:`Flex container. Modifiers: --row | --column, --wrap, --inline (inline-flex), --gap-<step>, --align-<start|center|end|stretch|baseline> (align-items), --justify-<start|center|end|between> (justify-content). Reverse directions and order are not provided: they split the visual order from the DOM and focus order. On a ul / ol, add role='list': the preflight removes list-style and Safari then drops the list semantics.`,children:[(0,i.jsx)(`div`,{className:`cssapi-doc__stack`,children:(0,i.jsxs)(`div`,{className:`st-flex st-flex--row st-flex--gap-4 st-flex--align-center`,children:[(0,i.jsx)(`span`,{className:`cssapi-doc__layout-frame`,children:`One`}),(0,i.jsx)(`span`,{className:`cssapi-doc__layout-frame`,children:`Two`}),(0,i.jsx)(`span`,{className:`cssapi-doc__layout-frame`,children:`Three`})]})}),(0,i.jsx)(c,{children:`<div class="st-flex st-flex--row st-flex--gap-4 st-flex--align-center">…</div>

<!-- a list: keep the semantics Safari drops when list-style is none -->
<ul class="st-flex st-flex--column st-flex--gap-2" role="list">
  <li>…</li>
</ul>`})]}),(0,i.jsxs)(s,{id:`grid`,title:`Grid — .st-grid`,intro:`Grid container. Modifiers: --cols-<1|2|3|4|6|12> (equal columns), --fit-<sm|md|lg|xl> (as many columns of at least 12rem | 16rem | 20rem | 28rem as fit, reflowing without a breakpoint), --gap-<step>, --align-<start|center|end|stretch> (align-items). Use one of --cols-* and --fit-*, not both.`,children:[(0,i.jsx)(`div`,{className:`cssapi-doc__stack`,children:(0,i.jsxs)(`div`,{className:`st-grid st-grid--cols-3 st-grid--gap-2`,children:[(0,i.jsx)(`span`,{className:`cssapi-doc__layout-frame`,children:`1`}),(0,i.jsx)(`span`,{className:`cssapi-doc__layout-frame`,children:`2`}),(0,i.jsx)(`span`,{className:`cssapi-doc__layout-frame`,children:`3`})]})}),(0,i.jsx)(c,{children:`<div class="st-grid st-grid--cols-3 st-grid--gap-2">…</div>
<div class="st-grid st-grid--fit-md st-grid--gap-4">…</div>`})]}),(0,i.jsxs)(s,{id:`progress`,title:`Progress — .st-progress`,intro:`Progress bar on the native <progress> element: the browser supplies the progressbar role and the value. Modifiers: --sm | --md | --lg (4 / 8 / 12px thick; the size modifier is required). Indeterminate is the HTML state :indeterminate, so leave the value attribute out. Write max next to value (the native default is 1, not 100). Name it with aria-label, aria-labelledby or a <label for>: axe does not report a nameless <progress>. Use aria-valuetext to announce steps ('3 of 5 steps') instead of a percentage. There is no state colour (success / error) and no value text.`,children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack`,children:[(0,i.jsx)(`progress`,{className:`st-progress st-progress--sm`,value:25,max:100,"aria-label":`Small, 25%`}),(0,i.jsx)(`progress`,{className:`st-progress st-progress--md`,value:60,max:100,"aria-label":`Medium, 60%`}),(0,i.jsx)(`progress`,{className:`st-progress st-progress--lg`,value:100,max:100,"aria-label":`Large, 100%`}),(0,i.jsx)(`progress`,{className:`st-progress st-progress--md`,max:100,"aria-label":`Indeterminate`})]}),(0,i.jsx)(c,{children:`<progress class="st-progress st-progress--md" value="60" max="100" aria-label="Upload"></progress>

<!-- indeterminate: no value attribute -->
<progress class="st-progress st-progress--md" max="100" aria-label="Loading"></progress>

<!-- named by a visible label -->
<label for="setup">Setup</label>
<progress id="setup" class="st-progress st-progress--md" value="3" max="5" aria-valuetext="3 of 5 steps"></progress>`})]}),(0,i.jsxs)(s,{id:`tag`,title:`Tag — .st-tag`,intro:`Label for a value the user can add and remove. Modifiers: --sm | --md | --lg (the size modifier is required). Elements: __label (the text) and __remove (a bare remove button, written only when the tag is removable). It is neutral only: for a status use Badge. Disabled is [data-disabled='true'] on the block plus the native disabled attribute on the button. The button's hit area is widened to 24 × 24px with a pseudo-element, so keep 8px between tags.`,attributes:[{name:`aria-label="Remove" + aria-labelledby`,meaning:`Name the remove button "Remove" + the label: aria-label="Remove" and aria-labelledby="<button id> <label id>". The React layer writes this for you`,required:`on the remove button`},{name:`data-disabled`,meaning:`Set to "true" on the block to dim the tag. Also set disabled on the button`,required:`when disabled`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack`,children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--tight`,children:[(0,i.jsx)(`span`,{className:`st-tag st-tag--sm`,children:(0,i.jsx)(`span`,{className:`st-tag__label`,children:`sm`})}),(0,i.jsx)(`span`,{className:`st-tag st-tag--md`,children:(0,i.jsx)(`span`,{className:`st-tag__label`,children:`md`})}),(0,i.jsx)(`span`,{className:`st-tag st-tag--lg`,children:(0,i.jsx)(`span`,{className:`st-tag__label`,children:`lg`})})]}),(0,i.jsxs)(`div`,{className:`cssapi-doc__row cssapi-doc__row--tight`,children:[(0,i.jsxs)(`span`,{className:`st-tag st-tag--md`,children:[(0,i.jsx)(`span`,{id:`cssapi-tag-apple`,className:`st-tag__label`,children:`Apple`}),(0,i.jsx)(`button`,{type:`button`,id:`cssapi-tag-apple-remove`,className:`st-tag__remove`,"aria-label":`Remove`,"aria-labelledby":`cssapi-tag-apple-remove cssapi-tag-apple`,children:(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,i.jsx)(`path`,{d:`M18 6 6 18`}),(0,i.jsx)(`path`,{d:`m6 6 12 12`})]})})]}),(0,i.jsxs)(`span`,{className:`st-tag st-tag--md`,"data-disabled":`true`,children:[(0,i.jsx)(`span`,{id:`cssapi-tag-pear`,className:`st-tag__label`,children:`Pear`}),(0,i.jsx)(`button`,{type:`button`,id:`cssapi-tag-pear-remove`,className:`st-tag__remove`,"aria-label":`Remove`,"aria-labelledby":`cssapi-tag-pear-remove cssapi-tag-pear`,disabled:!0,children:(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,i.jsx)(`path`,{d:`M18 6 6 18`}),(0,i.jsx)(`path`,{d:`m6 6 12 12`})]})})]})]})]}),(0,i.jsx)(c,{children:`<!-- display-only -->
<span class="st-tag st-tag--md"><span class="st-tag__label">Design</span></span>

<!-- removable: the button is named "Remove Apple" -->
<span class="st-tag st-tag--md">
  <span id="tag-apple" class="st-tag__label">Apple</span>
  <button type="button" id="tag-apple-remove" class="st-tag__remove"
    aria-label="Remove" aria-labelledby="tag-apple-remove tag-apple">
    <svg aria-hidden="true">…</svg>
  </button>
</span>

<!-- disabled -->
<span class="st-tag st-tag--md" data-disabled="true">…<button … disabled>…</button></span>`})]}),(0,i.jsxs)(s,{id:`multiselect`,title:`MultiSelect — .st-multi-select__*`,intro:`A bordered field with tags and a role='combobox' input, plus a panel with a multiselectable listbox. Modifiers on __trigger: --sm | --md | --lg (required). Load css/tag with css/multiselect for the tags. It is static markup: opening the panel, selecting, removing, the announcements and the form values need your own JS (or the React layer).`,attributes:[{name:`aria-invalid / disabled`,meaning:`Set on the __input to draw the error or disabled field`,required:`when invalid / disabled`},{name:`aria-selected`,meaning:`Set "true" or "false" on every __item`,required:`on every option`},{name:`data-highlighted / data-disabled`,meaning:`The option the keyboard is on, and an unavailable option`,required:`as the state changes`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack`,style:{width:`22rem`},children:[(0,i.jsxs)(`div`,{className:`st-multi-select__trigger st-multi-select__trigger--md`,"data-state":`closed`,children:[(0,i.jsxs)(`div`,{className:`st-multi-select__control`,children:[(0,i.jsxs)(`ul`,{role:`list`,className:`st-multi-select__tags`,"aria-label":`Fruits`,children:[(0,i.jsx)(`li`,{className:`st-multi-select__tag-item`,children:(0,i.jsxs)(`span`,{className:`st-tag st-tag--md`,children:[(0,i.jsx)(`span`,{id:`cssapi-ms-apple`,className:`st-tag__label`,children:`apple`}),(0,i.jsx)(`button`,{type:`button`,id:`cssapi-ms-apple-remove`,className:`st-tag__remove`,tabIndex:-1,"aria-label":`Remove`,"aria-labelledby":`cssapi-ms-apple-remove cssapi-ms-apple`,children:(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,i.jsx)(`path`,{d:`M18 6 6 18`}),(0,i.jsx)(`path`,{d:`m6 6 12 12`})]})})]})}),(0,i.jsx)(`li`,{className:`st-multi-select__tag-item`,children:(0,i.jsxs)(`span`,{className:`st-tag st-tag--md`,children:[(0,i.jsx)(`span`,{id:`cssapi-ms-cherry`,className:`st-tag__label`,children:`cherry`}),(0,i.jsx)(`button`,{type:`button`,id:`cssapi-ms-cherry-remove`,className:`st-tag__remove`,tabIndex:-1,"aria-label":`Remove`,"aria-labelledby":`cssapi-ms-cherry-remove cssapi-ms-cherry`,children:(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,i.jsx)(`path`,{d:`M18 6 6 18`}),(0,i.jsx)(`path`,{d:`m6 6 12 12`})]})})]})})]}),(0,i.jsx)(`input`,{type:`text`,role:`combobox`,"aria-expanded":`false`,className:`st-multi-select__input`,"aria-label":`Fruits`,readOnly:!0})]}),(0,i.jsx)(`button`,{type:`button`,className:`st-multi-select__clear`,"aria-label":`Clear`,children:(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,i.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,i.jsx)(`path`,{d:`m15 9-6 6`}),(0,i.jsx)(`path`,{d:`m9 9 6 6`})]})}),(0,i.jsx)(`svg`,{className:`st-multi-select__icon`,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`m6 9 6 6 6-6`})}),(0,i.jsx)(`div`,{role:`status`,className:`st-multi-select__status`})]}),(0,i.jsx)(`div`,{className:`st-multi-select__content`,style:{position:`static`,width:`22rem`},children:(0,i.jsxs)(`div`,{role:`listbox`,"aria-multiselectable":`true`,"aria-label":`Fruits (open panel)`,tabIndex:0,className:`st-multi-select__list`,children:[(0,i.jsxs)(`div`,{role:`option`,"aria-selected":`true`,tabIndex:-1,className:`st-multi-select__item`,children:[(0,i.jsx)(`span`,{className:`st-multi-select__item-indicator`,children:`✓`}),(0,i.jsx)(`span`,{children:`Apple`})]}),(0,i.jsxs)(`div`,{role:`option`,"aria-selected":`false`,tabIndex:-1,"data-highlighted":``,className:`st-multi-select__item`,children:[(0,i.jsx)(`span`,{className:`st-multi-select__item-indicator`}),(0,i.jsx)(`span`,{children:`Banana`})]})]})})]}),(0,i.jsx)(c,{children:`<div class="st-multi-select__trigger st-multi-select__trigger--md">
  <div class="st-multi-select__control">
    <ul role="list" class="st-multi-select__tags" aria-label="Fruits">
      <li class="st-multi-select__tag-item"><span class="st-tag st-tag--md">…</span></li>
    </ul>
    <input type="text" role="combobox" aria-expanded="false" class="st-multi-select__input" aria-label="Fruits" readonly />
  </div>
  <button type="button" class="st-multi-select__clear" aria-label="Clear">…</button>
  <svg class="st-multi-select__icon" aria-hidden="true">…</svg>
  <div role="status" class="st-multi-select__status"></div>
</div>`})]}),(0,i.jsxs)(s,{id:`tagsinput`,title:`TagsInput — .st-tags-input`,intro:`One bordered field that holds tags and a text input. Modifiers: --sm | --md | --lg (the size modifier is required). Elements: __list (the <ul role='list'> of tags, display: contents), __item (one <li> holding a .st-tag), __input (the text input), __status (a visually hidden role='status' region) and __native-input (an empty hidden input that blocks submission with required). It is static markup: adding a tag on Enter or a delimiter, removing it, the announcements and the form values need your own JS (or the React layer). Error, read-only and disabled are read off the inner input.`,attributes:[{name:`aria-invalid`,meaning:`Set to "true" on the __input to draw the error border and ring`,required:`when invalid`},{name:`readonly / disabled`,meaning:`Set on the __input to draw the read-only or disabled field`,required:`when read-only / disabled`},{name:`aria-labelledby / aria-label`,meaning:`Name the <ul role="list"> of tags and the input. A <div> cannot be named, so the field itself carries no name`,required:`on the list and the input`}],children:[(0,i.jsxs)(`div`,{className:`cssapi-doc__stack`,style:{width:`22rem`},children:[(0,i.jsxs)(`div`,{className:`st-tags-input st-tags-input--md`,children:[(0,i.jsx)(`ul`,{role:`list`,className:`st-tags-input__list`,"aria-label":`Keywords`,children:(0,i.jsx)(`li`,{className:`st-tags-input__item`,children:(0,i.jsxs)(`span`,{className:`st-tag st-tag--md`,children:[(0,i.jsx)(`span`,{id:`cssapi-ti-design`,className:`st-tag__label`,children:`design`}),(0,i.jsx)(`button`,{type:`button`,id:`cssapi-ti-design-remove`,className:`st-tag__remove`,"aria-label":`Remove`,"aria-labelledby":`cssapi-ti-design-remove cssapi-ti-design`,children:(0,i.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,i.jsx)(`path`,{d:`M18 6 6 18`}),(0,i.jsx)(`path`,{d:`m6 6 12 12`})]})})]})})}),(0,i.jsx)(`input`,{type:`text`,className:`st-tags-input__input`,"aria-label":`Keywords`,placeholder:`Add a keyword`}),(0,i.jsx)(`div`,{role:`status`,className:`st-tags-input__status`})]}),(0,i.jsx)(`div`,{className:`st-tags-input st-tags-input--md`,children:(0,i.jsx)(`input`,{type:`text`,className:`st-tags-input__input`,"aria-label":`Error`,"aria-invalid":`true`,placeholder:`Error`})})]}),(0,i.jsx)(c,{children:`<div class="st-tags-input st-tags-input--md">
  <ul role="list" class="st-tags-input__list" aria-label="Keywords">
    <li class="st-tags-input__item">
      <span class="st-tag st-tag--md">
        <span id="ti-design" class="st-tag__label">design</span>
        <button type="button" id="ti-design-remove" class="st-tag__remove"
          aria-label="Remove" aria-labelledby="ti-design-remove ti-design">
          <svg aria-hidden="true">…</svg>
        </button>
      </span>
    </li>
  </ul>
  <input type="text" class="st-tags-input__input" aria-label="Keywords" />
  <div role="status" class="st-tags-input__status"></div>
</div>`})]}),(0,i.jsxs)(s,{id:`tabs`,title:`Tabs — .st-tabs`,intro:`Tabbed navigation (interactive; Radix-driven). The markup below is the static shape — keyboard nav, selection, and the sliding .st-tabs__indicator need JS. Orientation is author config carried on [data-orientation], which the list / trigger rules read (nested parts receive it via context, so there is no modifier class). The selected trigger is [data-state='active'].`,attributes:[{name:`role="tablist" / "tab" / "tabpanel"`,meaning:`Radix assigns these; vanilla consumers add them for SR + keyboard support`,required:`always (vanilla)`},{name:`data-state="active"`,meaning:`Marks the selected trigger (the indicator tracks it)`,required:`runtime`},{name:`data-orientation`,meaning:`horizontal (default) / vertical — drives list + trigger layout`,required:`author config`}],children:[(0,i.jsxs)(`div`,{className:`st-tabs`,children:[(0,i.jsxs)(`div`,{className:`st-tabs__list`,role:`tablist`,"data-orientation":`horizontal`,children:[(0,i.jsx)(`button`,{type:`button`,className:`st-tabs__trigger`,role:`tab`,"data-state":`active`,children:`Account`}),(0,i.jsx)(`button`,{type:`button`,className:`st-tabs__trigger`,role:`tab`,"data-state":`inactive`,children:`Password`})]}),(0,i.jsx)(`div`,{className:`st-tabs__content`,role:`tabpanel`,children:`Account settings…`})]}),(0,i.jsx)(c,{children:`<div class="st-tabs">
  <div class="st-tabs__list" role="tablist" data-orientation="horizontal">
    <button class="st-tabs__trigger" role="tab" data-state="active">Account</button>
    <button class="st-tabs__trigger" role="tab" data-state="inactive">Password</button>
    <span class="st-tabs__indicator" aria-hidden="true"></span>
  </div>
  <div class="st-tabs__content" role="tabpanel">…</div>
</div>

<!-- Sub-elements: __list / __trigger / __trigger-icon / __indicator / __content -->
<!-- Note: keyboard nav, selection, and the indicator animation need JS (Radix). -->`})]}),(0,i.jsxs)(s,{id:`breadcrumb`,title:`Breadcrumb — .st-breadcrumb__*`,intro:`The trail of links down to the current page. No JS. The separator is drawn by CSS on every .st-breadcrumb__item after the first, so do not write one in the markup.`,attributes:[{name:`<nav aria-label="…">`,meaning:`The navigation landmark and its accessible name`,required:`always (vanilla)`},{name:`aria-current="page"`,meaning:`Marks the current page. On a .st-breadcrumb__link it also applies the current-page look`,required:`on the current page`}],children:[(0,i.jsx)(`nav`,{className:`st-breadcrumb`,"aria-label":`Breadcrumb`,children:(0,i.jsxs)(`ol`,{className:`st-breadcrumb__list`,children:[(0,i.jsx)(`li`,{className:`st-breadcrumb__item`,children:(0,i.jsx)(`a`,{className:`st-breadcrumb__link`,href:`#breadcrumb`,children:`Home`})}),(0,i.jsx)(`li`,{className:`st-breadcrumb__item`,children:(0,i.jsx)(`a`,{className:`st-breadcrumb__link`,href:`#breadcrumb`,children:`Projects`})}),(0,i.jsx)(`li`,{className:`st-breadcrumb__item`,children:(0,i.jsx)(`span`,{className:`st-breadcrumb__page`,"aria-current":`page`,children:`Settings`})})]})}),(0,i.jsx)(c,{children:`<nav class="st-breadcrumb" aria-label="Breadcrumb">
  <ol class="st-breadcrumb__list">
    <li class="st-breadcrumb__item"><a class="st-breadcrumb__link" href="/">Home</a></li>
    <li class="st-breadcrumb__item"><a class="st-breadcrumb__link" href="/projects">Projects</a></li>
    <li class="st-breadcrumb__item"><span class="st-breadcrumb__page" aria-current="page">Settings</span></li>
  </ol>
</nav>`})]}),(0,i.jsxs)(s,{id:`code`,title:`Code — .st-code`,intro:`An inline word in a monospace face. No JS and no modifiers: the colour, fill and border follow the surrounding text. The class is needed — a plain <code> element is not styled.`,attributes:[],children:[(0,i.jsxs)(`p`,{className:`st-text st-text--body st-text--sans st-text--md st-text--default`,children:[(0,i.jsx)(`code`,{className:`st-code`,children:`Provider`}),` で、`,(0,i.jsx)(`code`,{className:`st-code`,children:`data-theme`}),` を切り替える。`]}),(0,i.jsx)(c,{children:`<p class="st-text st-text--body st-text--md">
  <code class="st-code">Provider</code> で、アプリケーションの最上位を囲む。
</p>`})]}),(0,i.jsxs)(s,{id:`accordion`,title:`Accordion — .st-accordion__*`,intro:`Stacked sections, each opened by a heading button (interactive; Radix-driven). The markup below is the static shape — opening, closing, arrow-key focus movement and the height animation need JS. The open item, trigger and panel carry [data-state='open']; a disabled trigger is a native :disabled button. The panel's height animation reads Radix's --radix-accordion-content-height, so leave data-state off the panel in static markup.`,attributes:[{name:`<h1>–<h6> wrapping the trigger`,meaning:`Puts each trigger in the page outline; pick the level that fits the page`,required:`always (vanilla)`},{name:`aria-expanded / aria-controls`,meaning:`Open state of the trigger and the panel it controls`,required:`always (vanilla)`},{name:`role="region" + aria-labelledby`,meaning:`The panel, named by its trigger`,required:`always (vanilla)`},{name:`data-state="open" | "closed"`,meaning:`Turns the chevron and drives the panel animation`,required:`runtime`}],children:[(0,i.jsxs)(`div`,{className:`st-accordion`,children:[(0,i.jsxs)(`div`,{className:`st-accordion__item`,"data-state":`open`,children:[(0,i.jsx)(`h3`,{className:`st-accordion__header`,children:(0,i.jsxs)(`button`,{type:`button`,className:`st-accordion__trigger`,id:`cssapi-doc-accordion-trigger`,"aria-expanded":`true`,"aria-controls":`cssapi-doc-accordion-panel`,"data-state":`open`,children:[`How long does shipping take?`,(0,i.jsx)(`svg`,{className:`st-accordion__chevron`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`m6 9 6 6 6-6`})})]})}),(0,i.jsx)(`section`,{className:`st-accordion__content`,id:`cssapi-doc-accordion-panel`,"aria-labelledby":`cssapi-doc-accordion-trigger`,children:(0,i.jsx)(`div`,{className:`st-accordion__content-inner`,children:`Orders ship within two business days.`})})]}),(0,i.jsx)(`div`,{className:`st-accordion__item`,"data-state":`closed`,children:(0,i.jsx)(`h3`,{className:`st-accordion__header`,children:(0,i.jsxs)(`button`,{type:`button`,className:`st-accordion__trigger`,"aria-expanded":`false`,"data-state":`closed`,children:[`Can I return an item?`,(0,i.jsx)(`svg`,{className:`st-accordion__chevron`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`m6 9 6 6 6-6`})})]})})})]}),(0,i.jsx)(c,{children:`<div class="st-accordion">
  <div class="st-accordion__item" data-state="open">
    <h3 class="st-accordion__header">
      <button class="st-accordion__trigger" id="t1" aria-expanded="true"
              aria-controls="p1" data-state="open">
        How long does shipping take?
        <svg class="st-accordion__chevron" aria-hidden="true">…</svg>
      </button>
    </h3>
    <div class="st-accordion__content" role="region" id="p1" aria-labelledby="t1">
      <div class="st-accordion__content-inner">…</div>
    </div>
  </div>
</div>

<!-- Sub-elements: __item / __header / __trigger / __chevron / __content / __content-inner -->
<!-- Note: opening, closing and the height animation need JS (Radix). -->`})]}),(0,i.jsxs)(s,{id:`sidebar`,title:`Sidebar — .st-sidebar`,intro:`A list of links for moving between pages, optionally split into labelled groups. No modifiers and no JS. The current page is a state attribute, not a class: put aria-current="page" on the link. Name the nav with aria-label, and name each list with aria-labelledby pointing at its __group-label. .st-sidebar__link can go on a router's link element. A count or a dot goes in a __trailing span, the last child of the link, and sits on the right. A __dot has no text, so give it role="img" and an aria-label that says what it means.`,children:[(0,i.jsx)(`div`,{className:`cssapi-doc__row`,children:(0,i.jsx)(`nav`,{className:`st-sidebar`,"aria-label":`Account`,style:{width:`14rem`},children:(0,i.jsxs)(`div`,{className:`st-sidebar__group`,children:[(0,i.jsx)(`div`,{className:`st-sidebar__group-label`,id:`cssapi-doc-sidebar-label`,children:`Settings`}),(0,i.jsxs)(`ul`,{className:`st-sidebar__list`,"aria-labelledby":`cssapi-doc-sidebar-label`,children:[(0,i.jsx)(`li`,{className:`st-sidebar__item`,children:(0,i.jsx)(`a`,{className:`st-sidebar__link`,href:`#sidebar`,"aria-current":`page`,children:`Profile`})}),(0,i.jsx)(`li`,{className:`st-sidebar__item`,children:(0,i.jsxs)(`a`,{className:`st-sidebar__link`,href:`#sidebar`,children:[`Billing`,` `,(0,i.jsxs)(`span`,{className:`st-sidebar__trailing`,children:[`12 `,(0,i.jsx)(`span`,{className:`st-sidebar__count-label`,children:`unpaid`})]})]})}),(0,i.jsx)(`li`,{className:`st-sidebar__item`,children:(0,i.jsxs)(`a`,{className:`st-sidebar__link`,href:`#sidebar`,children:[`Inbox`,` `,(0,i.jsx)(`span`,{className:`st-sidebar__trailing`,children:(0,i.jsx)(`span`,{className:`st-sidebar__dot`,role:`img`,"aria-label":`Unread messages`})})]})})]})]})})}),(0,i.jsx)(c,{children:`<nav class="st-sidebar" aria-label="Account">
  <div class="st-sidebar__group">
    <div class="st-sidebar__group-label" id="settings-label">Settings</div>
    <ul class="st-sidebar__list" aria-labelledby="settings-label">
      <li class="st-sidebar__item">
        <a class="st-sidebar__link" href="/profile" aria-current="page">Profile</a>
      </li>
      <li class="st-sidebar__item">
        <a class="st-sidebar__link" href="/billing">
          Billing
          <span class="st-sidebar__trailing">12 <span class="st-sidebar__count-label">unpaid</span></span>
        </a>
      </li>
      <li class="st-sidebar__item">
        <a class="st-sidebar__link" href="/inbox">
          Inbox
          <span class="st-sidebar__trailing">
            <span class="st-sidebar__dot" role="img" aria-label="Unread messages"></span>
          </span>
        </a>
      </li>
    </ul>
  </div>
</nav>`})]}),(0,i.jsxs)(s,{id:`select`,title:`Select — .st-select__*`,intro:`Form select (interactive; Radix-driven, portal listbox). The trigger is vanilla-stylable (.st-select__trigger with size --sm / --md / --lg); the dropdown content, options, and keyboard nav need JS. Error state is [aria-invalid='true'] on the trigger, matching the other form controls.`,attributes:[{name:`role="combobox" / "listbox" / "option"`,meaning:`Radix assigns these on the trigger / content / items`,required:`always (vanilla)`},{name:`aria-invalid="true"`,meaning:`Error state on the trigger (red border)`,required:`when isError`}],children:[(0,i.jsxs)(`button`,{type:`button`,className:`st-select__trigger st-select__trigger--md`,style:{width:`14rem`},children:[(0,i.jsx)(`span`,{children:`Pick a fruit`}),(0,i.jsx)(`svg`,{className:`st-select__icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"aria-hidden":`true`,children:(0,i.jsx)(`path`,{d:`m6 9 6 6 6-6`})})]}),(0,i.jsx)(c,{children:`<!-- trigger is vanilla; the listbox content + keyboard nav need JS (Radix) -->
<button class="st-select__trigger st-select__trigger--md" aria-invalid="false">
  <span>Pick a fruit</span>
  <svg class="st-select__icon" aria-hidden="true">…</svg>
</button>

<!-- Portal content (JS): -->
<!-- .st-select__content > .st-select__viewport -->
<!--   .st-select__label / __item (> __item-indicator) / __separator -->
<!--   .st-select__scroll-up / __scroll-down -->
<!-- trigger size: --sm | --md | --lg -->`})]}),(0,i.jsxs)(s,{id:`tooltip`,title:`Tooltip — .st-tooltip__content`,intro:`Hover / focus hint mounted into a portal (interactive; Radix-driven). Renders a single styled bubble, .st-tooltip__content, plus an optional .st-tooltip__arrow; positioning and the show / hide trigger need JS. [data-side] carries the resolved placement for the directional enter animation.`,attributes:[{name:`role="tooltip"`,meaning:`On the content; the trigger gets aria-describedby pointing at it`,required:`always (vanilla)`},{name:`data-side`,meaning:`top / right / bottom / left — resolved placement, drives the enter animation`,required:`runtime`}],children:[(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--sm st-text--muted mb-3`,children:`Tooltip content is portal-mounted and positioned by JS; the static reference below shows the markup.`}),(0,i.jsx)(c,{children:`<!-- portal content; positioning + show/hide need JS (Radix) -->
<div class="st-tooltip__content" role="tooltip" data-side="top">
  Add to library
  <span class="st-tooltip__arrow"></span>
</div>`})]}),(0,i.jsxs)(s,{id:`popover`,title:`Popover — .st-popover__content`,intro:`Floating content panel mounted into a portal (interactive; Radix-driven). Renders a single styled surface, .st-popover__content; positioning and the open trigger need JS. [data-side] carries the resolved placement; [data-state] toggles open / closed.`,attributes:[{name:`role="dialog"`,meaning:`On the content; the trigger gets aria-expanded / aria-controls`,required:`always (vanilla)`},{name:`data-side`,meaning:`top / right / bottom / left — resolved placement, drives the enter animation`,required:`runtime`}],children:[(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--sm st-text--muted mb-3`,children:`Popover content is portal-mounted and positioned by JS; the static reference below shows the markup.`}),(0,i.jsx)(c,{children:`<!-- portal content; positioning + open/close need JS (Radix) -->
<div class="st-popover__content" role="dialog" data-side="bottom">
  …
</div>`})]}),(0,i.jsxs)(s,{id:`dropdownmenu`,title:`DropdownMenu — .st-dropdown-menu__*`,intro:`Menu surface mounted into a portal (interactive; Radix-driven). Items are an action subset of Pattern A: --default (resting) / --destructive (delete intent → --color-destructive). The static reference below shows the content panel; opening, keyboard nav, and focus return need JS. [data-highlighted] marks the focused item.`,attributes:[{name:`role="menu" / "menuitem"`,meaning:`Radix assigns these on the portal content / items`,required:`always (vanilla)`},{name:`data-highlighted`,meaning:`Marks the keyboard-focused item`,required:`runtime`}],children:[(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--sm st-text--muted mb-3`,children:`Menu content is portal-mounted; the static reference below shows the panel markup.`}),(0,i.jsx)(c,{children:`<!-- portal content; opening + keyboard nav + focus return need JS (Radix) -->
<div class="st-dropdown-menu__content" role="menu">
  <div class="st-dropdown-menu__label">Actions</div>
  <div class="st-dropdown-menu__item" role="menuitem">Edit</div>
  <div class="st-dropdown-menu__item" role="menuitem">
    Duplicate <span class="st-dropdown-menu__shortcut">⌘D</span>
  </div>
  <div class="st-dropdown-menu__separator"></div>
  <div class="st-dropdown-menu__item st-dropdown-menu__item--destructive" role="menuitem">Delete</div>
</div>

<!-- Item variant: --default (resting) | --destructive (delete intent) -->
<!-- Sub-elements: __content / __item / __label / __separator / __shortcut /
     __item-icon / __item-indicator / __checkbox-item / __radio-item /
     __sub-trigger / __sub-trigger-chevron -->`})]})]})]})},u=`https://github.com/yasmro/schatten/blob/develop/docs/verification/framework-agnostic.md`,d=`https://github.com/yasmro/schatten/blob/develop/.claude/rules/css-api.md#vanilla-html-scope--what-the-class-api-does-without-react`,f=[{env:`Vanilla HTML`,how:`Local dist/schatten.css, opened as a static file`,result:`Styles, light / dark, seasonal, hover / focus, disabled, error, Spinner: pass (7 checks)`,when:`v0.14.0, 2026-07-09`},{env:`Vanilla HTML`,how:`The same page, local dist`,result:`All 25 sections render; Mode × Special (4 combinations) resolve as expected`,when:`v1.0 candidate, 2026-07-18 (25 lv1)`},{env:`Vanilla HTML via CDN`,how:`jsdelivr, pinned @0.15.0`,result:`Bytes equal the npm tarball (77,259 bytes); the same 7 browser checks pass`,when:`v0.15.0, 2026-07-15`},{env:`Astro`,how:`import "@yasmro/schatten/schatten.css"`,result:`Build passes; the generated HTML and bundle CSS carry the classes and tokens`,when:`v0.14.0, 2026-07-09 (build and output check)`},{env:`Vue`,how:`import "@yasmro/schatten/schatten.css", plus a per-component subpath`,result:`Build passes; the CSS bundle is 77 KB (11.7 KB gzip)`,when:`v0.14.0, 2026-07-09 (build and output check)`}],p={name:`Verified environments`,render:()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(o,{}),(0,i.jsxs)(`div`,{className:`cssapi-doc`,children:[(0,i.jsx)(`h1`,{className:`st-text st-text--heading st-text--2xl st-text--default cssapi-doc__title-spacing`,children:`CSS API — verified environments`}),(0,i.jsxs)(`p`,{className:`st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing`,children:[`The class API has been run in Vanilla HTML, Astro, Vue and over the jsdelivr CDN. The results below are a dated summary; the full record, with the measured values, is`,` `,(0,i.jsx)(`a`,{className:`cssapi-doc__link`,href:u,target:`_blank`,rel:`noreferrer`,children:`docs/verification/framework-agnostic.md`}),`.`]}),(0,i.jsx)(`p`,{className:`st-text st-text--body st-text--sm st-text--muted cssapi-doc__intro-spacing`,children:`On a narrow screen the table scrolls sideways.`}),(0,i.jsx)(`section`,{className:`cssapi-doc__scroll`,"aria-label":`Verified environments`,tabIndex:0,children:(0,i.jsxs)(`table`,{className:`cssapi-doc__attr-table cssapi-doc__attr-table--wide`,children:[(0,i.jsx)(`thead`,{children:(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`th`,{scope:`col`,children:`Environment`}),(0,i.jsx)(`th`,{scope:`col`,children:`How`}),(0,i.jsx)(`th`,{scope:`col`,children:`Result`}),(0,i.jsx)(`th`,{scope:`col`,children:`Measured on`})]})}),(0,i.jsx)(`tbody`,{children:f.map(e=>(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`td`,{children:e.env}),(0,i.jsx)(`td`,{children:e.how}),(0,i.jsx)(`td`,{children:e.result}),(0,i.jsx)(`td`,{className:`cssapi-doc__nowrap`,children:e.when})]},e.env))})]})}),(0,i.jsxs)(`p`,{className:`st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing`,children:[`These runs are not repeated on every release. Each row carries its own version and date. The newest browser run covers the 25 lv1 of that v1.0 candidate; lv1 added since are not in any run. A CI check (`,(0,i.jsx)(`code`,{children:`pnpm check:harness`}),`) keeps the vanilla sample page complete for every lv1, but it does not open it in a browser.`]}),(0,i.jsxs)(`p`,{className:`st-text st-text--body st-text--md st-text--muted`,children:[`Which lv1 work from the class API alone, and which need the React layer, is the`,` `,(0,i.jsx)(`a`,{className:`cssapi-doc__link`,href:d,target:`_blank`,rel:`noreferrer`,children:`Vanilla HTML scope table`}),` `,`in css-api.md.`]})]})]})},m=[`Reference`,`VerifiedEnvironments`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Reference (all 39 lv1 components)',
  parameters: {
    // The reference renders every documented treatment, including the solid
    // fills whose white-foreground small text is the documented intentional
    // exception (solid trilemma — #344 / #346). axe flagging those samples
    // here is expected; component-level a11y (blocking) guards regressions.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  render: () => (
    <>
      <ChromeStyles />
      <div className="cssapi-doc">
        <h1 className="st-text st-text--heading st-text--2xl st-text--default cssapi-doc__title-spacing">
          CSS API — every lv1 component
        </h1>
        <p className="st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing">
          The classes below are emitted by \`dist/schatten.css\`. Import it once and the markup
          samples render with no React and no consumer Tailwind setup.
        </p>
        <p className="st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing--lg">
          What counts as public is machine-tracked: every \`.st-*\` class, state attribute, and CSS
          variable is enumerated in \`schatten.manifest.json\` (shipped with the package), and the CSS
          variables are sourced from the public-token registrar (\`src/styles/public-tokens.css\`). A
          name absent from the manifest is internal and may change without notice.
        </p>

        <Section
          id="separator"
          title="Separator — .st-separator"
          intro="Visual divider. Orientation is an author configuration and goes through a modifier class (--horizontal / --vertical), matching the css-api.md author-config → modifier principle."
          attributes={[
            {
              name: 'role',
              meaning: '"separator" for semantic dividers, "none" / omit for decorative',
              required: 'recommended',
            },
            {
              name: 'aria-orientation',
              meaning:
                'For non-decorative vertical separators (assistive tech announces orientation)',
              required: 'role="separator" + vertical only',
            },
            {
              name: 'data-orientation',
              meaning:
                'Informational only — Radix emits this on the React side; vanilla HTML may include it for DOM parity but it does not drive styling',
              required: 'optional',
            },
          ]}
        >
          <div className="cssapi-doc__col-wide cssapi-doc__stack">
            <span className="st-text st-text--body st-text--sm st-text--muted">Above</span>
            <div className="st-separator st-separator--horizontal" role="none" />
            <span className="st-text st-text--body st-text--sm st-text--muted">Below</span>
          </div>
          <CodeBlock>{\`<!-- Decorative -->
<div class="st-separator st-separator--horizontal" role="none"></div>

<!-- Semantic vertical separator (announced to screen readers) -->
<div class="st-separator st-separator--vertical"
     role="separator" aria-orientation="vertical"></div>

<!-- Modifier vocabulary -->
<!-- orientation: --horizontal | --vertical -->\`}</CodeBlock>
        </Section>

        <Section
          id="text"
          title="Text — .st-text"
          intro="Typography primitive. Five orthogonal axes (variant × size × color × align × truncate), all emitted as side-by-side modifiers — never collapsed."
        >
          <div className="cssapi-doc__stack cssapi-doc__stack--tight">
            <h2 className="st-text st-text--heading st-text--lg st-text--default">Heading lg</h2>
            <p className="st-text st-text--body st-text--md st-text--default">
              Body md, default color.
            </p>
            <p className="st-text st-text--body st-text--sm st-text--muted">
              Body sm, muted color.
            </p>
            <p className="st-text st-text--body st-text--md st-text--error">
              Body md, error color.
            </p>
            <p className="st-text st-text--body st-text--md st-text--vermillion">
              Body md, vermillion (朱).
            </p>
            <p className="st-text st-text--body st-text--md st-text--default st-text--align-right">
              Right-aligned body.
            </p>
            <p className="st-text st-text--body st-text--md st-text--default st-text--truncate w-64">
              A very long line that should be truncated on overflow.
            </p>
          </div>
          <CodeBlock>{\`<p class="st-text st-text--body st-text--md st-text--default">Body text.</p>
<h2 class="st-text st-text--heading st-text--lg st-text--default">Heading.</h2>
<label class="st-text st-text--label st-text--sm st-text--default" for="x">Label</label>

<!-- Modifier vocabulary -->
<!-- variant : --body | --label | --heading -->
<!-- size    : --xs | --sm | --md | --lg | --xl | --2xl
              (heading: sm–2xl, body/label: xs–lg) -->
<!-- color   : --default | --muted | --subtle | --inherit
              | --inverted | --inverted-muted | --inverted-subtle
              | --error | --success | --warning | --info
              | --vermillion | --indigo -->
<!-- align   : --align-left | --align-center | --align-right -->
<!-- truncate: --truncate (presence-only) -->\`}</CodeBlock>
        </Section>

        <Section
          id="icon"
          title="Icon — .st-icon"
          intro="SVG icon primitive. The root class itself has no CSS body — every visual property lives on a modifier. Pair with any inline SVG (e.g. a Lucide path)."
          attributes={[
            {
              name: 'aria-hidden="true"',
              meaning: 'Decorative icons',
              required: 'always (decorative)',
            },
            {
              name: 'role="img" + aria-label',
              meaning: 'Meaningful icons that carry information',
              required: 'when-applicable',
            },
          ]}
        >
          <div className="cssapi-doc__row">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="st-icon st-icon--sm st-icon--default"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="st-icon st-icon--md st-icon--error"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="st-icon st-icon--lg st-icon--vermillion"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <CodeBlock>{\`<svg class="st-icon st-icon--md st-icon--inherit" aria-hidden="true"
     xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round">
  <!-- … icon path … -->
</svg>

<!-- Modifier vocabulary -->
<!-- size : --sm (16px) | --md (20px) | --lg (24px) -->
<!-- color: same vocabulary as Text — default / muted / subtle / inherit
            / inverted-* / error / success / warning / info
            / vermillion / indigo -->

<!-- Note: .st-icon itself has no CSS body. The dist minifier (lightningcss)
     strips it from dist/schatten.css, so the manifest's classes[] list
     won't include "st-icon". The class still works in JSX (.st-icon
     st-icon--md st-icon--inherit) and in vanilla HTML — every visual
     contribution comes from a modifier. -->\`}</CodeBlock>
        </Section>

        <Section
          id="spinner"
          title="Spinner — .st-spinner"
          intro="Loading indicator. Two modifier axes (variant × size) plus six sub-element classes spanning the two animation types (default: rotor / track / arc; ripple: dot / ripple-1 / ripple-2). SVG sizing is handled automatically via the .st-spinner > svg child selector — no Tailwind utility needed. Ripple timing is exposed via two consumer-overridable CSS variables (--st-spinner-duration / --st-spinner-ripple-delay); default-type rotation is hardcoded to 1s linear infinite."
          attributes={[
            {
              name: 'role="status"',
              meaning: 'Announces the loading state to assistive tech',
              required: 'always',
            },
            {
              name: 'aria-hidden="true" (on inner SVG)',
              meaning: 'The SVG is decorative; the visually-hidden label carries the meaning',
              required: 'always',
            },
            {
              name: '<span class="sr-only">…</span>',
              meaning: 'Accessible label rendered visually-hidden',
              required: 'always',
            },
          ]}
        >
          <div className="cssapi-doc__row cssapi-doc__row--wide">
            <div className="st-spinner st-spinner--default st-spinner--sm" role="status">
              <svg className="st-spinner__rotor" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle
                  className="st-spinner__track"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="st-spinner__arc"
                  d="M22 12a10 10 0 0 0-10-10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span className="cssapi-doc__sr-only">Loading</span>
            </div>
            <div className="st-spinner st-spinner--default st-spinner--md" role="status">
              <svg className="st-spinner__rotor" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle
                  className="st-spinner__track"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="st-spinner__arc"
                  d="M22 12a10 10 0 0 0-10-10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span className="cssapi-doc__sr-only">Loading</span>
            </div>
            <div className="st-spinner st-spinner--default st-spinner--lg" role="status">
              <svg viewBox="0 0 72 72" fill="none" aria-hidden="true">
                <circle className="st-spinner__dot" cx="36" cy="36" r="2.6" />
                <circle
                  className="st-spinner__ripple-1"
                  cx="36"
                  cy="36"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle
                  className="st-spinner__ripple-2"
                  cx="36"
                  cy="36"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="cssapi-doc__sr-only">Loading</span>
            </div>
          </div>
          <CodeBlock>{\`<!-- Default (rotating circle) — SVG carries the rotor + opacity stack -->
<div class="st-spinner st-spinner--default st-spinner--md" role="status">
  <svg class="st-spinner__rotor" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle class="st-spinner__track" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
    <path class="st-spinner__arc" d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" stroke-width="3" />
  </svg>
  <span class="sr-only">Loading</span>
</div>

<!-- Ripple (concentric pulsing rings) -->
<div class="st-spinner st-spinner--default st-spinner--md" role="status">
  <svg viewBox="0 0 72 72" fill="none" aria-hidden="true">
    <circle class="st-spinner__dot" cx="36" cy="36" r="2.6" />
    <circle class="st-spinner__ripple-1" cx="36" cy="36" r="10" stroke="currentColor" />
    <circle class="st-spinner__ripple-2" cx="36" cy="36" r="10" stroke="currentColor" />
  </svg>
  <span class="sr-only">Loading</span>
</div>

<!-- Modifier vocabulary -->
<!-- variant: --default | --inverted (use --inverted on saturated surfaces) -->
<!-- size   : --sm (16px) | --md (24px) | --lg (32px) -->

<!-- Sub-elements (default type) -->
<!-- __rotor : the SVG itself, rotates 360deg / 1s (replaces Tailwind animate-spin) -->
<!-- __track : background ring (opacity 0.25) -->
<!-- __arc   : moving arc (opacity 0.75) -->

<!-- Sub-elements (ripple type) -->
<!-- __dot       : central pulsing dot -->
<!-- __ripple-1  : outer ripple wave (no delay) -->
<!-- __ripple-2  : outer ripple wave (delayed by --st-spinner-ripple-delay) -->

<!-- Consumer-overridable timing (@theme-registered, ripple type only) -->
<!-- --st-spinner-duration        default 2.8s -->
<!-- --st-spinner-ripple-delay    default 1.1s -->

<!-- Default-type rotation is hardcoded 1s linear infinite. SVG sizing is
     handled by the .st-spinner > svg child selector — no Tailwind utility
     is required on the inner SVG. -->\`}</CodeBlock>
        </Section>

        <Section
          id="badge"
          title="Badge — .st-badge"
          intro="Status descriptor. Pattern B (tone × shape): five variants × three appearances, all written as double-class selectors so every combination shares the same specificity. Includes --icon-only modifier for square icon-only chips."
          attributes={[
            {
              name: 'role',
              meaning:
                'Set role="img" on icon-only badges so the aria-label is exposed (a bare div is role generic and drops the name)',
              required: 'when --icon-only',
            },
            {
              name: 'aria-label',
              meaning: 'Required for icon-only badges (no visible text)',
              required: 'when --icon-only',
            },
          ]}
        >
          <div className="cssapi-doc__stack">
            <div className="cssapi-doc__row cssapi-doc__row--tight">
              <span className="cssapi-doc__col-narrow cssapi-doc__label">subtle</span>
              <div className="st-badge st-badge--neutral st-badge--subtle st-badge--md">
                neutral
              </div>
              <div className="st-badge st-badge--success st-badge--subtle st-badge--md">
                success
              </div>
              <div className="st-badge st-badge--error st-badge--subtle st-badge--md">error</div>
              <div className="st-badge st-badge--warning st-badge--subtle st-badge--md">
                warning
              </div>
              <div className="st-badge st-badge--info st-badge--subtle st-badge--md">info</div>
            </div>
            <div className="cssapi-doc__row cssapi-doc__row--tight">
              <span className="cssapi-doc__col-narrow cssapi-doc__label">solid</span>
              <div className="st-badge st-badge--neutral st-badge--solid st-badge--md">neutral</div>
              <div className="st-badge st-badge--success st-badge--solid st-badge--md">success</div>
              <div className="st-badge st-badge--error st-badge--solid st-badge--md">error</div>
              <div className="st-badge st-badge--warning st-badge--solid st-badge--md">warning</div>
              <div className="st-badge st-badge--info st-badge--solid st-badge--md">info</div>
            </div>
            <div className="cssapi-doc__row cssapi-doc__row--tight">
              <span className="cssapi-doc__col-narrow cssapi-doc__label">outline</span>
              <div className="st-badge st-badge--neutral st-badge--outline st-badge--md">
                neutral
              </div>
              <div className="st-badge st-badge--success st-badge--outline st-badge--md">
                success
              </div>
              <div className="st-badge st-badge--error st-badge--outline st-badge--md">error</div>
              <div className="st-badge st-badge--warning st-badge--outline st-badge--md">
                warning
              </div>
              <div className="st-badge st-badge--info st-badge--outline st-badge--md">info</div>
            </div>
          </div>
          <CodeBlock>{\`<!-- variant × appearance combination resolved by double-class selectors -->
<span class="st-badge st-badge--success st-badge--subtle st-badge--md">Saved</span>
<span class="st-badge st-badge--error st-badge--solid st-badge--md">Failed</span>
<span class="st-badge st-badge--info st-badge--outline st-badge--md">Beta</span>

<!-- Icon-only — square, padded; requires role="img" + aria-label -->
<span class="st-badge st-badge--success st-badge--subtle st-badge--md st-badge--icon-only"
      role="img" aria-label="Done">
  <svg aria-hidden="true">…</svg>
</span>

<!-- Modifier vocabulary -->
<!-- variant    : --neutral | --success | --error | --warning | --info -->
<!-- appearance : --subtle | --solid | --outline
                  (all three are first-class; emit alongside variant) -->
<!-- size       : --sm | --md | --lg -->
<!-- icon-only  : --icon-only (presence-only; square aspect ratio) -->\`}</CodeBlock>
        </Section>

        <Section
          id="callout"
          title="Callout — .st-callout"
          intro="Inline status block. Pattern B (tone × shape): five variants × two appearances. Sub-elements (__icon / __content / __title / __body / __action) sit directly under the block — layout (display: flex) is on .st-callout itself, with align-items auto-switching between center (single-content) and start (multi-line, via :has()). No default ARIA role — pass role=&quot;status&quot; (polite) or role=&quot;alert&quot; (assertive) for dynamic callouts."
          attributes={[
            {
              name: 'role',
              meaning:
                '"status" (polite) or "alert" (assertive) for dynamic callouts; omit for static',
              required: 'when-dynamic',
            },
            {
              name: 'aria-hidden="true" (on icon SVG)',
              meaning: 'The icon is decorative; the title text carries the meaning',
              required: 'always (icon)',
            },
          ]}
        >
          <div className="cssapi-doc__stack">
            <div className="st-callout st-callout--info st-callout--subtle">
              <svg
                className="st-callout__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <div className="st-callout__content">
                <div className="st-callout__title">Heads up</div>
                <div className="st-callout__body">
                  Subtle appearance — tinted background, tone color text.
                </div>
              </div>
            </div>
            <div className="st-callout st-callout--error st-callout--solid">
              <svg
                className="st-callout__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" x2="12" y1="8" y2="12" />
                <line x1="12" x2="12.01" y1="16" y2="16" />
              </svg>
              <div className="st-callout__content">
                <div className="st-callout__title">Failed</div>
                <div className="st-callout__body">
                  Solid appearance — saturated fill, inverted foreground.
                </div>
              </div>
            </div>
          </div>
          <CodeBlock>{\`<!-- Layout is on .st-callout itself — sub-elements sit directly under it -->
<div class="st-callout st-callout--info st-callout--subtle">
  <svg class="st-callout__icon" aria-hidden="true">…</svg>
  <div class="st-callout__content">
    <div class="st-callout__title">Heads up</div>
    <div class="st-callout__body">…</div>
  </div>
</div>

<!-- Action sits below the body (in __content); close is a dedicated corner button -->
<div class="st-callout st-callout--warning st-callout--subtle">
  <svg class="st-callout__icon" aria-hidden="true">…</svg>
  <div class="st-callout__content">
    <div class="st-callout__title">Unsaved changes</div>
    <div class="st-callout__body">…</div>
    <div class="st-callout__action"><button>Save now</button></div>
  </div>
  <button type="button" class="st-callout__close" aria-label="Close">…</button>
</div>

<!-- Modifier vocabulary -->
<!-- variant    : --neutral | --success | --error | --warning | --info -->
<!-- appearance : --subtle | --solid
                  (both first-class; emit alongside variant) -->

<!-- Sub-elements -->
<!-- __icon    : variant icon wrapper (sizes itself to 20px square) -->
<!-- __content : title + body + action column (flex-col, fills remaining space) -->
<!-- __title   : bold heading -->
<!-- __body    : description content -->
<!-- __action  : action slot, below the body (align-self: flex-start) -->
<!-- __close   : dedicated bare close (X) button, top-right (NOT .st-btn) -->

<!-- Layout alignment is automatic:
       - title-only or body-only → align-items: center
       - title AND body present  → align-items: flex-start  (via :has()) -->\`}</CodeBlock>
        </Section>

        <Section
          id="button"
          title="Button — .st-btn"
          intro="Action element. Pattern A (single-axis role): six variants × three sizes plus the --icon-only modifier. Loading state is signalled by aria-busy='true' alongside disabled; CSS routes the cursor to wait and fades the content / spinner overlay sub-elements. The link variant uses a flat DOM (no overlay / content wrapper) and inherits font-size by default so a <a class='st-btn st-btn--link'> embedded in a paragraph follows the surrounding text."
          attributes={[
            {
              name: 'type="button"',
              meaning: 'Avoid implicit form submission on <button>',
              required: 'when inside <form>',
            },
            {
              name: 'aria-label',
              meaning: 'Required for icon-only buttons (no visible text)',
              required: 'when --icon-only',
            },
            {
              name: 'aria-busy="true" + disabled',
              meaning:
                'Loading state — CSS reveals the spinner overlay and switches cursor to wait',
              required: 'while loading',
            },
            {
              name: 'aria-hidden on spinner overlay',
              meaning: 'Set on .st-btn__spinner-overlay when NOT loading (hide from a11y tree)',
              required: 'always (toggle inverse of loading)',
            },
          ]}
        >
          <div className="cssapi-doc__stack">
            <div className="cssapi-doc__row cssapi-doc__row--tight">
              <button type="button" className="st-btn st-btn--primary st-btn--md">
                <span className="st-btn__spinner-overlay" aria-hidden="true" />
                <span className="st-btn__content">Primary</span>
              </button>
              <button type="button" className="st-btn st-btn--secondary st-btn--md">
                <span className="st-btn__spinner-overlay" aria-hidden="true" />
                <span className="st-btn__content">Secondary</span>
              </button>
              <button type="button" className="st-btn st-btn--tertiary st-btn--md">
                <span className="st-btn__spinner-overlay" aria-hidden="true" />
                <span className="st-btn__content">Tertiary</span>
              </button>
              <button type="button" className="st-btn st-btn--destructive st-btn--md">
                <span className="st-btn__spinner-overlay" aria-hidden="true" />
                <span className="st-btn__content">Destructive</span>
              </button>
            </div>
            <div className="cssapi-doc__row cssapi-doc__row--tight">
              <button type="button" className="st-btn st-btn--link st-btn--sm">
                Small link
              </button>
              <button type="button" className="st-btn st-btn--link st-btn--md">
                Medium link
              </button>
              <button type="button" className="st-btn st-btn--link st-btn--lg">
                Large link
              </button>
            </div>
          </div>
          <CodeBlock>{\`<!-- Non-link variants — keep the __spinner-overlay + __content structure -->
<button type="button" class="st-btn st-btn--primary st-btn--md">
  <span class="st-btn__spinner-overlay" aria-hidden="true">
    <!-- Spinner SVG, only visible when host has aria-busy="true" -->
  </span>
  <span class="st-btn__content">Save</span>
</button>

<!-- Loading — set both aria-busy and disabled; remove aria-hidden from overlay -->
<button type="button" class="st-btn st-btn--primary st-btn--md"
        aria-busy="true" disabled>
  <span class="st-btn__spinner-overlay">…spinner…</span>
  <span class="st-btn__content">Saving</span>
</button>

<!-- Icon-only — add --icon-only and aria-label -->
<button type="button" class="st-btn st-btn--primary st-btn--md st-btn--icon-only"
        aria-label="Add">
  <span class="st-btn__spinner-overlay" aria-hidden="true"></span>
  <span class="st-btn__content"><svg aria-hidden="true">…</svg></span>
</button>

<!-- Link — flat DOM, no overlay / content wrapper. Size modifier only
     affects font-size; height + padding stay at zero / inherit. -->
<a href="/docs" class="st-btn st-btn--link st-btn--md">Docs</a>

<!-- Modifier vocabulary -->
<!-- variant   : --primary | --secondary | --tertiary | --inverted | --destructive | --link -->
<!-- size      : --sm | --md | --lg
                 (link uses these for font-size only; height/padding reset) -->
<!-- icon-only : --icon-only (presence-only; square aspect ratio) -->

<!-- Sub-elements (non-link variants only) -->
<!-- __spinner-overlay : absolute-positioned loading box (CSS shows on [aria-busy]) -->
<!-- __content         : inline-flex row holding icon + children (CSS fades on [aria-busy]) -->

<!-- State attributes -->
<!-- :disabled                       — standard disabled treatment -->
<!-- [aria-busy="true"]:disabled     — restores variant colour + cursor: wait -->\`}</CodeBlock>
        </Section>

        <Section
          id="checkbox"
          title="Checkbox — .st-checkbox + .st-checkbox-wrapper"
          intro="Two blocks: the wrapper carries the inline-flex layout for [checkbox] + <label>; the inner block is the Radix Root (the actual button). The label's font-size is derived from the inner checkbox's size modifier via :has(), so vanilla HTML consumers only set the size class on the checkbox itself."
          attributes={[
            {
              name: 'role="checkbox"',
              meaning: 'Schatten renders Radix Root which already provides the role',
              required: 'always (Radix-provided)',
            },
            {
              name: 'aria-checked',
              meaning: '"true" / "false" / "mixed" (mixed for indeterminate)',
              required: 'always',
            },
            {
              name: 'data-state',
              meaning:
                '"checked" / "unchecked" / "indeterminate" — drives the indicator visibility',
              required: 'always',
            },
            {
              name: 'aria-invalid="true"',
              meaning: 'Error state — CSS shifts border + bg-subtle + focus-ring',
              required: 'when in error',
            },
            {
              name: '<label for={id}>',
              meaning: 'Associates with the checkbox via id (the wrapper sees it)',
              required: 'when label present',
            },
          ]}
        >
          <div className="cssapi-doc__stack">
            <div className="cssapi-doc__row cssapi-doc__row--wide">
              <div className="st-checkbox-wrapper">
                {/* biome-ignore lint/a11y/useSemanticElements: Mirrors Radix's
                 * Checkbox.Root output — vanilla HTML consumers replicate the
                 * <button role="checkbox"> shape, not <input type="checkbox">. */}
                <button
                  type="button"
                  id="doc-cb-1"
                  role="checkbox"
                  aria-checked={false}
                  data-state="unchecked"
                  className="st-checkbox st-checkbox--md"
                >
                  <span className="st-checkbox__indicator">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </button>
                <label htmlFor="doc-cb-1" className="st-checkbox-wrapper__label">
                  Unchecked
                </label>
              </div>
              <div className="st-checkbox-wrapper">
                {/* biome-ignore lint/a11y/useSemanticElements: see preceding comment */}
                <button
                  type="button"
                  id="doc-cb-2"
                  role="checkbox"
                  aria-checked={true}
                  data-state="checked"
                  className="st-checkbox st-checkbox--md"
                >
                  <span className="st-checkbox__indicator">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </button>
                <label htmlFor="doc-cb-2" className="st-checkbox-wrapper__label">
                  Checked
                </label>
              </div>
              <div className="st-checkbox-wrapper">
                {/* biome-ignore lint/a11y/useSemanticElements: see preceding comment */}
                <button
                  type="button"
                  id="doc-cb-3"
                  role="checkbox"
                  aria-checked="mixed"
                  data-state="indeterminate"
                  className="st-checkbox st-checkbox--md"
                >
                  <span className="st-checkbox__indicator">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8H13" stroke="currentColor" strokeWidth="2.5" />
                    </svg>
                  </span>
                </button>
                <label htmlFor="doc-cb-3" className="st-checkbox-wrapper__label">
                  Indeterminate
                </label>
              </div>
            </div>
          </div>
          <CodeBlock>{\`<div class="st-checkbox-wrapper">
  <button type="button" id="terms"
          role="checkbox" aria-checked="false"
          data-state="unchecked"
          class="st-checkbox st-checkbox--md">
    <span class="st-checkbox__indicator">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="…" fill="currentColor" />
      </svg>
    </span>
  </button>
  <label for="terms" class="st-checkbox-wrapper__label">Accept terms</label>
</div>

<!-- Modifier vocabulary -->
<!-- size: --sm (16px) | --md (20px) | --lg (24px) -->

<!-- Sub-elements -->
<!-- .st-checkbox-wrapper          — outer flex container (label sizing derived via :has) -->
<!-- .st-checkbox-wrapper__label   — internal <label> -->
<!-- .st-checkbox__indicator       — absolute-positioned check / minus icon
                                      (hidden via CSS when [data-state="unchecked"]) -->

<!-- State attributes -->
<!-- [data-state]      — "checked" / "unchecked" / "indeterminate" -->
<!-- [aria-invalid]    — error styling -->
<!-- :disabled         — disabled tokens (wrapper :has() also picks this up) -->\`}</CodeBlock>
        </Section>

        <Section
          id="switch"
          title="Switch — .st-switch + .st-switch-wrapper"
          intro="On/off toggle. Same wrapper + block shape as Checkbox. The thumb's position and the check-icon's opacity are both driven by .st-switch[data-state='checked'] descendant selectors — no Tailwind 'group' utility on the JSX."
          attributes={[
            {
              name: 'role="switch"',
              meaning: 'Radix Root provides the role',
              required: 'always (Radix-provided)',
            },
            {
              name: 'aria-checked',
              meaning: '"true" / "false" — switches are binary',
              required: 'always',
            },
            {
              name: 'data-state',
              meaning: '"checked" / "unchecked" — drives thumb position + check icon visibility',
              required: 'always',
            },
            {
              name: 'aria-invalid="true"',
              meaning: 'Error state — CSS shifts border + bg + checked-state bg to error tokens',
              required: 'when in error',
            },
          ]}
        >
          <div className="cssapi-doc__stack">
            <div className="cssapi-doc__row cssapi-doc__row--wide">
              <div className="st-switch-wrapper">
                <button
                  type="button"
                  id="doc-sw-1"
                  role="switch"
                  aria-checked={false}
                  data-state="unchecked"
                  className="st-switch st-switch--md"
                >
                  <span className="st-switch__check">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <span className="st-switch__thumb" data-state="unchecked" />
                </button>
                <label htmlFor="doc-sw-1" className="st-switch-wrapper__label">
                  Off
                </label>
              </div>
              <div className="st-switch-wrapper">
                <button
                  type="button"
                  id="doc-sw-2"
                  role="switch"
                  aria-checked={true}
                  data-state="checked"
                  className="st-switch st-switch--md"
                >
                  <span className="st-switch__check">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <span className="st-switch__thumb" data-state="checked" />
                </button>
                <label htmlFor="doc-sw-2" className="st-switch-wrapper__label">
                  On
                </label>
              </div>
            </div>
          </div>
          <CodeBlock>{\`<div class="st-switch-wrapper">
  <button type="button" id="notifications"
          role="switch" aria-checked="false"
          data-state="unchecked"
          class="st-switch st-switch--md">
    <span class="st-switch__check">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="…" fill="currentColor" />
      </svg>
    </span>
    <span class="st-switch__thumb" data-state="unchecked"></span>
  </button>
  <label for="notifications" class="st-switch-wrapper__label">Notifications</label>
</div>

<!-- Modifier vocabulary -->
<!-- size: --sm | --md | --lg (track width × height pairs) -->

<!-- Sub-elements -->
<!-- .st-switch-wrapper          — outer flex container (cursor: pointer) -->
<!-- .st-switch-wrapper__label   — internal <label> -->
<!-- .st-switch__thumb           — sliding circle (translate driven by parent [data-state]) -->
<!-- .st-switch__check           — checkmark icon (opacity driven by parent [data-state]) -->

<!-- State attributes -->
<!-- [data-state]      — "checked" / "unchecked" -->
<!-- [aria-invalid]    — error styling -->
<!-- :disabled         — disabled tokens -->\`}</CodeBlock>
        </Section>

        <Section
          id="input"
          title="Input — .st-input-wrapper + .st-input"
          intro="Single-line text input. Two blocks: the wrapper carries the flex row, border, background, focus ring, and the disabled / readOnly / error surfaces; the inner .st-input is just flex-1 with inherited font + color. State (aria-invalid / read-only / disabled) is read off the inner input via :has() — vanilla HTML consumers set the attributes on the <input> and the wrapper restyles automatically. Sub-elements .st-input__icon-left/right and .st-input__text-left/right inherit sizing from the wrapper size modifier."
          attributes={[
            {
              name: '<label for={id}>',
              meaning: 'Pairs with the inner input via id',
              required: 'when externally labelled',
            },
            {
              name: 'aria-invalid="true"',
              meaning:
                'Error state — wrapper recolors border + background via .st-input-wrapper:has(.st-input[aria-invalid="true"])',
              required: 'when in error',
            },
            {
              name: 'readonly',
              meaning: 'Warm-tint readOnly surface; value still focusable',
              required: 'when display-only',
            },
            {
              name: 'disabled',
              meaning: 'Disabled tokens; cursor flips to not-allowed',
              required: 'when not interactable',
            },
            {
              name: 'aria-describedby',
              meaning: 'Links to description / error message id (Schatten <Field> auto-wires this)',
              required: 'when description present',
            },
          ]}
        >
          <div className="cssapi-doc__stack cssapi-doc__col-form">
            <div className="st-input-wrapper st-input-wrapper--md">
              <input
                type="text"
                placeholder="Default"
                className="st-input"
                aria-label="doc-input-default"
              />
            </div>
            <div className="st-input-wrapper st-input-wrapper--md">
              <span className="st-input__text-left">$</span>
              <input
                type="number"
                placeholder="0.00"
                className="st-input"
                aria-label="doc-input-amount"
              />
              <span className="st-input__text-right">USD</span>
            </div>
            <div className="st-input-wrapper st-input-wrapper--md">
              <input
                type="text"
                placeholder="Error"
                className="st-input"
                aria-invalid="true"
                aria-label="doc-input-error"
              />
            </div>
            <div className="st-input-wrapper st-input-wrapper--md">
              <input
                type="text"
                defaultValue="Read-only"
                readOnly
                className="st-input"
                aria-label="doc-input-readonly"
              />
            </div>
            <div className="st-input-wrapper st-input-wrapper--md">
              <input
                type="text"
                defaultValue="Disabled"
                disabled
                className="st-input"
                aria-label="doc-input-disabled"
              />
            </div>
          </div>
          <CodeBlock>{\`<div class="st-input-wrapper st-input-wrapper--md">
  <input id="email" type="email" class="st-input" placeholder="you@example.com" />
</div>

<!-- With text adornments -->
<div class="st-input-wrapper st-input-wrapper--md">
  <span class="st-input__text-left">$</span>
  <input id="amount" type="number" class="st-input" placeholder="0.00" />
  <span class="st-input__text-right">USD</span>
</div>

<!-- With icon adornments — inline SVG carries the sub-element class -->
<div class="st-input-wrapper st-input-wrapper--md">
  <svg class="st-input__icon-left" aria-hidden="true">…</svg>
  <input id="search" type="search" class="st-input" placeholder="Search" />
</div>

<!-- Error state — wrapper restyles via :has() -->
<div class="st-input-wrapper st-input-wrapper--md">
  <input class="st-input" aria-invalid="true" />
</div>

<!-- Date input — JSX emits the .st-input--date derived modifier -->
<div class="st-input-wrapper st-input-wrapper--md">
  <input type="date" class="st-input st-input--date" />
</div>

<!-- Modifier vocabulary -->
<!-- wrapper size: --sm | --md | --lg (height + padding + gap + font) -->
<!-- input --date: presence-only; emit when type is one of
                   date / datetime-local / month / week / time -->

<!-- Sub-elements -->
<!-- .st-input-wrapper          outer flex container (focus ring via :has) -->
<!-- .st-input                  inner <input> (font/color inherit) -->
<!-- .st-input__icon-left/right leading/trailing decorative SVG -->
<!-- .st-input__text-left/right leading/trailing text span -->

<!-- State (all on the inner <input>) -->
<!-- [aria-invalid="true"] — error tokens -->
<!-- :read-only            — warm readOnly surface -->
<!-- :disabled             — disabled tokens (wins on source order) -->

<!-- NB: wrapper-click → focus-input is React-only ergonomics.
     Vanilla HTML consumers click the <input> itself. -->\`}</CodeBlock>
        </Section>

        <Section
          id="textarea"
          title="Textarea — .st-textarea"
          intro="Multi-line text input. Single-element primitive: all state (aria-invalid / read-only / disabled) lives on the same <textarea>, so precedence is plain CSS source order (default < error < readOnly < disabled). Same focus ring shape as Input / Checkbox / Switch."
          attributes={[
            {
              name: '<label for={id}>',
              meaning: 'Pairs with the textarea via id',
              required: 'when externally labelled',
            },
            {
              name: 'aria-invalid="true"',
              meaning: 'Error state — border + bg-subtle + error focus ring',
              required: 'when in error',
            },
            {
              name: 'readonly',
              meaning: 'Warm-tint readOnly surface',
              required: 'when display-only',
            },
            {
              name: 'disabled',
              meaning: 'Disabled tokens; wins over readOnly + error on source order',
              required: 'when not interactable',
            },
          ]}
        >
          <div className="cssapi-doc__stack cssapi-doc__col-form">
            <textarea
              rows={3}
              placeholder="Default"
              className="st-textarea st-textarea--md"
              aria-label="doc-textarea-default"
            />
            <textarea
              rows={2}
              placeholder="Error"
              className="st-textarea st-textarea--md"
              aria-invalid="true"
              aria-label="doc-textarea-error"
            />
            <textarea
              rows={2}
              defaultValue="Read-only"
              readOnly
              className="st-textarea st-textarea--md"
              aria-label="doc-textarea-readonly"
            />
            <textarea
              rows={2}
              defaultValue="Disabled"
              disabled
              className="st-textarea st-textarea--md"
              aria-label="doc-textarea-disabled"
            />
          </div>
          <CodeBlock>{\`<textarea id="bio" rows="4" class="st-textarea st-textarea--md"
          placeholder="Tell us about yourself"></textarea>

<!-- Error -->
<textarea class="st-textarea st-textarea--md" aria-invalid="true"></textarea>

<!-- ReadOnly + error (readOnly wins visually via source order;
     aria-invalid still announces the error to AT) -->
<textarea class="st-textarea st-textarea--md" readonly aria-invalid="true">…</textarea>

<!-- Modifier vocabulary -->
<!-- size: --sm | --md | --lg (padding + font-size + line-height) -->

<!-- State (all on the <textarea> itself) -->
<!-- [aria-invalid="true"] — error tokens -->
<!-- :read-only            — warm readOnly surface -->
<!-- :disabled             — disabled tokens (wins on source order) -->\`}</CodeBlock>
        </Section>

        <Section
          id="radio"
          title="Radio — .st-radio-group + .st-radio-wrapper + .st-radio"
          intro="Single-select group. Three nested levels: the group root (Radix RadioGroup.Root), the per-item wrapper carrying the [radio] + <label> row, and the inner Radix RadioGroup.Item. Radix unmounts the indicator when unchecked, so vanilla HTML consumers omit the .st-radio__indicator element entirely for unchecked items (compare with Checkbox where the indicator is always in the tree)."
          attributes={[
            {
              name: 'role="radiogroup" (on the group root)',
              meaning: 'Radix RadioGroup.Root provides the role',
              required: 'always (Radix-provided)',
            },
            {
              name: 'role="radio"',
              meaning: 'Radix RadioGroup.Item provides the role',
              required: 'always (Radix-provided)',
            },
            {
              name: 'aria-checked',
              meaning: '"true" or "false" — radios are binary within the group',
              required: 'always',
            },
            {
              name: 'data-state',
              meaning: '"checked" / "unchecked" — drives indicator presence',
              required: 'always',
            },
            {
              name: 'aria-invalid="true"',
              meaning: 'Error state — border + bg-subtle + focus-ring re-colour',
              required: 'when in error',
            },
            {
              name: '<label for={id}>',
              meaning: 'Associates with the radio via id (the wrapper sees it)',
              required: 'when label present',
            },
          ]}
        >
          <div className="cssapi-doc__stack">
            <div role="radiogroup" className="st-radio-group">
              <div className="st-radio-wrapper">
                {/* biome-ignore lint/a11y/useSemanticElements: Mirrors Radix's
                 * RadioGroup.Item output — vanilla HTML consumers replicate the
                 * <button role="radio"> shape, not <input type="radio">. */}
                <button
                  type="button"
                  id="doc-radio-a"
                  role="radio"
                  aria-checked={false}
                  data-state="unchecked"
                  className="st-radio st-radio--md"
                />
                <label htmlFor="doc-radio-a" className="st-radio-wrapper__label">
                  Option A
                </label>
              </div>
              <div className="st-radio-wrapper">
                {/* biome-ignore lint/a11y/useSemanticElements: see preceding comment */}
                <button
                  type="button"
                  id="doc-radio-b"
                  role="radio"
                  aria-checked={true}
                  data-state="checked"
                  className="st-radio st-radio--md"
                >
                  <span className="st-radio__indicator">
                    <span className="st-radio__dot" />
                  </span>
                </button>
                <label htmlFor="doc-radio-b" className="st-radio-wrapper__label">
                  Option B (selected)
                </label>
              </div>
              <div className="st-radio-wrapper">
                {/* biome-ignore lint/a11y/useSemanticElements: see preceding comment */}
                <button
                  type="button"
                  id="doc-radio-c"
                  role="radio"
                  aria-checked={false}
                  data-state="unchecked"
                  disabled
                  className="st-radio st-radio--md"
                />
                <label htmlFor="doc-radio-c" className="st-radio-wrapper__label">
                  Option C (disabled)
                </label>
              </div>
            </div>
          </div>
          <CodeBlock>{\`<div role="radiogroup" class="st-radio-group">
  <div class="st-radio-wrapper">
    <button type="button" id="r-a"
            role="radio" aria-checked="false"
            data-state="unchecked"
            class="st-radio st-radio--md"></button>
    <label for="r-a" class="st-radio-wrapper__label">Option A</label>
  </div>
  <div class="st-radio-wrapper">
    <button type="button" id="r-b"
            role="radio" aria-checked="true"
            data-state="checked"
            class="st-radio st-radio--md">
      <!-- Radix unmounts this in unchecked state — omit it for unchecked items -->
      <span class="st-radio__indicator">
        <span class="st-radio__dot"></span>
      </span>
    </button>
    <label for="r-b" class="st-radio-wrapper__label">Option B</label>
  </div>
</div>

<!-- Modifier vocabulary -->
<!-- radio size: --sm (16px) | --md (20px) | --lg (24px)
                 (label sizing + dot sizing both derive via :has()) -->

<!-- Sub-elements -->
<!-- .st-radio-group           group root (flex-col gap-2; consumer
                                 className wins for horizontal layouts) -->
<!-- .st-radio-wrapper         per-item flex row -->
<!-- .st-radio-wrapper__label  internal <label> -->
<!-- .st-radio__indicator      absolute-positioned centring wrapper
                                 (omit when unchecked — Radix unmounts it) -->
<!-- .st-radio__dot            inner filled circle (background: currentColor) -->

<!-- State attributes -->
<!-- [data-state]      "checked" / "unchecked" — drives indicator presence -->
<!-- [aria-invalid]    error styling -->
<!-- :disabled         disabled tokens (wrapper :has() recolours label too) -->\`}</CodeBlock>
        </Section>

        <Section
          id="toast"
          title="Toast — .st-toast"
          intro="Transient notification rendered by Sonner via toast.custom(), so the body markup is Schatten's — same .st-toast structure as Callout, with a real lv1 Button for the action / close. The .st-toast block uses Pattern B (tone × shape) double-class selectors. Sonner owns the wrapper, viewport positioning, stacking, swipe, enter/exit animation, and auto-dismiss (no .st-toaster class, no [data-state] / [data-swipe] hooks since #318). Vanilla HTML consumers get the visual shell only; the toast() / <Toaster> JS is required for any behavior (區分 D — JS 必須)."
          attributes={[
            {
              name: 'aria-live',
              meaning:
                'Announcement politeness — in the React path Sonner provides a dedicated live region; a vanilla consumer pairs role="status"/"alert" + aria-live on the toast',
              required: 'vanilla only',
            },
            {
              name: 'aria-label',
              meaning: 'On the close / action Button (Schatten sets "Close" on the close Button)',
              required: 'always',
            },
          ]}
        >
          <p className="st-text st-text--body st-text--sm st-text--muted mb-3">
            The toaster renders fixed-positioned against the viewport, so an inline live preview
            here would visually overlap the rest of the reference page. See Components/lv1/Toast for
            the rendered behaviour; the snippet below is the markup contract.
          </p>
          <CodeBlock>{\`<!-- Schatten renders this via toast.custom() — same shape as Callout -->
<div class="st-toast st-toast--success st-toast--subtle">
  <svg class="st-toast__icon" aria-hidden="true">…</svg>
  <div class="st-toast__content">
    <div class="st-toast__title">Saved</div>
    <div class="st-toast__description">…</div>
    <!-- action (when present) sits below the description -->
    <button class="st-btn st-btn--tertiary st-btn--sm st-toast__action">Undo</button>
  </div>
  <!-- otherwise a dedicated corner close button — action XOR close -->
  <button type="button" class="st-toast__close" aria-label="Close">…</button>
</div>

<!-- Modifier vocabulary -->
<!-- .st-toast variant (tone, Pattern B axis 1):
       --neutral | --success | --error | --warning | --info -->
<!-- .st-toast appearance (shape, Pattern B axis 2):
       --subtle | --solid -->

<!-- Position is a <Toaster position> prop (→ Sonner), NOT a CSS class.
     There is no .st-toaster--* viewport class since #318. -->

<!-- Sub-elements (mirror Callout) -->
<!-- .st-toast__icon         variant icon / loading spinner (20px) -->
<!-- .st-toast__content      title + description + action column (min-w-0, flex-col) -->
<!-- .st-toast__action       action <Button>, below the description (align-self: flex-start) -->
<!-- .st-toast__close        dedicated bare close (X) button, top-right (NOT .st-btn) -->
<!-- .st-toast__title        bold heading -->
<!-- .st-toast__description  optional body; with a title, triggers icon-top
                             alignment via :has(title):has(description) -->

<!-- Loading: Toast.tsx renders a <Spinner class="st-toast__icon"> in place
     of the variant icon; there is no .st-toast--loading class. -->

<!-- Sonner owns positioning / stacking / swipe / enter-exit / auto-dismiss.
     Vanilla HTML gets the visual shell only. -->\`}</CodeBlock>
        </Section>

        <Section
          id="dialog"
          title="Dialog — .st-dialog__*"
          intro="Modal overlay + content panel mounted into a portal. Dialog has no .st-dialog block root: Radix's Root emits no DOM, and Overlay + Content are sibling portal children. The 12 sub-element classes below are the SSOT. Vanilla HTML consumers DO NOT get Radix's focus trap, ESC dismissal, or aria-* auto-wiring — those must be implemented separately if needed."
          attributes={[
            {
              name: 'role="dialog"',
              meaning: 'Identifies the content panel as a dialog',
              required: 'always (vanilla)',
            },
            {
              name: 'aria-modal="true"',
              meaning: 'Tells assistive tech the dialog blocks the rest of the page',
              required: 'always (vanilla)',
            },
            {
              name: 'aria-labelledby',
              meaning: 'Points at the .st-dialog__title id',
              required: 'always (vanilla)',
            },
            {
              name: 'aria-describedby',
              meaning: 'Points at the .st-dialog__description id (when present)',
              required: 'when description is rendered',
            },
            {
              name: 'aria-label',
              meaning: 'On the close button',
              required: 'always',
            },
          ]}
        >
          <p className="st-text st-text--body st-text--sm st-text--muted mb-3">
            The dialog renders fixed-positioned at the viewport center. The static reference below
            shows the markup; in production the overlay covers the page and the content sits on top.
          </p>
          <CodeBlock>{\`<!-- DialogPrimitive.Root: no DOM output in React.
     For vanilla HTML, write the overlay + content as portal children. -->
<div class="st-dialog__overlay"></div>
<div class="st-dialog__content"
     role="dialog"
     aria-modal="true"
     aria-labelledby="dialog-title"
     aria-describedby="dialog-desc">
  <div class="st-dialog__header">
    <h2 id="dialog-title" class="st-dialog__title">Confirm action</h2>
    <p  id="dialog-desc"  class="st-dialog__description">
      Are you sure you want to proceed?
    </p>
  </div>
  <div class="st-dialog__body">
    <p>Optional body content. Long content scrolls inside the
       cap-height of the dialog frame.</p>
  </div>
  <div class="st-dialog__footer">
    <!-- Write the React DOM order (action first, so it is the first
         tabbable). The footer sub-element classes recover the visual
         order: stacked on mobile, "Delete … Cancel Confirm" from sm+.
         Cancel / sub-action (+ its separator) are optional. -->
    <button type="button"
            class="st-btn st-btn--primary st-btn--md st-dialog__action">Confirm</button>
    <button type="button"
            class="st-btn st-btn--secondary st-btn--md st-dialog__cancel">Cancel</button>
    <div class="st-separator st-separator--horizontal st-dialog__separator"
         aria-hidden="true"></div>
    <button type="button"
            class="st-btn st-btn--tertiary st-btn--md st-dialog__sub-action">Delete</button>
  </div>
  <div class="st-dialog__close">
    <button type="button"
            class="st-btn st-btn--tertiary st-btn--sm st-btn--icon-only"
            aria-label="Close">
      <svg aria-hidden="true">…</svg>
    </button>
  </div>
</div>

<!-- Sub-elements -->
<!-- .st-dialog__overlay      fixed-inset dim layer (z-modal-backdrop) -->
<!-- .st-dialog__content      fixed center-stage panel (z-modal) -->
<!-- .st-dialog__header       title + description block; reserves
                              padding-right for the close button -->
<!-- .st-dialog__title        Radix Title (h2 by default) -->
<!-- .st-dialog__description  Radix Description (optional, but
                              required by aria-describedby) -->
<!-- .st-dialog__body         children scroll region — capped height,
                              overflow-y-auto inside the frame -->
<!-- .st-dialog__footer       flex container; column on mobile, row on
                              sm+ -->
<!-- .st-dialog__action       footer action button; rightmost on sm+ -->
<!-- .st-dialog__cancel       footer cancel button; left of action on sm+ -->
<!-- .st-dialog__separator    rule above the sub-action; mobile only -->
<!-- .st-dialog__sub-action   footer sub-action button; pushed to the
                              left edge on sm+ -->
<!-- .st-dialog__close        absolute-positioned wrapper for the
                              close ✕ button (top-right) -->

<!-- State attributes (set by Radix in the React path; vanilla HTML
     consumers do NOT get the enter / exit animation) -->
<!-- [data-state="open"|"closed"]  on overlay AND content — drives the
                                    fade-in / fade-out keyframes -->

<!-- Consumer-overridable timing (public motion tokens, overlay tier) -->
<!-- open  uses --motion-overlay-enter + --motion-ease-enter   default 200ms -->
<!-- close uses --motion-overlay-exit  + --motion-ease-exit    default 150ms -->\`}</CodeBlock>
        </Section>

        <Section
          id="field"
          title="Field — .st-field"
          intro="Layout + a11y wrapper around a single form input. Stacks label / description / children / error vertically and pairs the external <label htmlFor> with the input id. Vanilla HTML consumers wire htmlFor / id / aria-describedby manually — the framework-agnostic CSS does not auto-wire ARIA."
          attributes={[
            {
              name: 'htmlFor (label) + id (input)',
              meaning: 'Pairs the external label with the form control',
              required: 'always when label is present',
            },
            {
              name: 'aria-describedby',
              meaning: 'Links the input to the description / error message id',
              required: 'when description or error is present',
            },
            {
              name: 'aria-invalid="true"',
              meaning:
                'Set on the inner input to drive the error visual (NOT on the .st-field root)',
              required: 'when the value is invalid',
            },
            {
              name: 'data-error="true"',
              meaning:
                'Observability hook on .st-field root — does NOT drive built-in visuals; consumers may attach external styling to it',
              required: 'optional (mirror of aria-invalid for external observability)',
            },
            {
              name: 'data-disabled="true"',
              meaning: 'Set on .st-field root when the field is disabled',
              required: 'optional',
            },
          ]}
        >
          <div className="cssapi-doc__col-form cssapi-doc__stack">
            <div className="st-field">
              <div className="st-field__label-row">
                <label htmlFor="cssapi-field-email" className="st-field__label">
                  Email
                </label>
              </div>
              <div id="cssapi-field-email-desc" className="st-field__description">
                We never share your email
              </div>
              <div className="st-input-wrapper st-input-wrapper--md">
                <input
                  id="cssapi-field-email"
                  type="email"
                  className="st-input"
                  defaultValue="user@example.com"
                  aria-describedby="cssapi-field-email-desc"
                />
              </div>
            </div>
            <div className="st-field" data-error="true">
              <div className="st-field__label-row">
                <label htmlFor="cssapi-field-name" className="st-field__label">
                  Name
                  <span className="st-field__required-marker">*</span>
                </label>
              </div>
              <div className="st-input-wrapper st-input-wrapper--md">
                <input
                  id="cssapi-field-name"
                  className="st-input"
                  required
                  aria-invalid="true"
                  aria-describedby="cssapi-field-name-error"
                />
              </div>
              <p id="cssapi-field-name-error" className="st-field__error">
                Name is required
              </p>
            </div>
            <div className="st-field">
              <div className="st-field__label-row">
                <label htmlFor="cssapi-field-phone" className="st-field__label">
                  Phone
                </label>
                <div
                  className="st-badge st-badge--neutral st-badge--subtle st-badge--sm st-field__optional-badge"
                  aria-hidden="true"
                >
                  Optional
                </div>
              </div>
              <div className="st-input-wrapper st-input-wrapper--md">
                <input id="cssapi-field-phone" type="tel" className="st-input" />
              </div>
            </div>
            <div className="st-field">
              <div className="st-field__label-row">
                <label htmlFor="cssapi-field-contact" className="st-field__label">
                  Email
                </label>
                <div
                  className="st-badge st-badge--error st-badge--subtle st-badge--sm st-field__required-badge"
                  aria-hidden="true"
                >
                  Required
                </div>
              </div>
              <div className="st-input-wrapper st-input-wrapper--md">
                <input
                  id="cssapi-field-contact"
                  type="email"
                  className="st-input"
                  aria-required="true"
                />
              </div>
            </div>
          </div>
          <CodeBlock>{\`<!-- Basic field (label + description + input) -->
<div class="st-field">
  <div class="st-field__label-row">
    <label for="email" class="st-field__label">Email</label>
  </div>
  <div id="email-desc" class="st-field__description">
    We never share your email
  </div>
  <div class="st-input-wrapper st-input-wrapper--md">
    <input id="email" type="email" class="st-input"
           aria-describedby="email-desc">
  </div>
</div>

<!-- Required + error -->
<div class="st-field" data-error="true">
  <div class="st-field__label-row">
    <label for="name" class="st-field__label">
      Name<span class="st-field__required-marker">*</span>
    </label>
  </div>
  <div class="st-input-wrapper st-input-wrapper--md">
    <input id="name" class="st-input" required
           aria-invalid="true" aria-describedby="name-error">
  </div>
  <p id="name-error" class="st-field__error">Name is required</p>
</div>

<!-- Required badge (instead of the *) and optional badge: a Badge in the
     label row, outside the <label>, aria-hidden. Wire aria-required yourself.
     Use ONE convention per form: mark the required fields or the optional
     ones, never both. Needs the Badge CSS too (css/badge). -->
<div class="st-field">
  <div class="st-field__label-row">
    <label for="contact" class="st-field__label">Email</label>
    <div class="st-badge st-badge--error st-badge--subtle st-badge--sm st-field__required-badge"
         aria-hidden="true">Required</div>
  </div>
  <div class="st-input-wrapper st-input-wrapper--md">
    <input id="contact" type="email" class="st-input" aria-required="true">
  </div>
</div>
<div class="st-field">
  <div class="st-field__label-row">
    <label for="phone" class="st-field__label">Phone</label>
    <div class="st-badge st-badge--neutral st-badge--subtle st-badge--sm st-field__optional-badge"
         aria-hidden="true">Optional</div>
  </div>
  <div class="st-input-wrapper st-input-wrapper--md">
    <input id="phone" type="tel" class="st-input">
  </div>
</div>

<!-- Modifier vocabulary (derived from props in React; emit alongside .st-field) -->
<!-- flex grow:    --grow | --grow-0 -->
<!-- flex shrink:  --shrink | --shrink-0 -->
<!-- flex basis:   inline style="flex-basis: 12rem" (CSS values are arbitrary) -->

<!-- Sub-elements -->
<!-- .st-field__label-row       label + optional tooltip info icon  -->
<!-- .st-field__label           the <label htmlFor> for the input    -->
<!-- .st-field__required-marker the * span next to the label (part of the name) -->
<!-- .st-field__required-badge  red Badge replacing the * (aria-hidden)   -->
<!-- .st-field__optional-badge  neutral Badge for optional fields (aria-hidden) -->
<!-- .st-field__info            tooltip info icon (Lucide Info)      -->
<!-- .st-field__description     description <div>, linked by
                                aria-describedby (not a <label>) -->
<!-- .st-field__error           error <p> below the input            -->\`}</CodeBlock>
        </Section>

        <Section
          id="fieldset"
          title="FieldSet — .st-fieldset"
          intro="Group wrapper around multiple Field instances. Uses native <fieldset> + <legend> so disabling the fieldset cascades to every form control inside. Direction (column / row) and wrap layout live on the inner .st-fieldset__children wrapper."
          attributes={[
            {
              name: 'aria-describedby',
              meaning: 'Links the fieldset to its description / error message ids',
              required: 'when description or error is present',
            },
            {
              name: 'aria-invalid="true"',
              meaning: 'Set on the root <fieldset> when the group has an error',
              required: 'when isError is true',
            },
            {
              name: 'disabled',
              meaning:
                'Native <fieldset disabled> — browser cascades to every descendant form control automatically',
              required: 'when the group is disabled',
            },
            {
              name: 'data-error="true" / data-disabled="true"',
              meaning: 'Observability hooks mirroring aria-invalid / disabled',
              required: 'optional',
            },
          ]}
        >
          <fieldset className="st-fieldset" aria-describedby="cssapi-fs-desc">
            <legend className="st-fieldset__legend">Personal Info</legend>
            <p id="cssapi-fs-desc" className="st-fieldset__description">
              Optional details
            </p>
            <div className="st-fieldset__children">
              <div className="st-field">
                <div className="st-field__label-row">
                  <label htmlFor="cssapi-fs-first" className="st-field__label">
                    First name
                  </label>
                </div>
                <div className="st-input-wrapper st-input-wrapper--md">
                  <input id="cssapi-fs-first" className="st-input" />
                </div>
              </div>
              <div className="st-field">
                <div className="st-field__label-row">
                  <label htmlFor="cssapi-fs-last" className="st-field__label">
                    Last name
                  </label>
                </div>
                <div className="st-input-wrapper st-input-wrapper--md">
                  <input id="cssapi-fs-last" className="st-input" />
                </div>
              </div>
            </div>
          </fieldset>
          <CodeBlock>{\`<fieldset class="st-fieldset" aria-describedby="fs-desc">
  <legend class="st-fieldset__legend">Personal Info</legend>
  <p id="fs-desc" class="st-fieldset__description">Optional details</p>
  <div class="st-fieldset__children">
    <div class="st-field"> … </div>
    <div class="st-field"> … </div>
  </div>
  <!-- optional group-level error message -->
  <p id="fs-error" class="st-fieldset__error">Address is required</p>
</fieldset>

<!-- Modifier vocabulary (on .st-fieldset__children, not the root) -->
<!-- direction:  --row     (default = column, no modifier emitted) -->
<!-- wrap:       --wrap                                            -->

<!-- Structural CSS -->
<!-- The 1rem margin-top between header (legend or description) and
     children is driven by :has(> .st-fieldset__legend) /
     :has(> .st-fieldset__description) selectors — header presence is
     determined by the DOM shape itself. No "hasHeader" class is needed
     on the root. -->

<!-- Sub-elements -->
<!-- .st-fieldset__legend       the <legend> (HTML-mandated first child) -->
<!-- .st-fieldset__description  description <p> below the legend         -->
<!-- .st-fieldset__children     inner <div> flex container with the
                                actual fields                            -->
<!-- .st-fieldset__error        group-level error <p>                    -->\`}</CodeBlock>
        </Section>

        <Section
          id="card"
          title="Card — .st-card"
          intro="Surface container. Out-of-pattern single axis: variant toggles the background — --filled (surface fill + --shadow-card) vs --plain (transparent, border only). The bare .st-card is a layout shell with no fill or shadow, so always pair it with --filled or --plain (with no modifier it degrades to the plain look). Sub-elements (__header / __title / __description / __content / __footer) sit directly under the block; region padding is per-region, with a :first-child rule restoring top padding when content or footer leads."
        >
          <div className="cssapi-doc__row">
            <div className="st-card st-card--filled" style={{ width: '13rem' }}>
              <div className="st-card__header">
                <div className="st-card__title">Filled</div>
                <div className="st-card__description">surface + shadow</div>
              </div>
              <div className="st-card__content">Raised card.</div>
            </div>
            <div className="st-card st-card--plain" style={{ width: '13rem' }}>
              <div className="st-card__header">
                <div className="st-card__title">Plain</div>
                <div className="st-card__description">transparent, border only</div>
              </div>
              <div className="st-card__content">Surface shows through.</div>
            </div>
          </div>
          <CodeBlock>{\`<!-- variant toggles the background; always pair .st-card with a modifier -->
<div class="st-card st-card--filled">
  <div class="st-card__header">
    <div class="st-card__title">Title</div>
    <div class="st-card__description">Description</div>
  </div>
  <div class="st-card__content">…</div>
  <div class="st-card__footer">…</div>
</div>

<!-- Modifier vocabulary -->
<!-- variant: --filled (default; surface + --shadow-card) | --plain (transparent) -->
<!-- bare .st-card has no fill / shadow — degrades to the plain look -->

<!-- Sub-elements: __header / __title / __description / __content / __footer -->\`}</CodeBlock>
        </Section>

        <Section
          id="combobox"
          title="Combobox — .st-combobox"
          intro="Single-select dropdown with a search field inside the panel. The class API covers the static shape only: filtering, the highlighted option and positioning need JS. Compound block with no root element. The trigger has a --sm / --md / --lg size axis and the same state hooks as Select: [aria-invalid], :disabled, [data-state]. Options use [aria-selected], [data-highlighted] and [data-disabled]."
        >
          <CodeBlock>{\`<button class="st-combobox__trigger st-combobox__trigger--md" role="combobox"
        aria-label="Fruit" aria-expanded="true" aria-haspopup="dialog">
  <span class="st-combobox__value">Apple</span>
  <svg class="st-combobox__icon" aria-hidden="true">…</svg>
</button>
<div class="st-combobox__content" role="dialog" aria-label="Fruit">
  <div class="st-combobox__search">
    <svg class="st-combobox__search-icon" aria-hidden="true">…</svg>
    <input class="st-combobox__input" type="search" aria-label="Search" />
  </div>
  <div class="st-combobox__list" role="listbox" aria-label="Fruit">
    <div class="st-combobox__item" role="option" aria-selected="true">
      <span class="st-combobox__item-indicator">…</span>
      <span class="st-combobox__item-text">Apple</span>
    </div>
  </div>
  <div class="st-combobox__empty" role="status"></div>
</div>

<!-- Sub-elements: __value / __icon / __search / __search-icon / __input / __list /
     __empty / __group / __label / __item-indicator / __item-text / __separator /
     __native-input -->\`}</CodeBlock>
        </Section>

        <Section
          id="datecalendar"
          title="DateCalendar — .st-date-calendar"
          intro="Month grid shared by DateCalendar and DateRangeCalendar. The class API covers the static shape only: navigation, selection and the roving tabindex need JS. Out of pattern, with no size axis. State is attribute-driven and lives on the cell: [aria-selected], [aria-disabled], [data-outside], and for a range [data-range-start] / [data-range-end] / [data-range-middle]. Today is [aria-current=&quot;date&quot;] on __day. Add .st-date-range-calendar next to .st-date-calendar to lay several months side by side. Name the grid with aria-labelledby pointing at __caption, and keep aria-live on the caption so a month change is announced."
        >
          <div className="cssapi-doc__row">
            <DateRangeCalendar
              aria-label="Stay"
              today="2026-10-24"
              defaultValue={{ from: '2026-10-13', to: '2026-10-22' }}
            />
          </div>
          <CodeBlock>{\`<div class="st-date-calendar" role="group" aria-label="Check-in">
  <div class="st-date-calendar__months">
    <div class="st-date-calendar__month">
      <div class="st-date-calendar__header">
        <button class="st-date-calendar__nav st-date-calendar__nav--previous" aria-label="Previous month">…</button>
        <div class="st-date-calendar__caption" id="caption" aria-live="polite">October 2026</div>
        <button class="st-date-calendar__nav st-date-calendar__nav--next" aria-label="Next month">…</button>
      </div>
      <table class="st-date-calendar__grid" role="grid" aria-labelledby="caption">
        <thead><tr><th class="st-date-calendar__weekday" scope="col">Sun</th>…</tr></thead>
        <tbody>
          <tr>
            <td class="st-date-calendar__cell" role="gridcell" aria-selected="true">
              <button class="st-date-calendar__day" aria-label="October 20, 2026">20</button>
            </td>
            …
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- Sub-elements: __months / __month / __header / __nav / __nav-icon / __caption /
     __selects / __select / __grid / __weekday / __cell / __day -->
<!-- Modifiers: __nav--previous / __nav--next / __caption--hidden -->\`}</CodeBlock>
        </Section>

        <Section
          id="table"
          title="Table — .st-table"
          intro="Presentational-only data table (no sort / filter / pagination logic — compose a headless layer on top). Out of pattern: three orthogonal boolean treatments (--striped / --bordered / --hoverable) plus a --sm / --md / --lg density axis, all root modifiers that reach cells via descendant selectors. Cells carry their own align modifier (__cell--start / --center / --end, same for __head). Selection is a state attribute, not a class: .st-table__row[data-state=&quot;selected&quot;]. The table renders inside a .st-table-scroll container for horizontal overflow. Name the table with a __caption (or aria-label)."
        >
          <div className="cssapi-doc__row">
            <div className="st-table-scroll" style={{ width: '20rem' }}>
              <table className="st-table st-table--md st-table--striped st-table--bordered">
                <caption className="st-table__caption">Team members</caption>
                <thead className="st-table__header">
                  <tr className="st-table__row">
                    <th className="st-table__head st-table__head--start">Name</th>
                    <th className="st-table__head st-table__head--end">Role</th>
                  </tr>
                </thead>
                <tbody className="st-table__body">
                  <tr className="st-table__row">
                    <td className="st-table__cell st-table__cell--start">Taro Tanaka</td>
                    <td className="st-table__cell st-table__cell--end">Admin</td>
                  </tr>
                  <tr className="st-table__row" data-state="selected">
                    <td className="st-table__cell st-table__cell--start">Hanako Sato</td>
                    <td className="st-table__cell st-table__cell--end">Editor</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <CodeBlock>{\`<!-- Treatments are orthogonal root modifiers; cells get an align modifier -->
<div class="st-table-scroll">
  <table class="st-table st-table--md st-table--striped st-table--bordered">
    <caption class="st-table__caption">Team members</caption>
    <thead class="st-table__header">
      <tr class="st-table__row">
        <th class="st-table__head st-table__head--start">Name</th>
        <th class="st-table__head st-table__head--end">Role</th>
      </tr>
    </thead>
    <tbody class="st-table__body">
      <tr class="st-table__row">
        <td class="st-table__cell st-table__cell--start">Taro Tanaka</td>
        <td class="st-table__cell st-table__cell--end">Admin</td>
      </tr>
      <!-- selection is a state attribute, not a class -->
      <tr class="st-table__row" data-state="selected">
        <td class="st-table__cell st-table__cell--start">Hanako Sato</td>
        <td class="st-table__cell st-table__cell--end">Editor</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- Modifier vocabulary -->
<!-- density:  --sm | --md (default) | --lg -->
<!-- treatment (orthogonal booleans): --striped, --bordered, --hoverable -->
<!-- cell align: __cell--start (default) | --center | --end (same for __head) -->\`}</CodeBlock>
        </Section>

        <Section
          id="avatar"
          title="Avatar — .st-avatar"
          intro="User's profile image with an initials fallback. One size axis (--sm / --md / --lg → 32 / 40 / 48px); the image→fallback swap is JS-driven (Radix), so vanilla HTML renders a static avatar. Fixed circle. The fallback font-size tracks the root size via a descendant rule, so a vanilla consumer writes only the root --size modifier. An optional presence dot (.st-avatar__status) takes its state from [data-status]; each state has its own shape (filled / notched / barred / hollow), so colour is not the only signal."
          attributes={[
            {
              name: 'alt="…"',
              meaning: 'Accessible name for the image; use alt="" when the avatar is decorative',
              required: 'recommended',
            },
            {
              name: 'data-status="online | away | busy | offline"',
              meaning:
                'On .st-avatar__status: which presence the dot shows. Also set role="img" and aria-label on the dot — it carries no text',
              required: 'when a dot is shown',
            },
          ]}
        >
          <div className="cssapi-doc__row">
            <span className="st-avatar st-avatar--sm">
              <span className="st-avatar__fallback">JD</span>
            </span>
            <span className="st-avatar st-avatar--md">
              <span className="st-avatar__fallback">AB</span>
            </span>
            <span className="st-avatar st-avatar--lg">
              <span className="st-avatar__fallback">CD</span>
            </span>
          </div>
          <div className="cssapi-doc__row">
            <span className="st-avatar st-avatar--md">
              <span className="st-avatar__fallback">JD</span>
              <span
                className="st-avatar__status"
                data-status="online"
                role="img"
                aria-label="Online"
              />
            </span>
            <span className="st-avatar st-avatar--md">
              <span className="st-avatar__fallback">JD</span>
              <span className="st-avatar__status" data-status="away" role="img" aria-label="Away" />
            </span>
            <span className="st-avatar st-avatar--md">
              <span className="st-avatar__fallback">JD</span>
              <span className="st-avatar__status" data-status="busy" role="img" aria-label="Busy" />
            </span>
            <span className="st-avatar st-avatar--md">
              <span className="st-avatar__fallback">JD</span>
              <span
                className="st-avatar__status"
                data-status="offline"
                role="img"
                aria-label="Offline"
              />
            </span>
          </div>
          <CodeBlock>{\`<!-- size: --sm | --md | --lg (32 / 40 / 48px); circle fixed -->
<!-- image:    <img class="st-avatar__image"> (JS swaps to fallback on load error) -->
<!-- fallback: <span class="st-avatar__fallback">JD</span> (initials) -->
<!-- status:   <span class="st-avatar__status" data-status="online" role="img" aria-label="Online"></span>
               last child of the root; online (filled) | away (notch) | busy (bar) | offline (ring) -->\`}</CodeBlock>
        </Section>

        <Section
          id="skeleton"
          title="Skeleton — .st-skeleton"
          intro="Loading placeholder. A single decorative block class with no modifiers — width / height / border-radius are class- or style-driven. Decorative: set aria-hidden and announce loading on the container (role='status' aria-busy='true'). The shimmer pauses under prefers-reduced-motion."
          attributes={[
            {
              name: 'aria-hidden="true"',
              meaning:
                'Skeletons are decorative; hide them and announce loading on the container instead',
              required: 'recommended',
            },
          ]}
        >
          <div className="cssapi-doc__stack">
            <div
              className="st-skeleton"
              style={{ height: '1rem', width: '14rem' }}
              aria-hidden="true"
            />
            <div className="cssapi-doc__row cssapi-doc__row--tight">
              <div
                className="st-skeleton"
                style={{ height: '3rem', width: '3rem', borderRadius: '9999px' }}
                aria-hidden="true"
              />
              <div
                className="st-skeleton"
                style={{ height: '3rem', width: '9rem' }}
                aria-hidden="true"
              />
            </div>
          </div>
          <CodeBlock>{\`<!-- size + shape via class / style; announce loading on the container -->
<div role="status" aria-busy="true">
  <div class="st-skeleton" style="height:1rem;width:200px" aria-hidden="true"></div>
  <div class="st-skeleton" style="height:3rem;width:3rem;border-radius:9999px" aria-hidden="true"></div>
</div>\`}</CodeBlock>
        </Section>

        <Section
          id="cellgroup"
          title="CellGroup — .st-cell-group"
          intro="Cells of equal weight in one frame. Modifiers: --column | --row (row wraps), --framed | --unframed (outer border, or dividers only), --label-top | --label-bottom; write one of each. Parts: __item, __label, __value, __badge (top right), __content (free content that shares a cell with a pair or a badge). Put the label before the value in the markup; --label-bottom only changes what is shown. On a dl, wrap each pair in a div with __item; on a ul / ol, add role='list'."
        >
          <div className="cssapi-doc__stack">
            <dl
              className="st-cell-group st-cell-group--row st-cell-group--framed st-cell-group--label-top"
              style={{ width: '24rem' }}
            >
              <div className="st-cell-group__item">
                <dt className="st-cell-group__label">Applications</dt>
                <dd className="st-cell-group__value">12</dd>
                <dd className="st-cell-group__badge">
                  <span className="st-badge st-badge--success st-badge--subtle st-badge--sm">
                    Up
                  </span>
                </dd>
              </div>
              <div className="st-cell-group__item">
                <dt className="st-cell-group__label">Offers</dt>
                <dd className="st-cell-group__value">1</dd>
              </div>
            </dl>
          </div>
          <CodeBlock>{\`<dl class="st-cell-group st-cell-group--row st-cell-group--framed st-cell-group--label-top">
  <div class="st-cell-group__item">
    <dt class="st-cell-group__label">Applications</dt>
    <dd class="st-cell-group__value">12</dd>
    <dd class="st-cell-group__badge"><span class="st-badge st-badge--success st-badge--subtle st-badge--sm">Up</span></dd>
  </div>
</dl>\`}</CodeBlock>
        </Section>

        <Section
          id="box"
          title="Box — .st-box"
          intro="Padding container. Padding is author configuration and goes through modifier classes: --p-<step> (all sides), --px-<step> (left / right), --py-<step> (top / bottom). The step is a --spacing-<step> token: 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16. A Box has no role of its own; the element you choose decides it."
        >
          <div className="cssapi-doc__stack">
            <div className="st-box st-box--p-4 st-box--py-2 cssapi-doc__layout-frame">
              p-4, py-2
            </div>
          </div>
          <CodeBlock>{\`<!-- padding: --p-<step>; one axis: --px-<step> / --py-<step> (the axis wins over --p-*) -->
<div class="st-box st-box--p-4 st-box--py-2">…</div>\`}</CodeBlock>
        </Section>

        <Section
          id="flex"
          title="Flex — .st-flex"
          intro="Flex container. Modifiers: --row | --column, --wrap, --inline (inline-flex), --gap-<step>, --align-<start|center|end|stretch|baseline> (align-items), --justify-<start|center|end|between> (justify-content). Reverse directions and order are not provided: they split the visual order from the DOM and focus order. On a ul / ol, add role='list': the preflight removes list-style and Safari then drops the list semantics."
        >
          <div className="cssapi-doc__stack">
            <div className="st-flex st-flex--row st-flex--gap-4 st-flex--align-center">
              <span className="cssapi-doc__layout-frame">One</span>
              <span className="cssapi-doc__layout-frame">Two</span>
              <span className="cssapi-doc__layout-frame">Three</span>
            </div>
          </div>
          <CodeBlock>{\`<div class="st-flex st-flex--row st-flex--gap-4 st-flex--align-center">…</div>

<!-- a list: keep the semantics Safari drops when list-style is none -->
<ul class="st-flex st-flex--column st-flex--gap-2" role="list">
  <li>…</li>
</ul>\`}</CodeBlock>
        </Section>

        <Section
          id="grid"
          title="Grid — .st-grid"
          intro="Grid container. Modifiers: --cols-<1|2|3|4|6|12> (equal columns), --fit-<sm|md|lg|xl> (as many columns of at least 12rem | 16rem | 20rem | 28rem as fit, reflowing without a breakpoint), --gap-<step>, --align-<start|center|end|stretch> (align-items). Use one of --cols-* and --fit-*, not both."
        >
          <div className="cssapi-doc__stack">
            <div className="st-grid st-grid--cols-3 st-grid--gap-2">
              <span className="cssapi-doc__layout-frame">1</span>
              <span className="cssapi-doc__layout-frame">2</span>
              <span className="cssapi-doc__layout-frame">3</span>
            </div>
          </div>
          <CodeBlock>{\`<div class="st-grid st-grid--cols-3 st-grid--gap-2">…</div>
<div class="st-grid st-grid--fit-md st-grid--gap-4">…</div>\`}</CodeBlock>
        </Section>

        <Section
          id="progress"
          title="Progress — .st-progress"
          intro="Progress bar on the native <progress> element: the browser supplies the progressbar role and the value. Modifiers: --sm | --md | --lg (4 / 8 / 12px thick; the size modifier is required). Indeterminate is the HTML state :indeterminate, so leave the value attribute out. Write max next to value (the native default is 1, not 100). Name it with aria-label, aria-labelledby or a <label for>: axe does not report a nameless <progress>. Use aria-valuetext to announce steps ('3 of 5 steps') instead of a percentage. There is no state colour (success / error) and no value text."
        >
          <div className="cssapi-doc__stack">
            <progress
              className="st-progress st-progress--sm"
              value={25}
              max={100}
              aria-label="Small, 25%"
            />
            <progress
              className="st-progress st-progress--md"
              value={60}
              max={100}
              aria-label="Medium, 60%"
            />
            <progress
              className="st-progress st-progress--lg"
              value={100}
              max={100}
              aria-label="Large, 100%"
            />
            <progress
              className="st-progress st-progress--md"
              max={100}
              aria-label="Indeterminate"
            />
          </div>
          <CodeBlock>{\`<progress class="st-progress st-progress--md" value="60" max="100" aria-label="Upload"></progress>

<!-- indeterminate: no value attribute -->
<progress class="st-progress st-progress--md" max="100" aria-label="Loading"></progress>

<!-- named by a visible label -->
<label for="setup">Setup</label>
<progress id="setup" class="st-progress st-progress--md" value="3" max="5" aria-valuetext="3 of 5 steps"></progress>\`}</CodeBlock>
        </Section>

        <Section
          id="tag"
          title="Tag — .st-tag"
          intro="Label for a value the user can add and remove. Modifiers: --sm | --md | --lg (the size modifier is required). Elements: __label (the text) and __remove (a bare remove button, written only when the tag is removable). It is neutral only: for a status use Badge. Disabled is [data-disabled='true'] on the block plus the native disabled attribute on the button. The button's hit area is widened to 24 × 24px with a pseudo-element, so keep 8px between tags."
          attributes={[
            {
              name: 'aria-label="Remove" + aria-labelledby',
              meaning:
                'Name the remove button "Remove" + the label: aria-label="Remove" and aria-labelledby="<button id> <label id>". The React layer writes this for you',
              required: 'on the remove button',
            },
            {
              name: 'data-disabled',
              meaning: 'Set to "true" on the block to dim the tag. Also set disabled on the button',
              required: 'when disabled',
            },
          ]}
        >
          <div className="cssapi-doc__stack">
            <div className="cssapi-doc__row cssapi-doc__row--tight">
              <span className="st-tag st-tag--sm">
                <span className="st-tag__label">sm</span>
              </span>
              <span className="st-tag st-tag--md">
                <span className="st-tag__label">md</span>
              </span>
              <span className="st-tag st-tag--lg">
                <span className="st-tag__label">lg</span>
              </span>
            </div>
            <div className="cssapi-doc__row cssapi-doc__row--tight">
              <span className="st-tag st-tag--md">
                <span id="cssapi-tag-apple" className="st-tag__label">
                  Apple
                </span>
                <button
                  type="button"
                  id="cssapi-tag-apple-remove"
                  className="st-tag__remove"
                  aria-label="Remove"
                  aria-labelledby="cssapi-tag-apple-remove cssapi-tag-apple"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </span>
              <span className="st-tag st-tag--md" data-disabled="true">
                <span id="cssapi-tag-pear" className="st-tag__label">
                  Pear
                </span>
                <button
                  type="button"
                  id="cssapi-tag-pear-remove"
                  className="st-tag__remove"
                  aria-label="Remove"
                  aria-labelledby="cssapi-tag-pear-remove cssapi-tag-pear"
                  disabled
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </span>
            </div>
          </div>
          <CodeBlock>{\`<!-- display-only -->
<span class="st-tag st-tag--md"><span class="st-tag__label">Design</span></span>

<!-- removable: the button is named "Remove Apple" -->
<span class="st-tag st-tag--md">
  <span id="tag-apple" class="st-tag__label">Apple</span>
  <button type="button" id="tag-apple-remove" class="st-tag__remove"
    aria-label="Remove" aria-labelledby="tag-apple-remove tag-apple">
    <svg aria-hidden="true">…</svg>
  </button>
</span>

<!-- disabled -->
<span class="st-tag st-tag--md" data-disabled="true">…<button … disabled>…</button></span>\`}</CodeBlock>
        </Section>

        <Section
          id="multiselect"
          title="MultiSelect — .st-multi-select__*"
          intro="A bordered field with tags and a role='combobox' input, plus a panel with a multiselectable listbox. Modifiers on __trigger: --sm | --md | --lg (required). Load css/tag with css/multiselect for the tags. It is static markup: opening the panel, selecting, removing, the announcements and the form values need your own JS (or the React layer)."
          attributes={[
            {
              name: 'aria-invalid / disabled',
              meaning: 'Set on the __input to draw the error or disabled field',
              required: 'when invalid / disabled',
            },
            {
              name: 'aria-selected',
              meaning: 'Set "true" or "false" on every __item',
              required: 'on every option',
            },
            {
              name: 'data-highlighted / data-disabled',
              meaning: 'The option the keyboard is on, and an unavailable option',
              required: 'as the state changes',
            },
          ]}
        >
          <div className="cssapi-doc__stack" style={{ width: '22rem' }}>
            <div
              className="st-multi-select__trigger st-multi-select__trigger--md"
              data-state="closed"
            >
              <div className="st-multi-select__control">
                {/* biome-ignore lint/a11y/noRedundantRoles: display: contents plus list-style: none make Safari drop the list role */}
                <ul role="list" className="st-multi-select__tags" aria-label="Fruits">
                  <li className="st-multi-select__tag-item">
                    <span className="st-tag st-tag--md">
                      <span id="cssapi-ms-apple" className="st-tag__label">
                        apple
                      </span>
                      <button
                        type="button"
                        id="cssapi-ms-apple-remove"
                        className="st-tag__remove"
                        tabIndex={-1}
                        aria-label="Remove"
                        aria-labelledby="cssapi-ms-apple-remove cssapi-ms-apple"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M18 6 6 18" />
                          <path d="m6 6 12 12" />
                        </svg>
                      </button>
                    </span>
                  </li>
                  <li className="st-multi-select__tag-item">
                    <span className="st-tag st-tag--md">
                      <span id="cssapi-ms-cherry" className="st-tag__label">
                        cherry
                      </span>
                      <button
                        type="button"
                        id="cssapi-ms-cherry-remove"
                        className="st-tag__remove"
                        tabIndex={-1}
                        aria-label="Remove"
                        aria-labelledby="cssapi-ms-cherry-remove cssapi-ms-cherry"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M18 6 6 18" />
                          <path d="m6 6 12 12" />
                        </svg>
                      </button>
                    </span>
                  </li>
                </ul>
                <input
                  type="text"
                  role="combobox"
                  aria-expanded="false"
                  className="st-multi-select__input"
                  aria-label="Fruits"
                  readOnly
                />
              </div>
              <button type="button" className="st-multi-select__clear" aria-label="Clear">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m15 9-6 6" />
                  <path d="m9 9 6 6" />
                </svg>
              </button>
              <svg
                className="st-multi-select__icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
              <div role="status" className="st-multi-select__status"></div>
            </div>
            <div
              className="st-multi-select__content"
              style={{ position: 'static', width: '22rem' }}
            >
              <div
                role="listbox"
                aria-multiselectable="true"
                aria-label="Fruits (open panel)"
                tabIndex={0}
                className="st-multi-select__list"
              >
                <div
                  role="option"
                  aria-selected="true"
                  tabIndex={-1}
                  className="st-multi-select__item"
                >
                  <span className="st-multi-select__item-indicator">✓</span>
                  <span>Apple</span>
                </div>
                <div
                  role="option"
                  aria-selected="false"
                  tabIndex={-1}
                  data-highlighted=""
                  className="st-multi-select__item"
                >
                  <span className="st-multi-select__item-indicator" />
                  <span>Banana</span>
                </div>
              </div>
            </div>
          </div>
          <CodeBlock>{\`<div class="st-multi-select__trigger st-multi-select__trigger--md">
  <div class="st-multi-select__control">
    <ul role="list" class="st-multi-select__tags" aria-label="Fruits">
      <li class="st-multi-select__tag-item"><span class="st-tag st-tag--md">…</span></li>
    </ul>
    <input type="text" role="combobox" aria-expanded="false" class="st-multi-select__input" aria-label="Fruits" readonly />
  </div>
  <button type="button" class="st-multi-select__clear" aria-label="Clear">…</button>
  <svg class="st-multi-select__icon" aria-hidden="true">…</svg>
  <div role="status" class="st-multi-select__status"></div>
</div>\`}</CodeBlock>
        </Section>

        <Section
          id="tagsinput"
          title="TagsInput — .st-tags-input"
          intro="One bordered field that holds tags and a text input. Modifiers: --sm | --md | --lg (the size modifier is required). Elements: __list (the <ul role='list'> of tags, display: contents), __item (one <li> holding a .st-tag), __input (the text input), __status (a visually hidden role='status' region) and __native-input (an empty hidden input that blocks submission with required). It is static markup: adding a tag on Enter or a delimiter, removing it, the announcements and the form values need your own JS (or the React layer). Error, read-only and disabled are read off the inner input."
          attributes={[
            {
              name: 'aria-invalid',
              meaning: 'Set to "true" on the __input to draw the error border and ring',
              required: 'when invalid',
            },
            {
              name: 'readonly / disabled',
              meaning: 'Set on the __input to draw the read-only or disabled field',
              required: 'when read-only / disabled',
            },
            {
              name: 'aria-labelledby / aria-label',
              meaning:
                'Name the <ul role="list"> of tags and the input. A <div> cannot be named, so the field itself carries no name',
              required: 'on the list and the input',
            },
          ]}
        >
          <div className="cssapi-doc__stack" style={{ width: '22rem' }}>
            <div className="st-tags-input st-tags-input--md">
              {/* biome-ignore lint/a11y/noRedundantRoles: display: contents plus list-style: none make Safari drop the list role */}
              <ul role="list" className="st-tags-input__list" aria-label="Keywords">
                <li className="st-tags-input__item">
                  <span className="st-tag st-tag--md">
                    <span id="cssapi-ti-design" className="st-tag__label">
                      design
                    </span>
                    <button
                      type="button"
                      id="cssapi-ti-design-remove"
                      className="st-tag__remove"
                      aria-label="Remove"
                      aria-labelledby="cssapi-ti-design-remove cssapi-ti-design"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </button>
                  </span>
                </li>
              </ul>
              <input
                type="text"
                className="st-tags-input__input"
                aria-label="Keywords"
                placeholder="Add a keyword"
              />
              <div role="status" className="st-tags-input__status" />
            </div>
            <div className="st-tags-input st-tags-input--md">
              <input
                type="text"
                className="st-tags-input__input"
                aria-label="Error"
                aria-invalid="true"
                placeholder="Error"
              />
            </div>
          </div>
          <CodeBlock>{\`<div class="st-tags-input st-tags-input--md">
  <ul role="list" class="st-tags-input__list" aria-label="Keywords">
    <li class="st-tags-input__item">
      <span class="st-tag st-tag--md">
        <span id="ti-design" class="st-tag__label">design</span>
        <button type="button" id="ti-design-remove" class="st-tag__remove"
          aria-label="Remove" aria-labelledby="ti-design-remove ti-design">
          <svg aria-hidden="true">…</svg>
        </button>
      </span>
    </li>
  </ul>
  <input type="text" class="st-tags-input__input" aria-label="Keywords" />
  <div role="status" class="st-tags-input__status"></div>
</div>\`}</CodeBlock>
        </Section>

        <Section
          id="tabs"
          title="Tabs — .st-tabs"
          intro="Tabbed navigation (interactive; Radix-driven). The markup below is the static shape — keyboard nav, selection, and the sliding .st-tabs__indicator need JS. Orientation is author config carried on [data-orientation], which the list / trigger rules read (nested parts receive it via context, so there is no modifier class). The selected trigger is [data-state='active']."
          attributes={[
            {
              name: 'role="tablist" / "tab" / "tabpanel"',
              meaning: 'Radix assigns these; vanilla consumers add them for SR + keyboard support',
              required: 'always (vanilla)',
            },
            {
              name: 'data-state="active"',
              meaning: 'Marks the selected trigger (the indicator tracks it)',
              required: 'runtime',
            },
            {
              name: 'data-orientation',
              meaning: 'horizontal (default) / vertical — drives list + trigger layout',
              required: 'author config',
            },
          ]}
        >
          <div className="st-tabs">
            <div className="st-tabs__list" role="tablist" data-orientation="horizontal">
              <button type="button" className="st-tabs__trigger" role="tab" data-state="active">
                Account
              </button>
              <button type="button" className="st-tabs__trigger" role="tab" data-state="inactive">
                Password
              </button>
            </div>
            <div className="st-tabs__content" role="tabpanel">
              Account settings…
            </div>
          </div>
          <CodeBlock>{\`<div class="st-tabs">
  <div class="st-tabs__list" role="tablist" data-orientation="horizontal">
    <button class="st-tabs__trigger" role="tab" data-state="active">Account</button>
    <button class="st-tabs__trigger" role="tab" data-state="inactive">Password</button>
    <span class="st-tabs__indicator" aria-hidden="true"></span>
  </div>
  <div class="st-tabs__content" role="tabpanel">…</div>
</div>

<!-- Sub-elements: __list / __trigger / __trigger-icon / __indicator / __content -->
<!-- Note: keyboard nav, selection, and the indicator animation need JS (Radix). -->\`}</CodeBlock>
        </Section>

        <Section
          id="breadcrumb"
          title="Breadcrumb — .st-breadcrumb__*"
          intro="The trail of links down to the current page. No JS. The separator is drawn by CSS on every .st-breadcrumb__item after the first, so do not write one in the markup."
          attributes={[
            {
              name: '<nav aria-label="…">',
              meaning: 'The navigation landmark and its accessible name',
              required: 'always (vanilla)',
            },
            {
              name: 'aria-current="page"',
              meaning:
                'Marks the current page. On a .st-breadcrumb__link it also applies the current-page look',
              required: 'on the current page',
            },
          ]}
        >
          <nav className="st-breadcrumb" aria-label="Breadcrumb">
            <ol className="st-breadcrumb__list">
              <li className="st-breadcrumb__item">
                <a className="st-breadcrumb__link" href="#breadcrumb">
                  Home
                </a>
              </li>
              <li className="st-breadcrumb__item">
                <a className="st-breadcrumb__link" href="#breadcrumb">
                  Projects
                </a>
              </li>
              <li className="st-breadcrumb__item">
                <span className="st-breadcrumb__page" aria-current="page">
                  Settings
                </span>
              </li>
            </ol>
          </nav>
          <CodeBlock>{\`<nav class="st-breadcrumb" aria-label="Breadcrumb">
  <ol class="st-breadcrumb__list">
    <li class="st-breadcrumb__item"><a class="st-breadcrumb__link" href="/">Home</a></li>
    <li class="st-breadcrumb__item"><a class="st-breadcrumb__link" href="/projects">Projects</a></li>
    <li class="st-breadcrumb__item"><span class="st-breadcrumb__page" aria-current="page">Settings</span></li>
  </ol>
</nav>\`}</CodeBlock>
        </Section>

        <Section
          id="code"
          title="Code — .st-code"
          intro="An inline word in a monospace face. No JS and no modifiers: the colour, fill and border follow the surrounding text. The class is needed — a plain <code> element is not styled."
          attributes={[]}
        >
          <p className="st-text st-text--body st-text--sans st-text--md st-text--default">
            <code className="st-code">Provider</code> で、
            <code className="st-code">data-theme</code> を切り替える。
          </p>
          <CodeBlock>{\`<p class="st-text st-text--body st-text--md">
  <code class="st-code">Provider</code> で、アプリケーションの最上位を囲む。
</p>\`}</CodeBlock>
        </Section>

        <Section
          id="accordion"
          title="Accordion — .st-accordion__*"
          intro="Stacked sections, each opened by a heading button (interactive; Radix-driven). The markup below is the static shape — opening, closing, arrow-key focus movement and the height animation need JS. The open item, trigger and panel carry [data-state='open']; a disabled trigger is a native :disabled button. The panel's height animation reads Radix's --radix-accordion-content-height, so leave data-state off the panel in static markup."
          attributes={[
            {
              name: '<h1>–<h6> wrapping the trigger',
              meaning: 'Puts each trigger in the page outline; pick the level that fits the page',
              required: 'always (vanilla)',
            },
            {
              name: 'aria-expanded / aria-controls',
              meaning: 'Open state of the trigger and the panel it controls',
              required: 'always (vanilla)',
            },
            {
              name: 'role="region" + aria-labelledby',
              meaning: 'The panel, named by its trigger',
              required: 'always (vanilla)',
            },
            {
              name: 'data-state="open" | "closed"',
              meaning: 'Turns the chevron and drives the panel animation',
              required: 'runtime',
            },
          ]}
        >
          <div className="st-accordion">
            <div className="st-accordion__item" data-state="open">
              <h3 className="st-accordion__header">
                <button
                  type="button"
                  className="st-accordion__trigger"
                  id="cssapi-doc-accordion-trigger"
                  aria-expanded="true"
                  aria-controls="cssapi-doc-accordion-panel"
                  data-state="open"
                >
                  How long does shipping take?
                  <svg
                    className="st-accordion__chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </h3>
              {/* A named <section> is a region, the role Radix puts on the panel. */}
              <section
                className="st-accordion__content"
                id="cssapi-doc-accordion-panel"
                aria-labelledby="cssapi-doc-accordion-trigger"
              >
                <div className="st-accordion__content-inner">
                  Orders ship within two business days.
                </div>
              </section>
            </div>
            <div className="st-accordion__item" data-state="closed">
              <h3 className="st-accordion__header">
                <button
                  type="button"
                  className="st-accordion__trigger"
                  aria-expanded="false"
                  data-state="closed"
                >
                  Can I return an item?
                  <svg
                    className="st-accordion__chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </h3>
            </div>
          </div>
          <CodeBlock>{\`<div class="st-accordion">
  <div class="st-accordion__item" data-state="open">
    <h3 class="st-accordion__header">
      <button class="st-accordion__trigger" id="t1" aria-expanded="true"
              aria-controls="p1" data-state="open">
        How long does shipping take?
        <svg class="st-accordion__chevron" aria-hidden="true">…</svg>
      </button>
    </h3>
    <div class="st-accordion__content" role="region" id="p1" aria-labelledby="t1">
      <div class="st-accordion__content-inner">…</div>
    </div>
  </div>
</div>

<!-- Sub-elements: __item / __header / __trigger / __chevron / __content / __content-inner -->
<!-- Note: opening, closing and the height animation need JS (Radix). -->\`}</CodeBlock>
        </Section>

        <Section
          id="sidebar"
          title="Sidebar — .st-sidebar"
          intro="A list of links for moving between pages, optionally split into labelled groups. No modifiers and no JS. The current page is a state attribute, not a class: put aria-current=&quot;page&quot; on the link. Name the nav with aria-label, and name each list with aria-labelledby pointing at its __group-label. .st-sidebar__link can go on a router's link element. A count or a dot goes in a __trailing span, the last child of the link, and sits on the right. A __dot has no text, so give it role=&quot;img&quot; and an aria-label that says what it means."
        >
          <div className="cssapi-doc__row">
            <nav className="st-sidebar" aria-label="Account" style={{ width: '14rem' }}>
              <div className="st-sidebar__group">
                <div className="st-sidebar__group-label" id="cssapi-doc-sidebar-label">
                  Settings
                </div>
                <ul className="st-sidebar__list" aria-labelledby="cssapi-doc-sidebar-label">
                  <li className="st-sidebar__item">
                    <a className="st-sidebar__link" href="#sidebar" aria-current="page">
                      Profile
                    </a>
                  </li>
                  <li className="st-sidebar__item">
                    <a className="st-sidebar__link" href="#sidebar">
                      Billing{' '}
                      <span className="st-sidebar__trailing">
                        12 <span className="st-sidebar__count-label">unpaid</span>
                      </span>
                    </a>
                  </li>
                  <li className="st-sidebar__item">
                    <a className="st-sidebar__link" href="#sidebar">
                      Inbox{' '}
                      <span className="st-sidebar__trailing">
                        <span className="st-sidebar__dot" role="img" aria-label="Unread messages" />
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <CodeBlock>{\`<nav class="st-sidebar" aria-label="Account">
  <div class="st-sidebar__group">
    <div class="st-sidebar__group-label" id="settings-label">Settings</div>
    <ul class="st-sidebar__list" aria-labelledby="settings-label">
      <li class="st-sidebar__item">
        <a class="st-sidebar__link" href="/profile" aria-current="page">Profile</a>
      </li>
      <li class="st-sidebar__item">
        <a class="st-sidebar__link" href="/billing">
          Billing
          <span class="st-sidebar__trailing">12 <span class="st-sidebar__count-label">unpaid</span></span>
        </a>
      </li>
      <li class="st-sidebar__item">
        <a class="st-sidebar__link" href="/inbox">
          Inbox
          <span class="st-sidebar__trailing">
            <span class="st-sidebar__dot" role="img" aria-label="Unread messages"></span>
          </span>
        </a>
      </li>
    </ul>
  </div>
</nav>\`}</CodeBlock>
        </Section>

        <Section
          id="select"
          title="Select — .st-select__*"
          intro="Form select (interactive; Radix-driven, portal listbox). The trigger is vanilla-stylable (.st-select__trigger with size --sm / --md / --lg); the dropdown content, options, and keyboard nav need JS. Error state is [aria-invalid='true'] on the trigger, matching the other form controls."
          attributes={[
            {
              name: 'role="combobox" / "listbox" / "option"',
              meaning: 'Radix assigns these on the trigger / content / items',
              required: 'always (vanilla)',
            },
            {
              name: 'aria-invalid="true"',
              meaning: 'Error state on the trigger (red border)',
              required: 'when isError',
            },
          ]}
        >
          <button
            type="button"
            className="st-select__trigger st-select__trigger--md"
            style={{ width: '14rem' }}
          >
            <span>Pick a fruit</span>
            <svg
              className="st-select__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <CodeBlock>{\`<!-- trigger is vanilla; the listbox content + keyboard nav need JS (Radix) -->
<button class="st-select__trigger st-select__trigger--md" aria-invalid="false">
  <span>Pick a fruit</span>
  <svg class="st-select__icon" aria-hidden="true">…</svg>
</button>

<!-- Portal content (JS): -->
<!-- .st-select__content > .st-select__viewport -->
<!--   .st-select__label / __item (> __item-indicator) / __separator -->
<!--   .st-select__scroll-up / __scroll-down -->
<!-- trigger size: --sm | --md | --lg -->\`}</CodeBlock>
        </Section>

        <Section
          id="tooltip"
          title="Tooltip — .st-tooltip__content"
          intro="Hover / focus hint mounted into a portal (interactive; Radix-driven). Renders a single styled bubble, .st-tooltip__content, plus an optional .st-tooltip__arrow; positioning and the show / hide trigger need JS. [data-side] carries the resolved placement for the directional enter animation."
          attributes={[
            {
              name: 'role="tooltip"',
              meaning: 'On the content; the trigger gets aria-describedby pointing at it',
              required: 'always (vanilla)',
            },
            {
              name: 'data-side',
              meaning:
                'top / right / bottom / left — resolved placement, drives the enter animation',
              required: 'runtime',
            },
          ]}
        >
          <p className="st-text st-text--body st-text--sm st-text--muted mb-3">
            Tooltip content is portal-mounted and positioned by JS; the static reference below shows
            the markup.
          </p>
          <CodeBlock>{\`<!-- portal content; positioning + show/hide need JS (Radix) -->
<div class="st-tooltip__content" role="tooltip" data-side="top">
  Add to library
  <span class="st-tooltip__arrow"></span>
</div>\`}</CodeBlock>
        </Section>

        <Section
          id="popover"
          title="Popover — .st-popover__content"
          intro="Floating content panel mounted into a portal (interactive; Radix-driven). Renders a single styled surface, .st-popover__content; positioning and the open trigger need JS. [data-side] carries the resolved placement; [data-state] toggles open / closed."
          attributes={[
            {
              name: 'role="dialog"',
              meaning: 'On the content; the trigger gets aria-expanded / aria-controls',
              required: 'always (vanilla)',
            },
            {
              name: 'data-side',
              meaning:
                'top / right / bottom / left — resolved placement, drives the enter animation',
              required: 'runtime',
            },
          ]}
        >
          <p className="st-text st-text--body st-text--sm st-text--muted mb-3">
            Popover content is portal-mounted and positioned by JS; the static reference below shows
            the markup.
          </p>
          <CodeBlock>{\`<!-- portal content; positioning + open/close need JS (Radix) -->
<div class="st-popover__content" role="dialog" data-side="bottom">
  …
</div>\`}</CodeBlock>
        </Section>

        <Section
          id="dropdownmenu"
          title="DropdownMenu — .st-dropdown-menu__*"
          intro="Menu surface mounted into a portal (interactive; Radix-driven). Items are an action subset of Pattern A: --default (resting) / --destructive (delete intent → --color-destructive). The static reference below shows the content panel; opening, keyboard nav, and focus return need JS. [data-highlighted] marks the focused item."
          attributes={[
            {
              name: 'role="menu" / "menuitem"',
              meaning: 'Radix assigns these on the portal content / items',
              required: 'always (vanilla)',
            },
            {
              name: 'data-highlighted',
              meaning: 'Marks the keyboard-focused item',
              required: 'runtime',
            },
          ]}
        >
          <p className="st-text st-text--body st-text--sm st-text--muted mb-3">
            Menu content is portal-mounted; the static reference below shows the panel markup.
          </p>
          <CodeBlock>{\`<!-- portal content; opening + keyboard nav + focus return need JS (Radix) -->
<div class="st-dropdown-menu__content" role="menu">
  <div class="st-dropdown-menu__label">Actions</div>
  <div class="st-dropdown-menu__item" role="menuitem">Edit</div>
  <div class="st-dropdown-menu__item" role="menuitem">
    Duplicate <span class="st-dropdown-menu__shortcut">⌘D</span>
  </div>
  <div class="st-dropdown-menu__separator"></div>
  <div class="st-dropdown-menu__item st-dropdown-menu__item--destructive" role="menuitem">Delete</div>
</div>

<!-- Item variant: --default (resting) | --destructive (delete intent) -->
<!-- Sub-elements: __content / __item / __label / __separator / __shortcut /
     __item-icon / __item-indicator / __checkbox-item / __radio-item /
     __sub-trigger / __sub-trigger-chevron -->\`}</CodeBlock>
        </Section>
      </div>
    </>
  ),
}`,...l.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Verified environments',
  render: () => (
    <>
      <ChromeStyles />
      <div className="cssapi-doc">
        <h1 className="st-text st-text--heading st-text--2xl st-text--default cssapi-doc__title-spacing">
          CSS API — verified environments
        </h1>
        <p className="st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing">
          The class API has been run in Vanilla HTML, Astro, Vue and over the jsdelivr CDN. The
          results below are a dated summary; the full record, with the measured values, is{' '}
          <a className="cssapi-doc__link" href={RECORD_URL} target="_blank" rel="noreferrer">
            docs/verification/framework-agnostic.md
          </a>
          .
        </p>

        <p className="st-text st-text--body st-text--sm st-text--muted cssapi-doc__intro-spacing">
          On a narrow screen the table scrolls sideways.
        </p>
        <section
          className="cssapi-doc__scroll"
          aria-label="Verified environments"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: horizontally scrollable region — keyboard users need focus to scroll it (axe scrollable-region-focusable)
          tabIndex={0}
        >
          <table className="cssapi-doc__attr-table cssapi-doc__attr-table--wide">
            <thead>
              <tr>
                <th scope="col">Environment</th>
                <th scope="col">How</th>
                <th scope="col">Result</th>
                <th scope="col">Measured on</th>
              </tr>
            </thead>
            <tbody>
              {VERIFIED_RUNS.map((r) => (
                <tr key={r.env}>
                  <td>{r.env}</td>
                  <td>{r.how}</td>
                  <td>{r.result}</td>
                  <td className="cssapi-doc__nowrap">{r.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <p className="st-text st-text--body st-text--md st-text--muted cssapi-doc__intro-spacing">
          These runs are not repeated on every release. Each row carries its own version and date.
          The newest browser run covers the 25 lv1 of that v1.0 candidate; lv1 added since are not
          in any run. A CI check (<code>pnpm check:harness</code>) keeps the vanilla sample page
          complete for every lv1, but it does not open it in a browser.
        </p>
        <p className="st-text st-text--body st-text--md st-text--muted">
          Which lv1 work from the class API alone, and which need the React layer, is the{' '}
          <a className="cssapi-doc__link" href={SCOPE_URL} target="_blank" rel="noreferrer">
            Vanilla HTML scope table
          </a>{' '}
          in css-api.md.
        </p>
      </div>
    </>
  ),
}`,...p.parameters?.docs?.source},description:{story:`Where the framework-agnostic measurements are, and which components the class
API covers on its own. Prose and tables only — usage guidance lives on the
site (storybook-guideline "Usage prose lives on the site").`,...p.parameters?.docs?.description}}}})))()}h();export{l as Reference,p as VerifiedEnvironments,m as __namedExportsOrder,a as default};