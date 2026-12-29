import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as m}from"./iframe-DeIpl9im.js";import{i as ee,n as e,r as te,t}from"./arrow-up-Ccmb7w-L.js";import{a as ne,c as re,i as ie,l as ae,n as oe,o as se,r as ce,s as le,t as _,u as ue}from"./star-BMEjUC6b.js";import{n as de,t as p}from"./arrow-right-BipfEeYv.js";import{a,c,d,f,i,l,n as h,o,r,s,t as g,u}from"./upload-D-H3jN6f.js";import{n as v,t as y}from"./check-D1NuxQ6p.js";import{n as b,t as x}from"./chevron-down-DyL3ZsGO.js";import{n as S,t as C}from"./chevron-left-DsszuK3Y.js";import{n as w,t as T}from"./chevron-right-MOc2aEO6.js";import{n as E,t as D}from"./chevron-up-DfZb3tCM.js";import{i as O,n as k,r as A,t as j}from"./triangle-exclamation-point-D2UgR-3Z.js";import{n as M,t as N}from"./circle-exclamation-point-CKYX_D-I.js";import{n as P,t as F}from"./copy-DKqpj5k3.js";import{n as I,t as L}from"./info-DITpAUa1.js";import{n as R,t as z}from"./plus-DqoxiIY2.js";import{n as B,t as V}from"./search-JOyLpPTw.js";import{n as H,t as et}from"./settings-C2Gv3mDR.js";import{n as tt,t as nt}from"./trash-DnpcnFLm.js";import{n as rt,t as it}from"./user-BWZVI5G8.js";import{n as at,t as ot}from"./x-BxFSaARL.js";import{n as st,t as U}from"./Icon-B9ZMSQGa.js";var W,G,K,q,J,Y,X,Z,Q;function $(){return($=n((()=>{ee(),ue(),de(),e(),f(),u(),v(),b(),S(),w(),E(),M(),O(),P(),re(),se(),ie(),c(),I(),o(),i(),R(),B(),H(),oe(),tt(),k(),h(),rt(),at(),st(),W=m(),G=[`inherit`,`default`,`muted`,`subtle`,`vermillion`,`indigo`,`error`,`success`,`warning`,`info`,`inverted`,`inverted-muted`,`inverted-subtle`],K={title:`Components/lv1/Icon`,component:U,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{icon:{description:"Lucide icon component to render. Import it from `lucide-react` and pass it directly.",control:!1,table:{type:{summary:`LucideIcon`}}},size:{description:`Size of the icon.`,control:`select`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},color:{description:"Color of the icon. Vocabulary mirrors `Text`’s `color`.",control:`select`,options:G,table:{type:{summary:G.map(n=>`"${n}"`).join(` | `)},defaultValue:{summary:`inherit`}}},"aria-label":{description:'Accessible label. Forwarded to the `<svg>` as-is — the component never overrides it. Its presence is what toggles the icon between decorative and meaningful: omitted → `aria-hidden="true"` is auto-applied; provided → `role="img"` is auto-applied. Those two auto-applied attributes can still be overridden by passing `aria-hidden` / `role` explicitly.',control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`none — icon is decorative (aria-hidden="true")`}}}},args:{icon:V,size:`md`,color:`inherit`}},q={},J={name:`Sizes`,render:()=>W.jsxs(`div`,{className:`flex items-end gap-4`,children:[W.jsx(U,{icon:V,size:`sm`}),W.jsx(U,{icon:V,size:`md`}),W.jsx(U,{icon:V,size:`lg`})]})},Y={name:`Colors`,parameters:{docs:{description:{story:"The `color` vocabulary mirrors `Text`. `inverted-*` colors are previewed on a dark surface."}}},render:()=>W.jsxs(`div`,{className:`flex flex-col gap-4`,children:[W.jsx(`div`,{className:`flex flex-wrap items-center gap-4`,children:[`default`,`muted`,`subtle`,`vermillion`,`indigo`].map(n=>W.jsxs(`div`,{className:`flex flex-col items-center gap-1`,children:[W.jsx(U,{icon:_,size:`lg`,color:n}),W.jsx(`span`,{className:`text-xs text-foreground-muted`,children:n})]},n))}),W.jsx(`div`,{className:`flex flex-wrap items-center gap-4`,children:[`error`,`success`,`warning`,`info`].map(n=>W.jsxs(`div`,{className:`flex flex-col items-center gap-1`,children:[W.jsx(U,{icon:N,size:`lg`,color:n}),W.jsx(`span`,{className:`text-xs text-foreground-muted`,children:n})]},n))}),W.jsx(`div`,{className:`flex flex-wrap items-center gap-4 rounded-md bg-foreground p-4`,children:[`inverted`,`inverted-muted`,`inverted-subtle`].map(n=>W.jsxs(`div`,{className:`flex flex-col items-center gap-1`,children:[W.jsx(U,{icon:_,size:`lg`,color:n}),W.jsx(`span`,{className:`text-xs text-inverted-foreground-muted`,children:n})]},n))})]})},X=[{name:`ArrowRight`,icon:p},{name:`ArrowLeft`,icon:ae},{name:`ArrowUp`,icon:t},{name:`ArrowDown`,icon:te},{name:`ChevronRight`,icon:T},{name:`ChevronLeft`,icon:C},{name:`ChevronDown`,icon:x},{name:`ChevronUp`,icon:D},{name:`Check`,icon:y},{name:`X`,icon:ot},{name:`Plus`,icon:z},{name:`Minus`,icon:a},{name:`Search`,icon:V},{name:`Settings`,icon:et},{name:`Trash2`,icon:nt},{name:`Pencil`,icon:r},{name:`Copy`,icon:F},{name:`Eye`,icon:ce},{name:`EyeOff`,icon:s},{name:`Info`,icon:L},{name:`CircleAlert`,icon:N},{name:`CircleCheck`,icon:A},{name:`TriangleAlert`,icon:j},{name:`Download`,icon:le},{name:`Upload`,icon:g},{name:`ExternalLink`,icon:ne},{name:`Bell`,icon:d},{name:`Calendar`,icon:l},{name:`User`,icon:it},{name:`Star`,icon:_}],Z={name:`Gallery`,parameters:{docs:{description:{story:"A representative selection of `lucide-react` icons. `Icon` accepts any lucide icon — this gallery is documentation, not an allowlist."}}},render:()=>W.jsx(`div`,{className:`grid grid-cols-6 gap-6`,children:X.map(({name:n,icon:m})=>W.jsxs(`div`,{className:`flex flex-col items-center gap-2`,children:[W.jsx(U,{icon:m,size:`lg`,color:`default`}),W.jsx(`span`,{className:`text-xs text-foreground-muted`,children:n})]},n))})},Q=[`Playground`,`Sizes`,`Colors`,`Gallery`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex items-end gap-4">
      <Icon icon={Search} size="sm" />
      <Icon icon={Search} size="md" />
      <Icon icon={Search} size="lg" />
    </div>
  ),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Colors',
  parameters: {
    docs: {
      description: {
        story:
          'The \`color\` vocabulary mirrors \`Text\`. \`inverted-*\` colors are previewed on a dark surface.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        {(['default', 'muted', 'subtle', 'vermillion', 'indigo'] as const).map((color) => (
          <div key={color} className="flex flex-col items-center gap-1">
            <Icon icon={Star} size="lg" color={color} />
            <span className="text-xs text-foreground-muted">{color}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {(['error', 'success', 'warning', 'info'] as const).map((color) => (
          <div key={color} className="flex flex-col items-center gap-1">
            <Icon icon={CircleAlert} size="lg" color={color} />
            <span className="text-xs text-foreground-muted">{color}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4 rounded-md bg-foreground p-4">
        {(['inverted', 'inverted-muted', 'inverted-subtle'] as const).map((color) => (
          <div key={color} className="flex flex-col items-center gap-1">
            <Icon icon={Star} size="lg" color={color} />
            <span className="text-xs text-inverted-foreground-muted">{color}</span>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Gallery',
  parameters: {
    docs: {
      description: {
        story:
          'A representative selection of \`lucide-react\` icons. \`Icon\` accepts any lucide icon — this gallery is documentation, not an allowlist.',
      },
    },
  },
  render: () => (
    <div className="grid grid-cols-6 gap-6">
      {GALLERY_ICONS.map(({ name, icon }) => (
        <div key={name} className="flex flex-col items-center gap-2">
          <Icon icon={icon} size="lg" color="default" />
          <span className="text-xs text-foreground-muted">{name}</span>
        </div>
      ))}
    </div>
  ),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as Colors,Z as Gallery,q as Playground,J as Sizes,Q as __namedExportsOrder,K as default};