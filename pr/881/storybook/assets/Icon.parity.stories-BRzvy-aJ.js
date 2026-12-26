import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-UhtYxAfp.js";import{n,t as r}from"./search-DhQ-tNPJ.js";import{n as i,t as a}from"./Icon-Brx8qEMY.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i(),o=t(),s={title:`Components/lv1/Icon`,component:a,parameters:{docs:{description:{component:'Parity stories — React `<Icon>` and a hand-written vanilla `<svg>` with\nthe matching `.st-icon` class chain must render pixel-identical. Backs\nthe VRT in `Icon.parity.vrt.spec.ts`.\n\nThe vanilla side inlines a Lucide-shaped `<svg>` so the comparison is\napples-to-apples (size + color + stroke), not "Schatten-managed Lucide\nvs raw symbol".'}},layout:`centered`}},c=o.jsxs(o.Fragment,{children:[o.jsx(`circle`,{cx:`11`,cy:`11`,r:`8`}),o.jsx(`path`,{d:`m21 21-4.3-4.3`})]}),l=({className:e})=>o.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:e,"aria-hidden":`true`,children:c}),u={name:`React vs Vanilla HTML`,render:()=>o.jsxs(`div`,{className:`grid grid-cols-2 gap-12`,children:[o.jsxs(`div`,{className:`w-64 space-y-6`,children:[o.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`React`}),o.jsxs(`div`,{className:`flex items-center gap-3`,children:[o.jsx(a,{icon:r,size:`sm`}),o.jsx(a,{icon:r,size:`md`}),o.jsx(a,{icon:r,size:`lg`})]}),o.jsxs(`div`,{className:`flex items-center gap-3`,children:[o.jsx(a,{icon:r,color:`default`}),o.jsx(a,{icon:r,color:`muted`}),o.jsx(a,{icon:r,color:`subtle`}),o.jsx(a,{icon:r,color:`error`}),o.jsx(a,{icon:r,color:`success`})]}),o.jsxs(`div`,{className:`flex items-center gap-3`,children:[o.jsx(a,{icon:r,color:`warning`}),o.jsx(a,{icon:r,color:`info`}),o.jsx(a,{icon:r,color:`vermillion`}),o.jsx(a,{icon:r,color:`indigo`})]}),o.jsxs(`div`,{className:`text-error`,children:[o.jsx(a,{icon:r}),o.jsx(`span`,{className:`ml-2 align-middle text-sm`,children:`inherit on red parent`})]})]}),o.jsxs(`div`,{className:`w-64 space-y-6`,children:[o.jsx(`p`,{className:`text-xs mb-2 text-foreground-muted`,children:`Vanilla HTML`}),o.jsxs(`div`,{className:`flex items-center gap-3`,children:[o.jsx(l,{className:`st-icon st-icon--sm st-icon--inherit`}),o.jsx(l,{className:`st-icon st-icon--md st-icon--inherit`}),o.jsx(l,{className:`st-icon st-icon--lg st-icon--inherit`})]}),o.jsxs(`div`,{className:`flex items-center gap-3`,children:[o.jsx(l,{className:`st-icon st-icon--md st-icon--default`}),o.jsx(l,{className:`st-icon st-icon--md st-icon--muted`}),o.jsx(l,{className:`st-icon st-icon--md st-icon--subtle`}),o.jsx(l,{className:`st-icon st-icon--md st-icon--error`}),o.jsx(l,{className:`st-icon st-icon--md st-icon--success`})]}),o.jsxs(`div`,{className:`flex items-center gap-3`,children:[o.jsx(l,{className:`st-icon st-icon--md st-icon--warning`}),o.jsx(l,{className:`st-icon st-icon--md st-icon--info`}),o.jsx(l,{className:`st-icon st-icon--md st-icon--vermillion`}),o.jsx(l,{className:`st-icon st-icon--md st-icon--indigo`})]}),o.jsxs(`div`,{className:`text-error`,children:[o.jsx(l,{className:`st-icon st-icon--md st-icon--inherit`}),o.jsx(`span`,{className:`ml-2 align-middle text-sm`,children:`inherit on red parent`})]})]})]})},d=[`Parity`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="w-64 space-y-6">
        <p className="text-xs mb-2 text-foreground-muted">React</p>
        <div className="flex items-center gap-3">
          <Icon icon={Search} size="sm" />
          <Icon icon={Search} size="md" />
          <Icon icon={Search} size="lg" />
        </div>
        <div className="flex items-center gap-3">
          <Icon icon={Search} color="default" />
          <Icon icon={Search} color="muted" />
          <Icon icon={Search} color="subtle" />
          <Icon icon={Search} color="error" />
          <Icon icon={Search} color="success" />
        </div>
        <div className="flex items-center gap-3">
          <Icon icon={Search} color="warning" />
          <Icon icon={Search} color="info" />
          <Icon icon={Search} color="vermillion" />
          <Icon icon={Search} color="indigo" />
        </div>
        <div className="text-error">
          <Icon icon={Search} />
          <span className="ml-2 align-middle text-sm">inherit on red parent</span>
        </div>
      </div>
      <div className="w-64 space-y-6">
        <p className="text-xs mb-2 text-foreground-muted">Vanilla HTML</p>
        <div className="flex items-center gap-3">
          <VanillaSvg className="st-icon st-icon--sm st-icon--inherit" />
          <VanillaSvg className="st-icon st-icon--md st-icon--inherit" />
          <VanillaSvg className="st-icon st-icon--lg st-icon--inherit" />
        </div>
        <div className="flex items-center gap-3">
          <VanillaSvg className="st-icon st-icon--md st-icon--default" />
          <VanillaSvg className="st-icon st-icon--md st-icon--muted" />
          <VanillaSvg className="st-icon st-icon--md st-icon--subtle" />
          <VanillaSvg className="st-icon st-icon--md st-icon--error" />
          <VanillaSvg className="st-icon st-icon--md st-icon--success" />
        </div>
        <div className="flex items-center gap-3">
          <VanillaSvg className="st-icon st-icon--md st-icon--warning" />
          <VanillaSvg className="st-icon st-icon--md st-icon--info" />
          <VanillaSvg className="st-icon st-icon--md st-icon--vermillion" />
          <VanillaSvg className="st-icon st-icon--md st-icon--indigo" />
        </div>
        <div className="text-error">
          <VanillaSvg className="st-icon st-icon--md st-icon--inherit" />
          <span className="ml-2 align-middle text-sm">inherit on red parent</span>
        </div>
      </div>
    </div>
  ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Parity,d as __namedExportsOrder,s as default};