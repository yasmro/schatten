import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BJd_IPTs.js";import{n,t as r}from"./mail-DkcCYjc3.js";import{n as i,t as a}from"./search-DVq87e9B.js";import{n as o,t as s}from"./x-CuqN95V3.js";import{n as c,t as l}from"./Input-BlsOLvMt.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o(),c(),u=t(),d={title:`Components/lv1/Input`,component:l,parameters:{docs:{description:{component:`Parity stories — React \`<Input>\` and a hand-written
\`<div class="st-input-wrapper st-input-wrapper--md"><input class="st-input"></div>\`
must render pixel-identical. Backs the VRT in
\`Input.parity.vrt.spec.ts\`.

Covered combinations:
- 3 sizes (sm / md / lg)
- text adornments (textLeft + textRight)
- icon adornments (iconLeft + iconRight)
- error / disabled / readOnly
- disabled + error / readOnly + error
- type=date (carries the \`.st-input--date\` derived modifier)

Vanilla side carries \`aria-invalid\`, \`readonly\`, and \`disabled\`
manually — the CSS targets those attributes (per css-api.md §state),
so vanilla HTML consumers must set them.

NB: wrapper-click → input focus is **React-only**. The vanilla side
intentionally omits the focus delegation handler so the parity
screenshot reflects what a CSS-only consumer would see.`}},layout:`padded`}},f=()=>u.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,className:`st-input__icon-left`,children:[u.jsx(`circle`,{cx:`11`,cy:`11`,r:`8`}),u.jsx(`path`,{d:`m21 21-4.3-4.3`})]}),p=()=>u.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,className:`st-input__icon-right`,children:[u.jsx(`path`,{d:`M18 6 6 18`}),u.jsx(`path`,{d:`m6 6 12 12`})]}),m=({size:e,isError:t,disabled:n,readOnly:r,defaultValue:i,placeholder:a,type:o,textLeft:s,textRight:c,withIcons:l,id:d})=>{let m=o===`date`||o===`datetime-local`||o===`month`||o===`week`||o===`time`;return u.jsxs(`div`,{className:`st-input-wrapper st-input-wrapper--${e}`,children:[s&&u.jsx(`span`,{className:`st-input__text-left`,children:s}),l&&u.jsx(f,{}),u.jsx(`input`,{id:d,type:o,placeholder:a,defaultValue:i,disabled:n,readOnly:r,"aria-invalid":t?`true`:void 0,className:`st-input${m?` st-input--date`:``}`}),c&&u.jsx(`span`,{className:`st-input__text-right`,children:c}),l&&u.jsx(p,{})]})},h={name:`React vs Vanilla HTML`,render:()=>u.jsxs(`div`,{className:`grid grid-cols-2 gap-12 max-w-5xl`,children:[u.jsxs(`div`,{className:`space-y-3`,children:[u.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`React`}),u.jsx(l,{"aria-label":`in-sm`,size:`sm`,placeholder:`Small`}),u.jsx(l,{"aria-label":`in-md`,size:`md`,placeholder:`Medium`}),u.jsx(l,{"aria-label":`in-lg`,size:`lg`,placeholder:`Large`}),u.jsx(l,{"aria-label":`in-text`,textLeft:`$`,textRight:`USD`,placeholder:`0.00`}),u.jsx(l,{"aria-label":`in-icons`,iconLeft:a,iconRight:s,placeholder:`With icons`}),u.jsx(l,{"aria-label":`in-error`,isError:!0,placeholder:`Error`}),u.jsx(l,{"aria-label":`in-disabled`,disabled:!0,defaultValue:`Disabled`}),u.jsx(l,{"aria-label":`in-readonly`,readOnly:!0,defaultValue:`Read-only`}),u.jsx(l,{"aria-label":`in-disabled-error`,disabled:!0,isError:!0,defaultValue:`Disabled + error`}),u.jsx(l,{"aria-label":`in-readonly-error`,readOnly:!0,isError:!0,defaultValue:`Read-only + error`}),u.jsx(l,{"aria-label":`in-date`,type:`date`}),u.jsx(l,{"aria-label":`in-mail`,iconLeft:r,placeholder:`Email`})]}),u.jsxs(`div`,{className:`space-y-3`,children:[u.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`Vanilla HTML`}),u.jsx(m,{size:`sm`,placeholder:`Small`}),u.jsx(m,{size:`md`,placeholder:`Medium`}),u.jsx(m,{size:`lg`,placeholder:`Large`}),u.jsx(m,{size:`md`,textLeft:`$`,textRight:`USD`,placeholder:`0.00`}),u.jsx(m,{size:`md`,withIcons:!0,placeholder:`With icons`}),u.jsx(m,{size:`md`,isError:!0,placeholder:`Error`}),u.jsx(m,{size:`md`,disabled:!0,defaultValue:`Disabled`}),u.jsx(m,{size:`md`,readOnly:!0,defaultValue:`Read-only`}),u.jsx(m,{size:`md`,disabled:!0,isError:!0,defaultValue:`Disabled + error`}),u.jsx(m,{size:`md`,readOnly:!0,isError:!0,defaultValue:`Read-only + error`}),u.jsx(m,{size:`md`,type:`date`}),u.jsx(m,{size:`md`,withIcons:!0,placeholder:`Email`})]})]})},g=[`Parity`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12 max-w-5xl">
      <div className="space-y-3">
        <p className="text-xs mb-2 text-foreground-muted">React</p>
        <Input aria-label="in-sm" size="sm" placeholder="Small" />
        <Input aria-label="in-md" size="md" placeholder="Medium" />
        <Input aria-label="in-lg" size="lg" placeholder="Large" />
        <Input aria-label="in-text" textLeft="$" textRight="USD" placeholder="0.00" />
        <Input aria-label="in-icons" iconLeft={Search} iconRight={X} placeholder="With icons" />
        <Input aria-label="in-error" isError placeholder="Error" />
        <Input aria-label="in-disabled" disabled defaultValue="Disabled" />
        <Input aria-label="in-readonly" readOnly defaultValue="Read-only" />
        <Input aria-label="in-disabled-error" disabled isError defaultValue="Disabled + error" />
        <Input aria-label="in-readonly-error" readOnly isError defaultValue="Read-only + error" />
        <Input aria-label="in-date" type="date" />
        <Input aria-label="in-mail" iconLeft={Mail} placeholder="Email" />
      </div>
      <div className="space-y-3">
        <p className="text-xs mb-2 text-foreground-muted">Vanilla HTML</p>
        <VanillaInput size="sm" placeholder="Small" />
        <VanillaInput size="md" placeholder="Medium" />
        <VanillaInput size="lg" placeholder="Large" />
        <VanillaInput size="md" textLeft="$" textRight="USD" placeholder="0.00" />
        <VanillaInput size="md" withIcons placeholder="With icons" />
        <VanillaInput size="md" isError placeholder="Error" />
        <VanillaInput size="md" disabled defaultValue="Disabled" />
        <VanillaInput size="md" readOnly defaultValue="Read-only" />
        <VanillaInput size="md" disabled isError defaultValue="Disabled + error" />
        <VanillaInput size="md" readOnly isError defaultValue="Read-only + error" />
        <VanillaInput size="md" type="date" />
        {/* Mail icon is rendered as a Lucide SVG on the React side; the
         * vanilla side uses the SearchIcon helper to demonstrate that any
         * inline SVG with the \`.st-input__icon-left\` class gets the
         * wrapper-derived size. */}
        <VanillaInput size="md" withIcons placeholder="Email" />
      </div>
    </div>
  ),
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Parity,g as __namedExportsOrder,d as default};