import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-BWwHCFin.js";import{n,t as r}from"./Field-BXU7r--0.js";import{n as i,t as a}from"./Input-BJclLuQq.js";var o,s,c,l;function u(){return(u=e((()=>{i(),n(),o=t(),s={title:`Components/lv1/Field`,component:r,parameters:{layout:`padded`,docs:{description:{component:'Parity stories — React `<Field>` and a hand-written vanilla `<div>`\nwith the matching `.st-field` class chain must render pixel-identical.\nBacks the VRT in `Field.parity.vrt.spec.ts`.\n\nField is in #297 区分 A (layout / context wrapper, fully renderable\nin vanilla HTML). The form input children\'s class API (`.st-input-\nwrapper` / `.st-input`) is itself covered by sweep-4 Input parity;\nwe reuse the chain here so the demo shows the realistic combined\nsurface (Field chrome wrapping a real input) rather than bare\n`<input>` elements that would render without any visual frame.\n\nThe error case (Name field) demonstrates the visual-less\nobservability hook variant from css-api.md §state: `data-error` lands\non the Field root, but the red border / tinted background on the\ninput come from the inner `.st-input-wrapper:has(.st-input[aria-invalid="true"])`\nselector (sweep-4) — Field root itself is not styled by `[data-error]`.\n\nVanilla consumers MUST wire `htmlFor` / `id` / `aria-describedby` /\n`aria-invalid` themselves — the framework-agnostic CSS does not\nauto-wire ARIA. Per-attribute requirements are documented in\nCSSApi.stories.tsx → Field section.'}}}},c={name:`React vs Vanilla HTML`,render:()=>(0,o.jsxs)(`div`,{className:`grid grid-cols-2 gap-12 max-w-5xl`,children:[(0,o.jsxs)(`div`,{className:`space-y-6`,children:[(0,o.jsx)(`p`,{className:`text-xs text-foreground-muted`,children:`React`}),(0,o.jsx)(r,{label:`Email`,description:`We never share your email`,children:(0,o.jsx)(a,{id:`r1-input`,type:`email`,defaultValue:`user@example.com`})}),(0,o.jsx)(r,{label:`Name`,required:!0,error:`Name is required`,children:(0,o.jsx)(a,{id:`r2-input`,defaultValue:``})}),(0,o.jsx)(r,{label:`Phone`,optionalLabel:`Optional`,children:(0,o.jsx)(a,{id:`r3-input`,type:`tel`})}),(0,o.jsx)(r,{label:`Email`,required:!0,requiredLabel:`Required`,children:(0,o.jsx)(a,{id:`r4-input`,type:`email`})})]}),(0,o.jsxs)(`div`,{className:`space-y-6`,children:[(0,o.jsx)(`p`,{className:`text-xs text-foreground-muted`,children:`Vanilla HTML`}),(0,o.jsxs)(`div`,{className:`st-field`,children:[(0,o.jsx)(`div`,{className:`st-field__label-row`,children:(0,o.jsx)(`label`,{htmlFor:`v1-input`,className:`st-field__label`,children:`Email`})}),(0,o.jsx)(`div`,{id:`v1-description`,className:`st-field__description`,children:`We never share your email`}),(0,o.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,o.jsx)(`input`,{id:`v1-input`,type:`email`,className:`st-input`,defaultValue:`user@example.com`,"aria-describedby":`v1-description`})})]}),(0,o.jsxs)(`div`,{className:`st-field`,"data-error":`true`,children:[(0,o.jsx)(`div`,{className:`st-field__label-row`,children:(0,o.jsxs)(`label`,{htmlFor:`v2-input`,className:`st-field__label`,children:[`Name`,(0,o.jsx)(`span`,{className:`st-field__required-marker`,children:`*`})]})}),(0,o.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,o.jsx)(`input`,{id:`v2-input`,className:`st-input`,defaultValue:``,required:!0,"aria-invalid":`true`,"aria-describedby":`v2-error`})}),(0,o.jsx)(`p`,{id:`v2-error`,className:`st-field__error`,children:`Name is required`})]}),(0,o.jsxs)(`div`,{className:`st-field`,children:[(0,o.jsxs)(`div`,{className:`st-field__label-row`,children:[(0,o.jsx)(`label`,{htmlFor:`v3-input`,className:`st-field__label`,children:`Phone`}),(0,o.jsx)(`div`,{className:`st-badge st-badge--neutral st-badge--subtle st-badge--sm st-field__optional-badge`,"aria-hidden":`true`,children:`Optional`})]}),(0,o.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,o.jsx)(`input`,{id:`v3-input`,type:`tel`,className:`st-input`})})]}),(0,o.jsxs)(`div`,{className:`st-field`,children:[(0,o.jsxs)(`div`,{className:`st-field__label-row`,children:[(0,o.jsx)(`label`,{htmlFor:`v4-input`,className:`st-field__label`,children:`Email`}),(0,o.jsx)(`div`,{className:`st-badge st-badge--error st-badge--subtle st-badge--sm st-field__required-badge`,"aria-hidden":`true`,children:`Required`})]}),(0,o.jsx)(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:(0,o.jsx)(`input`,{id:`v4-input`,type:`email`,className:`st-input`,"aria-required":`true`})})]})]})]})},l=[`Parity`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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