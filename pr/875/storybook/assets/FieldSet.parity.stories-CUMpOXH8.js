import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-nMlukCpf.js";import{n,t as r}from"./Field-CD6m4xRO.js";import{n as i,t as a}from"./Input-DZBirk_U.js";import{n as o,t as s}from"./FieldSet-CFOAxLao.js";var c,l,u,d;function f(){return(f=e((()=>{n(),i(),o(),c=t(),l={title:`Components/lv1/FieldSet`,component:s,parameters:{docs:{description:{component:"Parity stories — React `<FieldSet>` and a hand-written vanilla\n`<fieldset>` with the matching `.st-fieldset` class chain must render\npixel-identical. Backs the VRT in `FieldSet.parity.vrt.spec.ts`.\n\nFieldSet is in #297 区分 A (layout / context wrapper, fully renderable\nin vanilla HTML). The nested `<Field>` / form input class chains are\ncovered by their own sweeps; we wire them in here so the demo shows a\nrealistic combined surface (FieldSet wrapping Fields wrapping Inputs)\nrather than bare `<input>` elements that would render without a\nvisual frame.\n\nThe error case (Address) demonstrates that:\n- FieldSet root carries `[data-error]` + `[aria-invalid]` for\n  external observability, but does NOT itself drive a visual border\n  (matches the visual-less observability hook variant — css-api.md\n  §state).\n- The inner Field's form input carries `[aria-invalid]` via the\n  FieldSet → Field → input collapse chain, which IS visually\n  styled by `.st-input-wrapper:has(.st-input[aria-invalid])` (sweep-4)."}},layout:`padded`}},u={name:`React vs Vanilla HTML`,render:()=>c.jsxs(`div`,{className:`grid grid-cols-2 gap-12 max-w-5xl`,children:[c.jsxs(`div`,{className:`space-y-6`,children:[c.jsx(`p`,{className:`text-xs text-foreground-muted`,children:`React`}),c.jsxs(s,{legend:`Personal Info`,description:`Optional details`,children:[c.jsx(r,{label:`First name`,children:c.jsx(a,{id:`rfs1`})}),c.jsx(r,{label:`Last name`,children:c.jsx(a,{id:`rfs2`})})]}),c.jsx(s,{legend:`Address`,error:`Address is required`,isError:!0,children:c.jsx(r,{label:`Street`,children:c.jsx(a,{id:`rfs3`})})})]}),c.jsxs(`div`,{className:`space-y-6`,children:[c.jsx(`p`,{className:`text-xs text-foreground-muted`,children:`Vanilla HTML`}),c.jsxs(`fieldset`,{className:`st-fieldset`,"aria-describedby":`vfs1-desc`,children:[c.jsx(`legend`,{className:`st-fieldset__legend`,children:`Personal Info`}),c.jsx(`p`,{id:`vfs1-desc`,className:`st-fieldset__description`,children:`Optional details`}),c.jsxs(`div`,{className:`st-fieldset__children`,children:[c.jsxs(`div`,{className:`st-field`,children:[c.jsx(`div`,{className:`st-field__label-row`,children:c.jsx(`label`,{htmlFor:`vfs1`,className:`st-field__label`,children:`First name`})}),c.jsx(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:c.jsx(`input`,{id:`vfs1`,className:`st-input`})})]}),c.jsxs(`div`,{className:`st-field`,children:[c.jsx(`div`,{className:`st-field__label-row`,children:c.jsx(`label`,{htmlFor:`vfs2`,className:`st-field__label`,children:`Last name`})}),c.jsx(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:c.jsx(`input`,{id:`vfs2`,className:`st-input`})})]})]})]}),c.jsxs(`fieldset`,{className:`st-fieldset`,"data-error":`true`,"aria-invalid":`true`,"aria-describedby":`vfs3-error`,children:[c.jsx(`legend`,{className:`st-fieldset__legend`,children:`Address`}),c.jsx(`div`,{className:`st-fieldset__children`,children:c.jsxs(`div`,{className:`st-field`,"data-error":`true`,children:[c.jsx(`div`,{className:`st-field__label-row`,children:c.jsx(`label`,{htmlFor:`vfs3`,className:`st-field__label`,children:`Street`})}),c.jsx(`div`,{className:`st-input-wrapper st-input-wrapper--md`,children:c.jsx(`input`,{id:`vfs3`,className:`st-input`,"aria-invalid":`true`})})]})}),c.jsx(`p`,{id:`vfs3-error`,className:`st-fieldset__error`,children:`Address is required`})]})]})]})},d=[`Parity`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12 max-w-5xl">
      <div className="space-y-6">
        <p className="text-xs text-foreground-muted">React</p>
        <FieldSet legend="Personal Info" description="Optional details">
          <Field label="First name">
            <Input id="rfs1" />
          </Field>
          <Field label="Last name">
            <Input id="rfs2" />
          </Field>
        </FieldSet>
        <FieldSet legend="Address" error="Address is required" isError>
          <Field label="Street">
            <Input id="rfs3" />
          </Field>
        </FieldSet>
      </div>
      <div className="space-y-6">
        <p className="text-xs text-foreground-muted">Vanilla HTML</p>
        <fieldset className="st-fieldset" aria-describedby="vfs1-desc">
          <legend className="st-fieldset__legend">Personal Info</legend>
          <p id="vfs1-desc" className="st-fieldset__description">
            Optional details
          </p>
          <div className="st-fieldset__children">
            <div className="st-field">
              <div className="st-field__label-row">
                <label htmlFor="vfs1" className="st-field__label">
                  First name
                </label>
              </div>
              <div className="st-input-wrapper st-input-wrapper--md">
                <input id="vfs1" className="st-input" />
              </div>
            </div>
            <div className="st-field">
              <div className="st-field__label-row">
                <label htmlFor="vfs2" className="st-field__label">
                  Last name
                </label>
              </div>
              <div className="st-input-wrapper st-input-wrapper--md">
                <input id="vfs2" className="st-input" />
              </div>
            </div>
          </div>
        </fieldset>
        <fieldset
          className="st-fieldset"
          data-error="true"
          aria-invalid="true"
          aria-describedby="vfs3-error"
        >
          <legend className="st-fieldset__legend">Address</legend>
          <div className="st-fieldset__children">
            <div className="st-field" data-error="true">
              <div className="st-field__label-row">
                <label htmlFor="vfs3" className="st-field__label">
                  Street
                </label>
              </div>
              <div className="st-input-wrapper st-input-wrapper--md">
                <input id="vfs3" className="st-input" aria-invalid="true" />
              </div>
            </div>
          </div>
          <p id="vfs3-error" className="st-fieldset__error">
            Address is required
          </p>
        </fieldset>
      </div>
    </div>
  ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Parity,d as __namedExportsOrder,l as default};