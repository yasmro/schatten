import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-DRtaheF1.js";import{a as ee,i as n,n as r,r as i,t as te}from"./Accordion-ByjrTKB0.js";import{n as a,t as ne}from"./circle-alert-Dr29ZGdH.js";import{c as o,l as re,t as s}from"./MultiSelect-DKvVcB3B.js";import{n as ie,t as ae}from"./info-InMJp9ll.js";import{n as oe,t as se}from"./user-u2ItqGZE.js";import{n as ce,t as c}from"./Avatar-DZLqNXmS.js";import{n as l,t as u}from"./Badge-BAEgZN52.js";import{n as le,t as ue}from"./Box-Bjd6VdXV.js";import{a as de,i as fe,n as d,o as f,r as p,t as pe}from"./Breadcrumb-BDhm3ZK-.js";import{n as me,t as m}from"./Button-D-Rg8GWI.js";import{n as he,t as ge}from"./Spinner-CcVO9-_1.js";import{n as _e,t as ve}from"./Callout-BnufaGhx.js";import{a as ye,i as be,n as xe,o as Se,r as Ce,s as we,t as Te}from"./Card-Db8mTZn0.js";import{n as h,r as Ee,t as g}from"./CellGroup-XsFJUPZ-.js";import{n as De,t as _}from"./Text-C2oKzcW1.js";import{n as Oe,t as v}from"./Checkbox-CpyxJvT3.js";import{n as ke,t as y}from"./Code-CWQpCShV.js";import{a as b,c as x,i as S,n as C,o as w,r as Ae,s as T,t as je}from"./Table-D_tGYi4o.js";import{n as Me,t as Ne}from"./Separator-DDzQjAob.js";import"./Dialog-CCs_hjhx.js";import{n as Pe,t as E}from"./Field-DkENwXwq.js";import"./Tooltip-DHWIEx2k.js";import"./Combobox-XlOJMzy9.js";import{r as Fe,t as Ie}from"./DateCalendar-D-lCdaAE.js";import"./DropdownMenu-DdfV1PRy.js";import{n as Le,t as D}from"./Input-kMNCVPDM.js";import{n as Re,r as O,t as k}from"./Radio-DuhtoVBa.js";import"./Select-1jv9nYY3.js";import{n as ze,t as A}from"./Switch-Dh2xfWGr.js";import{n as Be,t as Ve}from"./Textarea-DaN9SOzm.js";import{n as He,t as Ue}from"./FieldSet-3QNSlM8i.js";import{n as We,t as j}from"./Flex-BgSGLCjr.js";import{n as Ge,t as M}from"./Grid-DTMqr_jN.js";import{n as Ke,t as N}from"./Icon-B_dE09lb.js";import{n as qe,t as P}from"./Tag-CBP0XFOK.js";import"./Popover-B8uo39qr.js";import{n as Je,t as F}from"./Progress-BGFalqV8.js";import{a as Ye,i as I,n as Xe,r as L,t as Ze}from"./Sidebar-0lt4Zh5D.js";import{n as Qe,t as R}from"./Skeleton-DjcNx1g0.js";import{a as $e,i as z,n as B,r as et,t as tt}from"./Tabs-D52IwODX.js";import{n as nt,t as V}from"./TagsInput-DKX6MEzJ.js";import"./Toast-_2-flQg-.js";var H,U;function W(){return(W=e((()=>{H=`
  .cssapi-fixture { padding: 1.5rem; max-width: 72rem; margin: 0 auto; }
  .cssapi-fixture__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  .cssapi-fixture__column {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  /* Wrapper around the section list. Used on BOTH columns so the
   * React side (Fragment expanding to many <section>s) and the
   * vanilla side (dangerouslySetInnerHTML producing a single wrapper
   * div whose children are the <section>s) get the same 1.5rem gap
   * between samples. Without this, the vanilla side wrapper eats the
   * column flex gap and the sections inside stack with margin: 0. */
  .cssapi-fixture__samples {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  .cssapi-fixture__column-label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-foreground-muted);
    margin-bottom: 0.25rem;
  }
  .cssapi-fixture__sample {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1rem;
    border: 1px solid var(--color-border);
    border-radius: 0.375rem;
    background-color: var(--color-surface);
  }
  .cssapi-fixture__sample-label {
    font-family: var(--font-mono);
    font-variant-ligatures: none;
    font-size: 0.7rem;
    color: var(--color-foreground-muted);
  }
  .cssapi-fixture__sample-row {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    flex-wrap: wrap;
  }
  .cssapi-fixture__sample-stack {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .cssapi-fixture__dialog-host {
    position: relative;
    min-height: 12rem;
    border-radius: 0.375rem;
    overflow: hidden;
    isolation: isolate;
  }
  .cssapi-fixture__sr-only {
    position: absolute;
    width: 1px; height: 1px;
    padding: 0; margin: -1px;
    overflow: hidden;
    clip: rect(0,0,0,0);
    white-space: nowrap;
    border-width: 0;
  }
  /* Dialog/Toast portal-mounted markup uses fixed positioning in
   * production. Scope them to the dialog host so the static fixture
   * doesn't take over the viewport. */
  .cssapi-fixture__dialog-host .st-dialog__overlay,
  .cssapi-fixture__dialog-host .st-dialog__content {
    position: absolute;
  }
  .cssapi-fixture__dialog-host .st-dialog__overlay {
    inset: 0;
  }
  .cssapi-fixture__dialog-host .st-dialog__content {
    top: 50%; left: 50%;
    translate: -50% -50%;
    max-width: 22rem;
    width: 90%;
  }
`,U=`
<section class="cssapi-fixture__sample" data-component="text">
  <span class="cssapi-fixture__sample-label">Text — .st-text</span>
  <p class="st-text st-text--body st-text--md st-text--default">Body text.</p>
  <p class="st-text st-text--body st-text--sm st-text--muted">Muted small text.</p>
</section>

<section class="cssapi-fixture__sample" data-component="icon">
  <span class="cssapi-fixture__sample-label">Icon — .st-icon</span>
  <div class="cssapi-fixture__sample-row">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2" stroke-linecap="round"
         stroke-linejoin="round"
         class="st-icon st-icon--md st-icon--default" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2" stroke-linecap="round"
         stroke-linejoin="round"
         class="st-icon st-icon--md st-icon--error" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="separator">
  <span class="cssapi-fixture__sample-label">Separator — .st-separator</span>
  <p class="st-text st-text--body st-text--sm st-text--muted">Above</p>
  <div class="st-separator st-separator--horizontal" role="none"></div>
  <p class="st-text st-text--body st-text--sm st-text--muted">Below</p>
</section>

<section class="cssapi-fixture__sample" data-component="spinner">
  <span class="cssapi-fixture__sample-label">Spinner — .st-spinner</span>
  <div class="cssapi-fixture__sample-row">
    <div class="st-spinner st-spinner--default st-spinner--md" role="status">
      <svg class="st-spinner__rotor" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle class="st-spinner__track" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
        <path class="st-spinner__arc" d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
      </svg>
      <span class="st-spinner__label">Loading</span>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="button">
  <span class="cssapi-fixture__sample-label">Button — .st-btn</span>
  <div class="cssapi-fixture__sample-row">
    <button type="button" class="st-btn st-btn--primary st-btn--md">
      <span class="st-btn__spinner-overlay" aria-hidden="true"></span>
      <span class="st-btn__content">Primary</span>
    </button>
    <button type="button" class="st-btn st-btn--secondary st-btn--md">
      <span class="st-btn__spinner-overlay" aria-hidden="true"></span>
      <span class="st-btn__content">Secondary</span>
    </button>
    <button type="button" class="st-btn st-btn--destructive st-btn--md">
      <span class="st-btn__spinner-overlay" aria-hidden="true"></span>
      <span class="st-btn__content">Destructive</span>
    </button>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="badge">
  <span class="cssapi-fixture__sample-label">Badge — .st-badge</span>
  <div class="cssapi-fixture__sample-row">
    <span class="st-badge st-badge--success st-badge--subtle st-badge--md">Saved</span>
    <span class="st-badge st-badge--error st-badge--solid st-badge--md">Failed</span>
    <span class="st-badge st-badge--info st-badge--outline st-badge--md">Beta</span>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="callout">
  <span class="cssapi-fixture__sample-label">Callout — .st-callout</span>
  <div class="st-callout st-callout--info st-callout--subtle">
    <svg class="st-callout__icon" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2" stroke-linecap="round"
         stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
    </svg>
    <div class="st-callout__content">
      <div class="st-callout__title">Heads up</div>
      <div class="st-callout__body">Subtle appearance.</div>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="input">
  <span class="cssapi-fixture__sample-label">Input — .st-input</span>
  <div class="cssapi-fixture__sample-stack">
    <div class="st-input-wrapper st-input-wrapper--md">
      <input type="text" placeholder="Default" class="st-input" aria-label="fixture-input-default" />
    </div>
    <div class="st-input-wrapper st-input-wrapper--md">
      <input type="text" placeholder="Error" class="st-input" aria-invalid="true" aria-label="fixture-input-error" />
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="textarea">
  <span class="cssapi-fixture__sample-label">Textarea — .st-textarea</span>
  <textarea rows="2" placeholder="Default" class="st-textarea st-textarea--md" aria-label="fixture-textarea-default"></textarea>
</section>

<section class="cssapi-fixture__sample" data-component="checkbox">
  <span class="cssapi-fixture__sample-label">Checkbox — .st-checkbox</span>
  <div class="cssapi-fixture__sample-row">
    <div class="st-checkbox-wrapper">
      <button type="button" id="fixture-cb-1" role="checkbox" aria-checked="false"
              data-state="unchecked" class="st-checkbox st-checkbox--md">
        <span class="st-checkbox__indicator">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z" fill="currentColor" />
          </svg>
        </span>
      </button>
      <label for="fixture-cb-1" class="st-checkbox-wrapper__label">Unchecked</label>
    </div>
    <div class="st-checkbox-wrapper">
      <button type="button" id="fixture-cb-2" role="checkbox" aria-checked="true"
              data-state="checked" class="st-checkbox st-checkbox--md">
        <span class="st-checkbox__indicator">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z" fill="currentColor" />
          </svg>
        </span>
      </button>
      <label for="fixture-cb-2" class="st-checkbox-wrapper__label">Checked</label>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="switch">
  <span class="cssapi-fixture__sample-label">Switch — .st-switch</span>
  <div class="cssapi-fixture__sample-row">
    <div class="st-switch-wrapper">
      <button type="button" id="fixture-sw-1" role="switch" aria-checked="false"
              data-state="unchecked" class="st-switch st-switch--md">
        <span class="st-switch__check">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z" fill="currentColor" />
          </svg>
        </span>
        <span class="st-switch__thumb" data-state="unchecked"></span>
      </button>
      <label for="fixture-sw-1" class="st-switch-wrapper__label">Off</label>
    </div>
    <div class="st-switch-wrapper">
      <button type="button" id="fixture-sw-2" role="switch" aria-checked="true"
              data-state="checked" class="st-switch st-switch--md">
        <span class="st-switch__check">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2.5 8.5L3.5 7.5L6.5 10.5L12.5 3.5L13.5 4.5L6.5 12.5Z" fill="currentColor" />
          </svg>
        </span>
        <span class="st-switch__thumb" data-state="checked"></span>
      </button>
      <label for="fixture-sw-2" class="st-switch-wrapper__label">On</label>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="radio">
  <span class="cssapi-fixture__sample-label">Radio — .st-radio</span>
  <div role="radiogroup" class="st-radio-group">
    <div class="st-radio-wrapper">
      <button type="button" id="fixture-r-a" role="radio" aria-checked="false"
              data-state="unchecked" class="st-radio st-radio--md"></button>
      <label for="fixture-r-a" class="st-radio-wrapper__label">Option A</label>
    </div>
    <div class="st-radio-wrapper">
      <button type="button" id="fixture-r-b" role="radio" aria-checked="true"
              data-state="checked" class="st-radio st-radio--md">
        <span class="st-radio__indicator"><span class="st-radio__dot"></span></span>
      </button>
      <label for="fixture-r-b" class="st-radio-wrapper__label">Option B</label>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="field">
  <span class="cssapi-fixture__sample-label">Field — .st-field</span>
  <div class="st-field" data-error="true">
    <div class="st-field__label-row">
      <label for="fixture-field-name" class="st-field__label">
        Name<span class="st-field__required-marker">*</span>
      </label>
    </div>
    <div class="st-input-wrapper st-input-wrapper--md">
      <input id="fixture-field-name" class="st-input" required
             aria-invalid="true" aria-describedby="fixture-field-name-error" />
    </div>
    <p id="fixture-field-name-error" class="st-field__error">Name is required</p>
  </div>
  <div class="st-field">
    <div class="st-field__label-row">
      <label for="fixture-field-phone" class="st-field__label">Phone</label>
      <div class="st-badge st-badge--neutral st-badge--subtle st-badge--sm st-field__optional-badge"
           aria-hidden="true">Optional</div>
    </div>
    <div class="st-input-wrapper st-input-wrapper--md">
      <input id="fixture-field-phone" class="st-input" type="tel" />
    </div>
  </div>
  <div class="st-field">
    <div class="st-field__label-row">
      <label for="fixture-field-email" class="st-field__label">Email</label>
      <div class="st-badge st-badge--error st-badge--subtle st-badge--sm st-field__required-badge"
           aria-hidden="true">Required</div>
    </div>
    <div class="st-input-wrapper st-input-wrapper--md">
      <input id="fixture-field-email" class="st-input" type="email" aria-required="true" />
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="fieldset">
  <span class="cssapi-fixture__sample-label">FieldSet — .st-fieldset</span>
  <fieldset class="st-fieldset">
    <legend class="st-fieldset__legend">Personal Info</legend>
    <div class="st-fieldset__children">
      <div class="st-field">
        <div class="st-field__label-row">
          <label for="fixture-fs-first" class="st-field__label">First name</label>
        </div>
        <div class="st-input-wrapper st-input-wrapper--md">
          <input id="fixture-fs-first" class="st-input" />
        </div>
      </div>
    </div>
  </fieldset>
</section>

<section class="cssapi-fixture__sample" data-component="tooltip">
  <span class="cssapi-fixture__sample-label">Tooltip — .st-tooltip__content (static)</span>
  <div class="st-tooltip__content" data-state="instant-open" data-side="bottom" role="tooltip">
    Tooltip body
    <svg class="st-tooltip__arrow" width="10" height="5" viewBox="0 0 30 10" aria-hidden="true">
      <polygon points="0,0 30,0 15,10" />
    </svg>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="select">
  <span class="cssapi-fixture__sample-label">Select — .st-select__trigger (closed)</span>
  <button type="button" class="st-select__trigger st-select__trigger--md"
          aria-haspopup="listbox" aria-expanded="false" data-state="closed">
    <span class="st-select__value">Pick a fruit</span>
    <svg class="st-select__icon" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2" stroke-linecap="round"
         stroke-linejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
</section>

<section class="cssapi-fixture__sample" data-component="code">
  <span class="cssapi-fixture__sample-label">Code — .st-code</span>
  <p class="st-text st-text--body st-text--sans st-text--md st-text--default">
    <code class="st-code">Provider</code> で、<code class="st-code">data-theme</code> を切り替える。
  </p>
</section>

<section class="cssapi-fixture__sample" data-component="combobox">
  <span class="cssapi-fixture__sample-label">Combobox — .st-combobox__content (static, no portal)</span>
  <button type="button" class="st-combobox__trigger st-combobox__trigger--md" role="combobox"
          aria-label="Fruit" aria-haspopup="dialog" aria-expanded="true" data-state="open">
    <span class="st-combobox__value">Apple</span>
    <svg class="st-combobox__icon" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2" stroke-linecap="round"
         stroke-linejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
  <!-- data-state is omitted on the panel so the enter animation cannot freeze
       the static dist render mid-motion. -->
  <div class="st-combobox__content" role="dialog" aria-label="Fruit" style="position: static;">
    <div class="st-combobox__search">
      <svg class="st-combobox__search-icon" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
      </svg>
      <input class="st-combobox__input" type="search" placeholder="Search" aria-label="Search" />
    </div>
    <div class="st-combobox__list" role="listbox" aria-label="Fruit">
      <div class="st-combobox__item" role="option" aria-selected="true" data-state="checked">
        <span class="st-combobox__item-indicator">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
               stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <span class="st-combobox__item-text">Apple</span>
      </div>
      <div class="st-combobox__item" role="option" aria-selected="false" data-highlighted="">
        <span class="st-combobox__item-indicator"></span>
        <span class="st-combobox__item-text">Banana</span>
      </div>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="toast">
  <span class="cssapi-fixture__sample-label">Toast — .st-toast (static, no portal)</span>
  <div class="st-toast st-toast--success st-toast--subtle" role="status" aria-live="polite">
    <svg class="st-toast__icon" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2" stroke-linecap="round"
         stroke-linejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
    <div class="st-toast__content">
      <div class="st-toast__title">Saved</div>
      <div class="st-toast__description">Your changes are saved.</div>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="dialog">
  <span class="cssapi-fixture__sample-label">Dialog — .st-dialog__* (static, scoped)</span>
  <div class="cssapi-fixture__dialog-host">
    <div class="st-dialog__overlay"></div>
    <div class="st-dialog__content" role="dialog" aria-modal="true"
         aria-labelledby="fixture-dialog-title" aria-describedby="fixture-dialog-desc">
      <div class="st-dialog__header">
        <h2 id="fixture-dialog-title" class="st-dialog__title">Confirm</h2>
        <p id="fixture-dialog-desc" class="st-dialog__description">Are you sure?</p>
      </div>
      <div class="st-dialog__footer">
        <button type="button" class="st-btn st-btn--secondary st-btn--md">
          <span class="st-btn__spinner-overlay" aria-hidden="true"></span>
          <span class="st-btn__content">Cancel</span>
        </button>
        <button type="button" class="st-btn st-btn--primary st-btn--md">
          <span class="st-btn__spinner-overlay" aria-hidden="true"></span>
          <span class="st-btn__content">Confirm</span>
        </button>
      </div>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="dropdownmenu">
  <span class="cssapi-fixture__sample-label">DropdownMenu — .st-dropdown-menu__* (static, no portal)</span>
  <div class="st-dropdown-menu__content" role="menu" data-state="open" style="position: static;">
    <div class="st-dropdown-menu__label">Actions</div>
    <div class="st-dropdown-menu__separator"></div>
    <div class="st-dropdown-menu__item" role="menuitem" data-highlighted>
      <svg class="st-dropdown-menu__item-icon" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
      Edit
      <span class="st-dropdown-menu__shortcut">⌘E</span>
    </div>
    <div class="st-dropdown-menu__item st-dropdown-menu__checkbox-item" role="menuitemcheckbox" aria-checked="true">
      <span class="st-dropdown-menu__item-indicator">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      Status Bar
    </div>
    <div class="st-dropdown-menu__item st-dropdown-menu__radio-item" role="menuitemradio" aria-checked="true">
      <span class="st-dropdown-menu__item-indicator">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="12" />
        </svg>
      </span>
      Bottom
    </div>
    <div class="st-dropdown-menu__item st-dropdown-menu__sub-trigger" role="menuitem" data-state="closed">
      Share
      <svg class="st-dropdown-menu__sub-trigger-chevron" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <path d="m9 18 6-6-6-6" />
      </svg>
    </div>
    <div class="st-dropdown-menu__separator"></div>
    <div class="st-dropdown-menu__item st-dropdown-menu__item--destructive" role="menuitem">
      Delete
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="tabs">
  <span class="cssapi-fixture__sample-label">Tabs — .st-tabs__* (static, no JS)</span>
  <div class="st-tabs" data-orientation="horizontal">
    <div class="st-tabs__list" role="tablist" data-orientation="horizontal">
      <button class="st-tabs__trigger" role="tab" type="button" data-state="active" aria-selected="true">
        <svg class="st-tabs__trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
        </svg>
        Account
      </button>
      <button class="st-tabs__trigger" role="tab" type="button" data-state="inactive" aria-selected="false">
        Password
      </button>
      <button class="st-tabs__trigger" role="tab" type="button" data-state="inactive" aria-selected="false" disabled>
        Team
      </button>
      <!-- The indicator is JS-positioned in the React layer; this static sample
           pins it under the active tab by hand (transform/width inline). The
           translateX matches the list's 4px focus-ring padding so it aligns
           under the first tab. -->
      <span class="st-tabs__indicator" aria-hidden="true"
            style="transform: translateX(4px); width: 102px; opacity: 1;"></span>
    </div>
    <div class="st-tabs__content" role="tabpanel">Manage your account details and email.</div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="breadcrumb">
  <span class="cssapi-fixture__sample-label">Breadcrumb — .st-breadcrumb__*</span>
  <nav class="st-breadcrumb" aria-label="Breadcrumb">
    <ol class="st-breadcrumb__list">
      <li class="st-breadcrumb__item"><a class="st-breadcrumb__link" href="#home">Home</a></li>
      <li class="st-breadcrumb__item"><a class="st-breadcrumb__link" href="#projects">Projects</a></li>
      <li class="st-breadcrumb__item"><span class="st-breadcrumb__page" aria-current="page">Settings</span></li>
    </ol>
  </nav>
</section>

<section class="cssapi-fixture__sample" data-component="accordion">
  <span class="cssapi-fixture__sample-label">Accordion — .st-accordion__* (static, no JS)</span>
  <!-- The panel's data-state is deliberately omitted: [data-state="open"]
       runs a height keyframe that reads Radix's
       --radix-accordion-content-height, which no JS sets here, so a paused
       frame would freeze it at height 0. Without the attribute the panel
       shows its resolved open size. The item and trigger keep data-state —
       the chevron turn is a transition, not a keyframe. -->
  <div class="st-accordion">
    <div class="st-accordion__item" data-state="open">
      <h3 class="st-accordion__header">
        <button class="st-accordion__trigger" type="button" id="cssapi-accordion-trigger-1"
                aria-expanded="true" aria-controls="cssapi-accordion-panel-1" data-state="open">
          How long does shipping take?
          <svg class="st-accordion__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div class="st-accordion__content" role="region" id="cssapi-accordion-panel-1"
           aria-labelledby="cssapi-accordion-trigger-1">
        <div class="st-accordion__content-inner">Orders ship within two business days.</div>
      </div>
    </div>
    <div class="st-accordion__item" data-state="closed">
      <h3 class="st-accordion__header">
        <button class="st-accordion__trigger" type="button" aria-expanded="false" data-state="closed">
          Can I return an item?
          <svg class="st-accordion__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
    </div>
    <div class="st-accordion__item" data-state="closed" data-disabled="">
      <h3 class="st-accordion__header">
        <button class="st-accordion__trigger" type="button" aria-expanded="false" data-state="closed"
                data-disabled="" disabled>
          How do I contact support?
          <svg class="st-accordion__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="popover">
  <span class="cssapi-fixture__sample-label">Popover — .st-popover__content (static, no portal)</span>
  <!-- data-state is deliberately omitted: the enter animation on
       [data-state="open"] uses a slide transform, which the static dist smoke
       test (animations paused) could freeze mid-motion. The base rule already
       carries the full panel surface (border / padding / shadow), so the
       resolved "open" visual is identical without triggering the keyframe. -->
  <div class="st-popover__content" role="dialog" data-side="bottom" style="position: static;">
    <p>Place any content inside the popover panel.</p>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="skeleton">
  <span class="cssapi-fixture__sample-label">Skeleton — .st-skeleton</span>
  <div class="cssapi-fixture__sample-row">
    <div class="st-skeleton" style="height: 1rem; width: 12rem;" aria-hidden="true"></div>
    <div class="st-skeleton" style="height: 3rem; width: 3rem; border-radius: 9999px;" aria-hidden="true"></div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="card">
  <span class="cssapi-fixture__sample-label">Card — .st-card</span>
  <div class="st-card st-card--filled" style="width: 16rem;">
    <div class="st-card__header">
      <div class="st-card__title">Card title</div>
      <div class="st-card__description">A short supporting description.</div>
    </div>
    <div class="st-card__content">Main content goes here.</div>
    <div class="st-card__footer">Footer</div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="cellgroup">
  <span class="cssapi-fixture__sample-label">CellGroup — .st-cell-group</span>
  <dl class="st-cell-group st-cell-group--row st-cell-group--framed st-cell-group--label-top" style="width: 24rem;">
    <div class="st-cell-group__item">
      <dt class="st-cell-group__label">Applications</dt>
      <dd class="st-cell-group__value">12</dd>
      <dd class="st-cell-group__badge"><span class="st-badge st-badge--success st-badge--subtle st-badge--sm">Up</span></dd>
    </div>
    <div class="st-cell-group__item">
      <dt class="st-cell-group__label">Offers</dt>
      <dd class="st-cell-group__value">1</dd>
    </div>
  </dl>
  <div class="st-cell-group st-cell-group--column st-cell-group--framed st-cell-group--label-top" style="width: 24rem; margin-top: 1rem;">
    <div class="st-cell-group__item">Free content</div>
    <div class="st-cell-group__item">More free content</div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="box">
  <span class="cssapi-fixture__sample-label">Box — .st-box</span>
  <div class="st-box st-box--p-4 st-box--py-2" style="border: 1px solid var(--color-border); color: var(--color-foreground-muted); font-size: 0.75rem; width: 16rem;">Padded 16px, 8px top and bottom</div>
</section>

<section class="cssapi-fixture__sample" data-component="flex">
  <span class="cssapi-fixture__sample-label">Flex — .st-flex</span>
  <div class="st-flex st-flex--row st-flex--gap-4 st-flex--align-center st-flex--justify-between" style="width: 24rem;">
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">One</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem; padding-top: 1.5rem; padding-bottom: 1.5rem;">Two</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">Three</div>
  </div>
  <div class="st-flex st-flex--column st-flex--gap-2" style="width: 8rem; margin-top: 1rem;">
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">Stacked 1</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">Stacked 2</div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="grid">
  <span class="cssapi-fixture__sample-label">Grid — .st-grid</span>
  <div class="st-grid st-grid--cols-3 st-grid--gap-2" style="width: 24rem;">
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">1</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">2</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">3</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">4</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">5</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">6</div>
  </div>
  <div class="st-grid st-grid--fit-sm st-grid--gap-4" style="width: 30rem; margin-top: 1rem;">
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">Fit 1</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">Fit 2</div>
    <div style="padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); background-color: var(--color-surface); color: var(--color-foreground-muted); font-size: 0.75rem;">Fit 3</div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="progress">
  <span class="cssapi-fixture__sample-label">Progress — .st-progress</span>
  <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 20rem;">
    <progress class="st-progress st-progress--sm" value="25" max="100" aria-label="Small, 25%"></progress>
    <progress class="st-progress st-progress--md" value="60" max="100" aria-label="Medium, 60%"></progress>
    <progress class="st-progress st-progress--lg" value="100" max="100" aria-label="Large, 100%"></progress>
    <progress class="st-progress st-progress--md" max="100" aria-label="Indeterminate"></progress>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="tag">
  <span class="cssapi-fixture__sample-label">Tag — .st-tag</span>
  <div style="display: flex; flex-direction: column; gap: 0.75rem;">
    <div style="display: flex; align-items: center; gap: 0.75rem;">
      <span class="st-tag st-tag--sm"><span class="st-tag__label">sm</span></span>
      <span class="st-tag st-tag--md"><span class="st-tag__label">md</span></span>
      <span class="st-tag st-tag--lg"><span class="st-tag__label">lg</span></span>
    </div>
    <div style="display: flex; align-items: center; gap: 0.75rem;">
      <span class="st-tag st-tag--md">
        <span id="fixture-tag-apple" class="st-tag__label">Apple</span>
        <button type="button" id="fixture-tag-apple-remove" class="st-tag__remove" aria-label="Remove" aria-labelledby="fixture-tag-apple-remove fixture-tag-apple">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </span>
      <span class="st-tag st-tag--md" data-disabled="true">
        <span id="fixture-tag-pear" class="st-tag__label">Pear</span>
        <button type="button" id="fixture-tag-pear-remove" class="st-tag__remove" aria-label="Remove" aria-labelledby="fixture-tag-pear-remove fixture-tag-pear" disabled>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </span>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="tagsinput">
  <span class="cssapi-fixture__sample-label">TagsInput — .st-tags-input (static markup; adding and removing tags need JS)</span>
  <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 22rem;">
    <div class="st-tags-input st-tags-input--md">
      <ul role="list" class="st-tags-input__list" aria-label="Keywords">
        <li class="st-tags-input__item">
          <span class="st-tag st-tag--md">
            <span id="fixture-ti-design" class="st-tag__label">design</span>
            <button type="button" id="fixture-ti-design-remove" class="st-tag__remove" aria-label="Remove" aria-labelledby="fixture-ti-design-remove fixture-ti-design"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
          </span>
        </li>
        <li class="st-tags-input__item">
          <span class="st-tag st-tag--md">
            <span id="fixture-ti-a11y" class="st-tag__label">a11y</span>
            <button type="button" id="fixture-ti-a11y-remove" class="st-tag__remove" aria-label="Remove" aria-labelledby="fixture-ti-a11y-remove fixture-ti-a11y"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
          </span>
        </li>
      </ul>
      <input type="text" class="st-tags-input__input" aria-label="Keywords" placeholder="Add a keyword" />
      <div role="status" class="st-tags-input__status"></div>
    </div>
    <div class="st-tags-input st-tags-input--md">
      <input type="text" class="st-tags-input__input" aria-label="Error" aria-invalid="true" placeholder="Error" />
    </div>
    <div class="st-tags-input st-tags-input--md">
      <ul role="list" class="st-tags-input__list" aria-label="Disabled keywords">
        <li class="st-tags-input__item">
          <span class="st-tag st-tag--md" data-disabled="true">
            <span id="fixture-ti-off-pear" class="st-tag__label">pear</span>
            <button type="button" id="fixture-ti-off-pear-remove" class="st-tag__remove" aria-label="Remove" aria-labelledby="fixture-ti-off-pear-remove fixture-ti-off-pear" disabled><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
          </span>
        </li>
      </ul>
      <input type="text" class="st-tags-input__input" aria-label="Disabled" disabled />
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="multiselect">
  <span class="cssapi-fixture__sample-label">MultiSelect — .st-multi-select__* (static markup; the panel and selecting need JS)</span>
  <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 22rem;">
    <div class="st-multi-select__trigger st-multi-select__trigger--md" data-state="closed">
      <div class="st-multi-select__control">
        <ul role="list" class="st-multi-select__tags" aria-label="Fruits">
          <li class="st-multi-select__tag-item">
            <span class="st-tag st-tag--md">
              <span id="fixture-ms-apple" class="st-tag__label">apple</span>
              <button type="button" id="fixture-ms-apple-remove" class="st-tag__remove" tabindex="-1" aria-label="Remove" aria-labelledby="fixture-ms-apple-remove fixture-ms-apple"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
            </span>
          </li>
          <li class="st-multi-select__tag-item">
            <span class="st-tag st-tag--md">
              <span id="fixture-ms-cherry" class="st-tag__label">cherry</span>
              <button type="button" id="fixture-ms-cherry-remove" class="st-tag__remove" tabindex="-1" aria-label="Remove" aria-labelledby="fixture-ms-cherry-remove fixture-ms-cherry"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
            </span>
          </li>
        </ul>
        <input type="text" role="combobox" aria-expanded="false" class="st-multi-select__input" aria-label="Fruits" readonly />
      </div>
      <button type="button" class="st-multi-select__clear" aria-label="Clear"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg></button>
      <svg class="st-multi-select__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      <div role="status" class="st-multi-select__status"></div>
    </div>
    <div class="st-multi-select__trigger st-multi-select__trigger--md" data-state="closed">
      <div class="st-multi-select__control">
        <input type="text" role="combobox" aria-expanded="false" class="st-multi-select__input" aria-label="Error" readonly placeholder="Error" aria-invalid="true" />
      </div>
      <svg class="st-multi-select__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      <div role="status" class="st-multi-select__status"></div>
    </div>
    <div class="st-multi-select__trigger st-multi-select__trigger--md" data-state="closed">
      <div class="st-multi-select__control">
        <ul role="list" class="st-multi-select__tags" aria-label="Disabled">
          <li class="st-multi-select__tag-item">
            <span class="st-tag st-tag--md" data-disabled="true">
              <span id="fixture-ms-d-pear" class="st-tag__label">pear</span>
              <button type="button" id="fixture-ms-d-pear-remove" class="st-tag__remove" tabindex="-1" aria-label="Remove" aria-labelledby="fixture-ms-d-pear-remove fixture-ms-d-pear" disabled><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
            </span>
          </li>
        </ul>
        <input type="text" role="combobox" aria-expanded="false" class="st-multi-select__input" aria-label="Disabled" readonly disabled />
      </div>
      <svg class="st-multi-select__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      <div role="status" class="st-multi-select__status"></div>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="datecalendar">
  <span class="cssapi-fixture__sample-label">DateCalendar — .st-date-calendar (static markup; navigation and selection need JS)</span>
  <div class="st-date-calendar" role="group" aria-label="Date">
    <div class="st-date-calendar__months">
      <div class="st-date-calendar__month">
        <div class="st-date-calendar__header">
          <button type="button" class="st-date-calendar__nav st-date-calendar__nav--previous" aria-label="Previous month">‹</button>
          <div class="st-date-calendar__caption" id="fixture-date-caption" aria-live="polite">October 2026</div>
          <button type="button" class="st-date-calendar__nav st-date-calendar__nav--next" aria-label="Next month">›</button>
        </div>
        <table class="st-date-calendar__grid" role="grid" aria-labelledby="fixture-date-caption">
          <thead>
            <tr>
            <th scope="col" class="st-date-calendar__weekday">Sun</th>
            <th scope="col" class="st-date-calendar__weekday">Mon</th>
            <th scope="col" class="st-date-calendar__weekday">Tue</th>
            <th scope="col" class="st-date-calendar__weekday">Wed</th>
            <th scope="col" class="st-date-calendar__weekday">Thu</th>
            <th scope="col" class="st-date-calendar__weekday">Fri</th>
            <th scope="col" class="st-date-calendar__weekday">Sat</th>
            </tr>
          </thead>
          <tbody>
          <tr>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">27</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">28</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">29</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">30</span></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 1, 2026">1</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 2, 2026">2</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 3, 2026">3</button></td>
          </tr>
          <tr>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 4, 2026">4</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 5, 2026">5</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 6, 2026">6</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 7, 2026">7</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 8, 2026">8</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 9, 2026">9</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 10, 2026">10</button></td>
          </tr>
          <tr>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 11, 2026">11</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 12, 2026">12</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 13, 2026">13</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 14, 2026">14</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 15, 2026">15</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 16, 2026">16</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 17, 2026">17</button></td>
          </tr>
          <tr>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 18, 2026">18</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 19, 2026">19</button></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-selected="true"><button type="button" class="st-date-calendar__day" tabindex="0" aria-label="October 20, 2026">20</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 21, 2026">21</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 22, 2026">22</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 23, 2026">23</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-current="date" aria-label="October 24, 2026">24</button></td>
          </tr>
          <tr>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 25, 2026">25</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 26, 2026">26</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 27, 2026">27</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 28, 2026">28</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 29, 2026">29</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 30, 2026">30</button></td>
            <td role="gridcell" class="st-date-calendar__cell"><button type="button" class="st-date-calendar__day" tabindex="-1" aria-label="October 31, 2026">31</button></td>
          </tr>
          <tr>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">1</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">2</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">3</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">4</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">5</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">6</span></td>
            <td role="gridcell" class="st-date-calendar__cell" aria-disabled="true" data-outside="true"><span class="st-date-calendar__day">7</span></td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="avatar">
  <span class="cssapi-fixture__sample-label">Avatar — .st-avatar</span>
  <div class="cssapi-fixture__sample-row">
    <span class="st-avatar st-avatar--sm"><span class="st-avatar__fallback">JD</span></span>
    <span class="st-avatar st-avatar--md"><span class="st-avatar__fallback">AB</span></span>
    <span class="st-avatar st-avatar--lg"><span class="st-avatar__fallback">CD</span></span>
  </div>
  <div class="cssapi-fixture__sample-row">
    <span class="st-avatar st-avatar--md"><span class="st-avatar__fallback">JD</span><span class="st-avatar__status" data-status="online" role="img" aria-label="Online"></span></span>
    <span class="st-avatar st-avatar--md"><span class="st-avatar__fallback">JD</span><span class="st-avatar__status" data-status="away" role="img" aria-label="Away"></span></span>
    <span class="st-avatar st-avatar--md"><span class="st-avatar__fallback">JD</span><span class="st-avatar__status" data-status="busy" role="img" aria-label="Busy"></span></span>
    <span class="st-avatar st-avatar--md"><span class="st-avatar__fallback">JD</span><span class="st-avatar__status" data-status="offline" role="img" aria-label="Offline"></span></span>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="table">
  <span class="cssapi-fixture__sample-label">Table — .st-table</span>
  <div class="st-table-scroll" style="width: 18rem;">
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
        <tr class="st-table__row" data-state="selected">
          <td class="st-table__cell st-table__cell--start">Hanako Sato</td>
          <td class="st-table__cell st-table__cell--end">Editor</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section class="cssapi-fixture__sample" data-component="sidebar">
  <span class="cssapi-fixture__sample-label">Sidebar — .st-sidebar</span>
  <nav class="st-sidebar" aria-label="Account" style="width: 14rem;">
    <div class="st-sidebar__group">
      <div class="st-sidebar__group-label" id="fixture-sidebar-settings">Settings</div>
      <ul class="st-sidebar__list" aria-labelledby="fixture-sidebar-settings">
        <li class="st-sidebar__item"><a class="st-sidebar__link" href="#profile" aria-current="page">Profile</a></li>
        <li class="st-sidebar__item"><a class="st-sidebar__link" href="#billing">Billing <span class="st-sidebar__trailing">12 <span class="st-sidebar__count-label">unpaid</span></span></a></li>
        <li class="st-sidebar__item"><a class="st-sidebar__link" href="#inbox">Inbox <span class="st-sidebar__trailing"><span class="st-sidebar__dot" role="img" aria-label="Unread messages"></span></span></a></li>
      </ul>
    </div>
  </nav>
</section>
`})))()}function rt(){return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`text`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Text — <Text>`}),(0,G.jsx)(_,{variant:`body`,size:`md`,children:`Body text.`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`Muted small text.`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`icon`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Icon — <Icon>`}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-row`,children:[(0,G.jsx)(N,{icon:ae,size:`md`}),(0,G.jsx)(N,{icon:ne,size:`md`,color:`error`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`separator`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Separator — <Separator>`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`Above`}),(0,G.jsx)(Ne,{orientation:`horizontal`,decorative:!0}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`Below`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`spinner`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Spinner — <Spinner>`}),(0,G.jsx)(`div`,{className:`cssapi-fixture__sample-row`,children:(0,G.jsx)(ge,{size:`md`})})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`button`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Button — <Button>`}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-row`,children:[(0,G.jsx)(m,{variant:`primary`,children:`Primary`}),(0,G.jsx)(m,{variant:`secondary`,children:`Secondary`}),(0,G.jsx)(m,{variant:`destructive`,children:`Destructive`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`badge`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Badge — <Badge>`}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-row`,children:[(0,G.jsx)(u,{variant:`success`,appearance:`subtle`,children:`Saved`}),(0,G.jsx)(u,{variant:`error`,appearance:`solid`,children:`Failed`}),(0,G.jsx)(u,{variant:`info`,appearance:`outline`,children:`Beta`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`callout`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Callout — <Callout>`}),(0,G.jsx)(ve,{variant:`info`,appearance:`subtle`,title:`Heads up`,children:`Subtle appearance.`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`input`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Input — <Input>`}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-stack`,children:[(0,G.jsx)(D,{placeholder:`Default`,"aria-label":`fixture-react-input-default`}),(0,G.jsx)(D,{placeholder:`Error`,isError:!0,"aria-label":`fixture-react-input-error`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`textarea`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Textarea — <Textarea>`}),(0,G.jsx)(Ve,{rows:2,placeholder:`Default`,"aria-label":`fixture-react-textarea-default`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`checkbox`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Checkbox — <Checkbox>`}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-row`,children:[(0,G.jsx)(v,{label:`Unchecked`,defaultChecked:!1}),(0,G.jsx)(v,{label:`Checked`,defaultChecked:!0})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`switch`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Switch — <Switch>`}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-row`,children:[(0,G.jsx)(A,{label:`Off`,defaultChecked:!1}),(0,G.jsx)(A,{label:`On`,defaultChecked:!0})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`radio`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Radio — <Radio>`}),(0,G.jsxs)(Re,{defaultValue:`b`,name:`fixture-react-radio`,children:[(0,G.jsx)(k,{value:`a`,label:`Option A`}),(0,G.jsx)(k,{value:`b`,label:`Option B`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`field`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Field — <Field>`}),(0,G.jsx)(E,{label:`Name`,required:!0,isError:!0,error:`Name is required`,children:(0,G.jsx)(D,{})}),(0,G.jsx)(E,{label:`Phone`,optionalLabel:`Optional`,children:(0,G.jsx)(D,{type:`tel`})}),(0,G.jsx)(E,{label:`Email`,required:!0,requiredLabel:`Required`,children:(0,G.jsx)(D,{type:`email`})})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`fieldset`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`FieldSet — <FieldSet>`}),(0,G.jsx)(Ue,{legend:`Personal Info`,children:(0,G.jsx)(E,{label:`First name`,children:(0,G.jsx)(D,{})})})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`tooltip`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Tooltip — portal-mounted (omitted)`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`No comparable React render — Tooltip portals to body. The vanilla column shows the static .st-tooltip__content shape.`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`select`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Select — portal-mounted (omitted)`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`No comparable React render — Select dropdown portals to body. The vanilla column shows the closed trigger only.`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`code`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Code — .st-code`}),(0,G.jsxs)(_,{children:[(0,G.jsx)(y,{children:`Provider`}),` で、`,(0,G.jsx)(y,{children:`data-theme`}),` を切り替える。`]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`combobox`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Combobox — portal-mounted (omitted)`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`No comparable React render — the Combobox panel portals to body. The vanilla column shows the panel statically.`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`toast`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Toast — imperative API (omitted)`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:"No comparable React render — Toast is fired imperatively via `toast()`. The vanilla column shows the static .st-toast frame."})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`dialog`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Dialog — portal-mounted (omitted)`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`No comparable React render — Dialog portals to body. The vanilla column shows a scoped static overlay + content.`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`dropdownmenu`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`DropdownMenu — portal-mounted (omitted)`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`No comparable React render — DropdownMenu portals to body and is JS-driven. The vanilla column shows the static .st-dropdown-menu__content shape.`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`popover`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Popover — portal-mounted (omitted)`}),(0,G.jsx)(_,{variant:`body`,size:`sm`,color:`muted`,children:`No comparable React render — Popover portals to body and is JS-driven. The vanilla column shows the static .st-popover__content shape.`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`tabs`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Tabs — .st-tabs__* (inline, JS-driven)`}),(0,G.jsxs)(tt,{defaultValue:`account`,children:[(0,G.jsxs)(et,{children:[(0,G.jsx)(z,{value:`account`,icon:se,children:`Account`}),(0,G.jsx)(z,{value:`password`,children:`Password`}),(0,G.jsx)(z,{value:`team`,disabled:!0,children:`Team`})]}),(0,G.jsx)(B,{value:`account`,children:`Manage your account details and email.`}),(0,G.jsx)(B,{value:`password`,children:`Change your password here.`}),(0,G.jsx)(B,{value:`team`,children:`Invite and manage team members.`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`breadcrumb`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Breadcrumb — <Breadcrumb>`}),(0,G.jsx)(pe,{children:(0,G.jsxs)(fe,{children:[(0,G.jsx)(d,{children:(0,G.jsx)(p,{href:`#home`,children:`Home`})}),(0,G.jsx)(d,{children:(0,G.jsx)(p,{href:`#projects`,children:`Projects`})}),(0,G.jsx)(d,{children:(0,G.jsx)(de,{children:`Settings`})})]})})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`accordion`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Accordion — .st-accordion__* (inline, JS-driven)`}),(0,G.jsxs)(te,{type:`single`,collapsible:!0,defaultValue:`shipping`,children:[(0,G.jsxs)(i,{value:`shipping`,children:[(0,G.jsx)(n,{children:`How long does shipping take?`}),(0,G.jsx)(r,{children:`Orders ship within two business days.`})]}),(0,G.jsxs)(i,{value:`returns`,children:[(0,G.jsx)(n,{children:`Can I return an item?`}),(0,G.jsx)(r,{children:`You can return any unused item within 30 days.`})]}),(0,G.jsxs)(i,{value:`support`,disabled:!0,children:[(0,G.jsx)(n,{children:`How do I contact support?`}),(0,G.jsx)(r,{children:`Write to us from the Help page.`})]})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`skeleton`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Skeleton — .st-skeleton`}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-row`,children:[(0,G.jsx)(R,{style:{height:`1rem`,width:`12rem`}}),(0,G.jsx)(R,{style:{height:`3rem`,width:`3rem`,borderRadius:`9999px`}})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`card`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Card — .st-card`}),(0,G.jsxs)(Te,{style:{width:`16rem`},children:[(0,G.jsxs)(ye,{children:[(0,G.jsx)(Se,{children:`Card title`}),(0,G.jsx)(Ce,{children:`A short supporting description.`})]}),(0,G.jsx)(xe,{children:`Main content goes here.`}),(0,G.jsx)(be,{children:`Footer`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`cellgroup`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`CellGroup — .st-cell-group`}),(0,G.jsxs)(g,{direction:`row`,as:`dl`,style:{width:`24rem`},children:[(0,G.jsx)(h,{label:`Applications`,value:`12`,badge:(0,G.jsx)(u,{variant:`success`,size:`sm`,children:`Up`})}),(0,G.jsx)(h,{label:`Offers`,value:`1`})]}),(0,G.jsxs)(g,{style:{width:`24rem`,marginTop:`1rem`},children:[(0,G.jsx)(h,{children:`Free content`}),(0,G.jsx)(h,{children:`More free content`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`box`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Box — .st-box`}),(0,G.jsx)(ue,{padding:4,paddingY:2,style:{...K,border:`1px solid var(--color-border)`,width:`16rem`},children:`Padded 16px, 8px top and bottom`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`flex`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Flex — .st-flex`}),(0,G.jsxs)(j,{gap:4,align:`center`,justify:`between`,style:{width:`24rem`},children:[(0,G.jsx)(`div`,{style:q,children:`One`}),(0,G.jsx)(`div`,{style:{...q,paddingTop:`1.5rem`,paddingBottom:`1.5rem`},children:`Two`}),(0,G.jsx)(`div`,{style:q,children:`Three`})]}),(0,G.jsxs)(j,{direction:`column`,gap:2,style:{width:`8rem`,marginTop:`1rem`},children:[(0,G.jsx)(`div`,{style:q,children:`Stacked 1`}),(0,G.jsx)(`div`,{style:q,children:`Stacked 2`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`grid`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Grid — .st-grid`}),(0,G.jsx)(M,{columns:3,gap:2,style:{width:`24rem`},children:[`1`,`2`,`3`,`4`,`5`,`6`].map(e=>(0,G.jsx)(`div`,{style:q,children:e},e))}),(0,G.jsx)(M,{autoFit:`sm`,gap:4,style:{width:`30rem`,marginTop:`1rem`},children:[`Fit 1`,`Fit 2`,`Fit 3`].map(e=>(0,G.jsx)(`div`,{style:q,children:e},e))})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`progress`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Progress — .st-progress`}),(0,G.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`,width:`20rem`},children:[(0,G.jsx)(F,{size:`sm`,value:25,"aria-label":`Small, 25%`}),(0,G.jsx)(F,{size:`md`,value:60,"aria-label":`Medium, 60%`}),(0,G.jsx)(F,{size:`lg`,value:100,"aria-label":`Large, 100%`}),(0,G.jsx)(F,{size:`md`,"aria-label":`Indeterminate`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`tag`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Tag — .st-tag`}),(0,G.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:[(0,G.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.75rem`},children:[(0,G.jsx)(P,{size:`sm`,children:`sm`}),(0,G.jsx)(P,{size:`md`,children:`md`}),(0,G.jsx)(P,{size:`lg`,children:`lg`})]}),(0,G.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.75rem`},children:[(0,G.jsx)(P,{onRemove:()=>{},children:`Apple`}),(0,G.jsx)(P,{disabled:!0,onRemove:()=>{},children:`Pear`})]})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`tagsinput`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`TagsInput — .st-tags-input (static markup; adding and removing tags need JS)`}),(0,G.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`,width:`22rem`},children:[(0,G.jsx)(V,{"aria-label":`Keywords`,placeholder:`Add a keyword`,defaultValue:[`design`,`a11y`]}),(0,G.jsx)(V,{"aria-label":`Error`,placeholder:`Error`,isError:!0}),(0,G.jsx)(V,{"aria-label":`Disabled`,disabled:!0,defaultValue:[`pear`]})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`multiselect`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`MultiSelect — .st-multi-select__* (static markup; the panel and selecting need JS)`}),(0,G.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`,width:`22rem`},children:[(0,G.jsx)(s,{defaultValue:[`apple`,`cherry`],children:(0,G.jsx)(o,{"aria-label":`Fruits`,clearable:!0})}),(0,G.jsx)(s,{children:(0,G.jsx)(o,{"aria-label":`Error`,placeholder:`Error`,isError:!0})}),(0,G.jsx)(s,{defaultValue:[`pear`],disabled:!0,children:(0,G.jsx)(o,{"aria-label":`Disabled`})})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`datecalendar`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`DateCalendar — .st-date-calendar (static markup; navigation and selection need JS)`}),(0,G.jsx)(Ie,{"aria-label":`Date`,today:`2026-10-24`,defaultValue:`2026-10-20`})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`avatar`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Avatar — .st-avatar`}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-row`,children:[(0,G.jsx)(c,{fallback:`JD`,size:`sm`}),(0,G.jsx)(c,{fallback:`AB`,size:`md`}),(0,G.jsx)(c,{fallback:`CD`,size:`lg`})]}),(0,G.jsxs)(`div`,{className:`cssapi-fixture__sample-row`,children:[(0,G.jsx)(c,{fallback:`JD`,size:`md`,status:`online`,statusLabel:`Online`}),(0,G.jsx)(c,{fallback:`JD`,size:`md`,status:`away`,statusLabel:`Away`}),(0,G.jsx)(c,{fallback:`JD`,size:`md`,status:`busy`,statusLabel:`Busy`}),(0,G.jsx)(c,{fallback:`JD`,size:`md`,status:`offline`,statusLabel:`Offline`})]})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`table`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Table — .st-table`}),(0,G.jsx)(`div`,{style:{width:`18rem`},children:(0,G.jsxs)(je,{striped:!0,bordered:!0,children:[(0,G.jsx)(Ae,{children:`Team members`}),(0,G.jsx)(w,{children:(0,G.jsxs)(T,{children:[(0,G.jsx)(b,{children:`Name`}),(0,G.jsx)(b,{align:`end`,children:`Role`})]})}),(0,G.jsxs)(C,{children:[(0,G.jsxs)(T,{children:[(0,G.jsx)(S,{children:`Taro Tanaka`}),(0,G.jsx)(S,{align:`end`,children:`Admin`})]}),(0,G.jsxs)(T,{selected:!0,children:[(0,G.jsx)(S,{children:`Hanako Sato`}),(0,G.jsx)(S,{align:`end`,children:`Editor`})]})]})]})})]}),(0,G.jsxs)(`section`,{className:`cssapi-fixture__sample`,"data-component":`sidebar`,children:[(0,G.jsx)(`span`,{className:`cssapi-fixture__sample-label`,children:`Sidebar — .st-sidebar`}),(0,G.jsx)(Ze,{"aria-label":`Account`,style:{width:`14rem`},children:(0,G.jsxs)(Xe,{label:`Settings`,children:[(0,G.jsx)(L,{children:(0,G.jsx)(I,{href:`#profile`,"aria-current":`page`,label:`Profile`})}),(0,G.jsx)(L,{children:(0,G.jsx)(I,{href:`#billing`,label:`Billing`,notificationCount:12})}),(0,G.jsx)(L,{children:(0,G.jsx)(I,{href:`#inbox`,label:`Inbox`,hasDot:!0,dotLabel:`Unread messages`})})]})})]})]})}var G,K,q;function J(){return(J=e((()=>{a(),ie(),oe(),ee(),ce(),l(),le(),f(),me(),_e(),we(),Ee(),Oe(),ke(),Fe(),Pe(),He(),We(),Ge(),Ke(),Le(),re(),Je(),O(),Me(),Ye(),Qe(),he(),ze(),x(),$e(),qe(),nt(),De(),Be(),G=t(),K={color:`var(--color-foreground-muted)`,fontSize:`0.75rem`},q={...K,padding:`0.5rem 0.75rem`,border:`1px solid var(--color-border)`,backgroundColor:`var(--color-surface)`}})))()}var Y,X,Z,Q;function $(){return($=e((()=>{W(),J(),Y=t(),X={title:`CSS API/Overview`,parameters:{layout:`fullscreen`}},Z={name:`React vs Vanilla HTML (parity)`,parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}},render:()=>(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`style`,{children:H}),(0,Y.jsxs)(`div`,{className:`cssapi-fixture`,children:[(0,Y.jsx)(`h1`,{className:`st-text st-text--heading st-text--xl st-text--default`,children:`React ↔ Vanilla HTML parity`}),(0,Y.jsxs)(`p`,{className:`st-text st-text--body st-text--sm st-text--muted`,children:["Left column: the React component layer. Right column: hand-written vanilla HTML with the matching `.st-*` class chain. Same fixture is fed into ",(0,Y.jsx)(`code`,{children:`CSSApiDist.vrt.spec.ts`}),` `,`to verify the built `,(0,Y.jsx)(`code`,{children:`dist/schatten.css`}),` renders identically.`]}),(0,Y.jsxs)(`div`,{className:`cssapi-fixture__grid`,style:{marginTop:`1.5rem`},children:[(0,Y.jsxs)(`div`,{className:`cssapi-fixture__column`,children:[(0,Y.jsx)(`span`,{className:`cssapi-fixture__column-label`,children:`React`}),(0,Y.jsx)(`div`,{className:`cssapi-fixture__samples`,children:(0,Y.jsx)(rt,{})})]}),(0,Y.jsxs)(`div`,{className:`cssapi-fixture__column`,children:[(0,Y.jsx)(`span`,{className:`cssapi-fixture__column-label`,children:`Vanilla HTML`}),(0,Y.jsx)(`div`,{className:`cssapi-fixture__samples`,dangerouslySetInnerHTML:{__html:U}})]})]})]})]})},Q=[`ParityComparison`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML (parity)',
  parameters: {
    // Renders every treatment on both columns, including the solid fills whose
    // white-foreground small text is the documented intentional exception
    // (solid trilemma — #344 / #346). Component-level a11y (blocking) guards
    // real regressions.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  render: () => (
    <>
      {/* Fixture chrome — scaffolding only, NOT public API. The same
       * CSS string is injected into the dist HTML page so layout
       * matches across verification paths. */}
      <style>{fixtureChromeCss}</style>

      <div className="cssapi-fixture">
        <h1 className="st-text st-text--heading st-text--xl st-text--default">
          React ↔ Vanilla HTML parity
        </h1>
        <p className="st-text st-text--body st-text--sm st-text--muted">
          Left column: the React component layer. Right column: hand-written vanilla HTML with the
          matching \`.st-*\` class chain. Same fixture is fed into <code>CSSApiDist.vrt.spec.ts</code>{' '}
          to verify the built <code>dist/schatten.css</code> renders identically.
        </p>

        <div className="cssapi-fixture__grid" style={{ marginTop: '1.5rem' }}>
          <div className="cssapi-fixture__column">
            <span className="cssapi-fixture__column-label">React</span>
            {/* Wrap in \`.cssapi-fixture__samples\` so the gap between
             * sections matches the vanilla side, which renders one
             * wrapper div from \`dangerouslySetInnerHTML\`. Without the
             * wrapper here, React's Fragment would flatten all
             * sections directly into the column, getting \`gap: 1.5rem\`
             * from the column itself — but then the vanilla side's
             * sections lose that gap because their wrapper eats it.
             * Mirroring the structure on both sides keeps the gaps
             * symmetric. */}
            <div className="cssapi-fixture__samples">
              <ReactSamples />
            </div>
          </div>
          <div className="cssapi-fixture__column">
            <span className="cssapi-fixture__column-label">Vanilla HTML</span>
            <div
              className="cssapi-fixture__samples"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: The fixture string is authored in this repo and is the single source of truth shared with the dist VRT — see src/docs/__fixtures__/cssApiSamples.tsx file header.
              dangerouslySetInnerHTML={{ __html: vanillaHtml }}
            />
          </div>
        </div>
      </div>
    </>
  ),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as ParityComparison,Q as __namedExportsOrder,X as default};