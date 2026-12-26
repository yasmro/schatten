import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-UhtYxAfp.js";import{n,t as r}from"./Spinner-TU2M83W1.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Components/lv1/Spinner`,component:r,parameters:{docs:{description:{component:"Parity stories — React `<Spinner>` and a hand-written vanilla SVG with\nthe matching `.st-spinner` / `.st-spinner__*` class chain must render\npixel-identical. Backs the VRT in `Spinner.parity.vrt.spec.ts`.\n\nThe vanilla side reproduces both spinner types (default rotating circle\nand ripple) using the same SVG geometry the React side emits. The VRT\nspec pauses CSS animations before screenshotting so the comparison is a\nstill-frame match."}},layout:`centered`}},o=({className:e})=>i.jsxs(`div`,{className:e,role:`status`,children:[i.jsxs(`svg`,{className:`st-spinner__rotor`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[i.jsx(`circle`,{className:`st-spinner__track`,cx:`12`,cy:`12`,r:`10`,stroke:`currentColor`,strokeWidth:`3`}),i.jsx(`path`,{className:`st-spinner__arc`,d:`M22 12a10 10 0 0 0-10-10`,stroke:`currentColor`,strokeWidth:`3`,strokeLinecap:`round`})]}),i.jsx(`span`,{className:`sr-only`,children:`Loading`})]}),s=({className:e})=>i.jsxs(`div`,{className:e,role:`status`,children:[i.jsxs(`svg`,{viewBox:`0 0 72 72`,fill:`none`,"aria-hidden":`true`,children:[i.jsx(`circle`,{className:`st-spinner__dot`,cx:`36`,cy:`36`,r:`2.6`}),i.jsx(`circle`,{className:`st-spinner__ripple-1`,cx:`36`,cy:`36`,r:`10`,stroke:`currentColor`,strokeWidth:`1.4`}),i.jsx(`circle`,{className:`st-spinner__ripple-2`,cx:`36`,cy:`36`,r:`10`,stroke:`currentColor`,strokeWidth:`1.2`})]}),i.jsx(`span`,{className:`sr-only`,children:`Loading`})]}),c={name:`React vs Vanilla HTML`,render:()=>i.jsxs(`div`,{className:`grid grid-cols-2 gap-12`,children:[i.jsxs(`div`,{className:`space-y-8`,children:[i.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`React`}),i.jsxs(`div`,{className:`flex items-center gap-6`,children:[i.jsx(r,{size:`sm`}),i.jsx(r,{size:`md`}),i.jsx(r,{size:`lg`})]}),i.jsxs(`div`,{className:`flex items-center gap-6`,children:[i.jsx(r,{type:`ripple`,size:`sm`}),i.jsx(r,{type:`ripple`,size:`md`}),i.jsx(r,{type:`ripple`,size:`lg`})]}),i.jsxs(`div`,{className:`flex items-center gap-6 rounded-md bg-solid p-4`,children:[i.jsx(r,{variant:`inverted`}),i.jsx(r,{variant:`inverted`,type:`ripple`})]})]}),i.jsxs(`div`,{className:`space-y-8`,children:[i.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`Vanilla HTML`}),i.jsxs(`div`,{className:`flex items-center gap-6`,children:[i.jsx(o,{className:`st-spinner st-spinner--default st-spinner--sm`}),i.jsx(o,{className:`st-spinner st-spinner--default st-spinner--md`}),i.jsx(o,{className:`st-spinner st-spinner--default st-spinner--lg`})]}),i.jsxs(`div`,{className:`flex items-center gap-6`,children:[i.jsx(s,{className:`st-spinner st-spinner--default st-spinner--sm`}),i.jsx(s,{className:`st-spinner st-spinner--default st-spinner--md`}),i.jsx(s,{className:`st-spinner st-spinner--default st-spinner--lg`})]}),i.jsxs(`div`,{className:`flex items-center gap-6 rounded-md bg-solid p-4`,children:[i.jsx(o,{className:`st-spinner st-spinner--inverted st-spinner--md`}),i.jsx(s,{className:`st-spinner st-spinner--inverted st-spinner--md`})]})]})]})},l=[`Parity`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="space-y-8">
        <p className="text-xs mb-2 text-foreground-muted">React</p>
        <div className="flex items-center gap-6">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </div>
        <div className="flex items-center gap-6">
          <Spinner type="ripple" size="sm" />
          <Spinner type="ripple" size="md" />
          <Spinner type="ripple" size="lg" />
        </div>
        <div className="flex items-center gap-6 rounded-md bg-solid p-4">
          <Spinner variant="inverted" />
          <Spinner variant="inverted" type="ripple" />
        </div>
      </div>
      <div className="space-y-8">
        <p className="text-xs mb-2 text-foreground-muted">Vanilla HTML</p>
        <div className="flex items-center gap-6">
          <DefaultVanilla className="st-spinner st-spinner--default st-spinner--sm" />
          <DefaultVanilla className="st-spinner st-spinner--default st-spinner--md" />
          <DefaultVanilla className="st-spinner st-spinner--default st-spinner--lg" />
        </div>
        <div className="flex items-center gap-6">
          <RippleVanilla className="st-spinner st-spinner--default st-spinner--sm" />
          <RippleVanilla className="st-spinner st-spinner--default st-spinner--md" />
          <RippleVanilla className="st-spinner st-spinner--default st-spinner--lg" />
        </div>
        <div className="flex items-center gap-6 rounded-md bg-solid p-4">
          <DefaultVanilla className="st-spinner st-spinner--inverted st-spinner--md" />
          <RippleVanilla className="st-spinner st-spinner--inverted st-spinner--md" />
        </div>
      </div>
    </div>
  ),
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Parity,l as __namedExportsOrder,a as default};