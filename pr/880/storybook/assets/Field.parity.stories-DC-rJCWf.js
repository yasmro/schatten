import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C711WPDs.js";import{n,t as r}from"./Field-qJEoNVYz.js";import{n as i,t as a}from"./Input-D51qaBrD.js";var o,s,c,l;function u(){return(u=e((()=>{i(),n(),o=t(),s={title:`Components/lv1/Field`,component:r,parameters:{docs:{description:{component:'Parity stories — React `<Field>` and a hand-written vanilla `<div>`\nwith the matching `.st-field` class chain must render pixel-identical.\nBacks the VRT in `Field.parity.vrt.spec.ts`.\n\nField is in #297 区分 A (layout / context wrapper, fully renderable\nin vanilla HTML). The form input children\'s class API (`.st-input-\nwrapper` / `.st-input`) is itself covered by sweep-4 Input parity;\nwe reuse the chain here so the demo shows the realistic combined\nsurface (Field chrome wrapping a real input) rather than bare\n`<input>` elements that would render without any visual frame.\n\nThe error case (Name field) demonstrates the visual-less\nobservability hook variant from css-api.md §state: `data-error` lands\non the Field root, but the red border / tinted background on the\ninput come from the inner `.st-input-wrapper:has(.st-input[aria-invalid="true"])`\nselector (sweep-4) — Field root itself is not styled by `[data-error]`.\n\nVanilla consumers MUST wire `htmlFor` / `id` / `aria-describedby` /\n`aria-invalid` themselves — the framework-agnostic CSS does not\nauto-wire ARIA. Per-attribute requirements are documented in\nCSSApi.stories.tsx → Field section.'}},layout:`padded`}},c={name:`React vs Vanilla HTML`,render:()=>o.jsxs(`div`,{className:`grid grid-cols-2 gap-12 max-w-5xl`,children:[o.jsxs(`div`,{className:`space-y-6`,children:[o.jsx(`p`,{className:`text-xs text-foreground-muted`,children:`React`}),o.jsx(r,{label:`Email`,description:`We never share your email`,children:o.jsx(a,{id:`r1-input`,type:`email`,defaultValue:`user@example.com`})}),o.jsx(r,{label:`Name`,required:!0,error:`Name is required`,children:o.jsx(a,{id:`r2-input`,defaultValue:``})}),o.jsx(r,{label:`Phone`,optionalLabel:`Optional`,children:o.jsx(a,{id:`r3-input`,type:`tel`})}),o.jsx(r,{label:`Email`,required:!0,requiredLabel:`Required`,children:o.jsx(a,{id:`r4-input`,type:`email`})})]}),o.jsxs(`div`,{className:`space-y-6`,children:[o.jsx(`p`,{className:`text-xs text-foreground-muted`,children:`Vanilla HTML`}),o.jsxs(`div`,{className:`st-field`,children:[o.jsx(`div`,{className:`st-field__label-row`,children:o.jsx(`label`,{htmlFor:`v1-input`,className:`st-field__label`,children:`Email`})}),o.jsx(`div`,{id:`v1-description`,className:`st-field__description`,children:`We never share your email`}),o.jsx(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:o.jsx(`input`,{id:`v1-input`,type:`email`,className:`st-input`,defaultValue:`user@example.com`,"aria-describedby":`v1-description`})})]}),o.jsxs(`div`,{className:`st-field`,"data-error":`true`,children:[o.jsx(`div`,{className:`st-field__label-row`,children:o.jsxs(`label`,{htmlFor:`v2-input`,className:`st-field__label`,children:[`Name`,o.jsx(`span`,{className:`st-field__required-marker`,children:`*`})]})}),o.jsx(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:o.jsx(`input`,{id:`v2-input`,className:`st-input`,defaultValue:``,required:!0,"aria-invalid":`true`,"aria-describedby":`v2-error`})}),o.jsx(`p`,{id:`v2-error`,className:`st-field__error`,children:`Name is required`})]}),o.jsxs(`div`,{className:`st-field`,children:[o.jsxs(`div`,{className:`st-field__label-row`,children:[o.jsx(`label`,{htmlFor:`v3-input`,className:`st-field__label`,children:`Phone`}),o.jsx(`div`,{className:`st-badge st-badge--neutral st-badge--subtle st-badge--sm st-field__optional-badge`,"aria-hidden":`true`,children:`Optional`})]}),o.jsx(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:o.jsx(`input`,{id:`v3-input`,type:`tel`,className:`st-input`})})]}),o.jsxs(`div`,{className:`st-field`,children:[o.jsxs(`div`,{className:`st-field__label-row`,children:[o.jsx(`label`,{htmlFor:`v4-input`,className:`st-field__label`,children:`Email`}),o.jsx(`div`,{className:`st-badge st-badge--error st-badge--subtle st-badge--sm st-field__required-badge`,"aria-hidden":`true`,children:`Required`})]}),o.jsx(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:o.jsx(`input`,{id:`v4-input`,type:`email`,className:`st-input`,"aria-required":`true`})})]})]})]})},l=[`Parity`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12 max-w-5xl">
      <div className="space-y-6">
        <p className="text-xs text-foreground-muted">React</p>
        <Field label="Email" description="We never share your email">
          <Input id="r1-input" type="email" defaultValue="user@example.com" />
        </Field>
        <Field label="Name" required error="Name is required">
          <Input id="r2-input" defaultValue="" />
        </Field>
        <Field label="Phone" optionalLabel="Optional">
          <Input id="r3-input" type="tel" />
        </Field>
        <Field label="Email" required requiredLabel="Required">
          <Input id="r4-input" type="email" />
        </Field>
      </div>
      <div className="space-y-6">
        <p className="text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="st-field">
          <div className="st-field__label-row">
            <label htmlFor="v1-input" className="st-field__label">
              Email
            </label>
          </div>
          <div id="v1-description" className="st-field__description">
            We never share your email
          </div>
          <div className="st-input-wrapper st-input-wrapper--md">
            <input
              id="v1-input"
              type="email"
              className="st-input"
              defaultValue="user@example.com"
              aria-describedby="v1-description"
            />
          </div>
        </div>
        <div className="st-field" data-error="true">
          <div className="st-field__label-row">
            <label htmlFor="v2-input" className="st-field__label">
              Name
              <span className="st-field__required-marker">*</span>
            </label>
          </div>
          <div className="st-input-wrapper st-input-wrapper--md">
            <input
              id="v2-input"
              className="st-input"
              defaultValue=""
              required
              aria-invalid="true"
              aria-describedby="v2-error"
            />
          </div>
          <p id="v2-error" className="st-field__error">
            Name is required
          </p>
        </div>
        <div className="st-field">
          <div className="st-field__label-row">
            <label htmlFor="v3-input" className="st-field__label">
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
            <input id="v3-input" type="tel" className="st-input" />
          </div>
        </div>
        <div className="st-field">
          <div className="st-field__label-row">
            <label htmlFor="v4-input" className="st-field__label">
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
            <input id="v4-input" type="email" className="st-input" aria-required="true" />
          </div>
        </div>
      </div>
    </div>
  ),
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Parity,l as __namedExportsOrder,s as default};