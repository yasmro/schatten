import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-zZ1oSzG_.js";import{n,t as r}from"./Progress-BfQnPBAV.js";var i,a,o,s;function c(){return(c=e((()=>{n(),i=t(),a={title:`Components/lv1/Progress`,component:r,parameters:{layout:`centered`,docs:{description:{component:"Parity stories — React `<Progress>` and a hand-written vanilla `<progress>`\nwith the matching `.st-progress` class chain must render pixel-identical.\nBacks the VRT in `Progress.parity.vrt.spec.ts`.\n\nThe React `<Progress>` import pulls in `Progress.css` as a side effect, so the\nrules are loaded for the vanilla half too. The VRT spec pauses animations, so\nthe indeterminate bar is a still frame.\n\nThe vanilla side writes `value`, `max` and `aria-label` by hand: the React\nlayer defaults `max` to 100, while the native default is 1."}}}},o={name:`React vs Vanilla HTML`,render:()=>(0,i.jsxs)(`div`,{className:`grid grid-cols-2 gap-12`,children:[(0,i.jsxs)(`div`,{className:`flex w-[240px] flex-col gap-4`,children:[(0,i.jsx)(`p`,{className:`text-xs text-foreground-muted`,children:`React`}),(0,i.jsx)(r,{"aria-label":`Small`,size:`sm`,value:25}),(0,i.jsx)(r,{"aria-label":`Medium`,size:`md`,value:60}),(0,i.jsx)(r,{"aria-label":`Large`,size:`lg`,value:100}),(0,i.jsx)(r,{"aria-label":`Indeterminate`})]}),(0,i.jsxs)(`div`,{className:`flex w-[240px] flex-col gap-4`,children:[(0,i.jsx)(`p`,{className:`text-xs text-foreground-muted`,children:`Vanilla HTML`}),(0,i.jsx)(`progress`,{className:`st-progress st-progress--sm`,value:25,max:100,"aria-label":`Small`}),(0,i.jsx)(`progress`,{className:`st-progress st-progress--md`,value:60,max:100,"aria-label":`Medium`}),(0,i.jsx)(`progress`,{className:`st-progress st-progress--lg`,value:100,max:100,"aria-label":`Large`}),(0,i.jsx)(`progress`,{className:`st-progress st-progress--md`,max:100,"aria-label":`Indeterminate`})]})]})},s=[`Parity`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="flex w-[240px] flex-col gap-4">
        <p className="text-xs text-foreground-muted">React</p>
        <Progress aria-label="Small" size="sm" value={25} />
        <Progress aria-label="Medium" size="md" value={60} />
        <Progress aria-label="Large" size="lg" value={100} />
        <Progress aria-label="Indeterminate" />
      </div>
      <div className="flex w-[240px] flex-col gap-4">
        <p className="text-xs text-foreground-muted">Vanilla HTML</p>
        <progress className="st-progress st-progress--sm" value={25} max={100} aria-label="Small" />
        <progress
          className="st-progress st-progress--md"
          value={60}
          max={100}
          aria-label="Medium"
        />
        <progress
          className="st-progress st-progress--lg"
          value={100}
          max={100}
          aria-label="Large"
        />
        <progress className="st-progress st-progress--md" max={100} aria-label="Indeterminate" />
      </div>
    </div>
  ),
}`,...o.parameters?.docs?.source}}}})))()}c();export{o as Parity,s as __namedExportsOrder,a as default};