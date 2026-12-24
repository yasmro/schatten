import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-bh4SCZq4.js";import{a as n,i as r,n as i,o as a,r as o,s,t as c}from"./Card-BtP058B0.js";var l,u,d,f;function p(){return(p=e((()=>{s(),l=t(),u={title:`Components/lv1/Card`,component:c,parameters:{docs:{description:{component:"Parity story — the React `<Card>` compound and a hand-written vanilla `<div>`\ntree carrying the matching `.st-card*` class chain must render\npixel-identical. Backs the VRT in `Card.parity.vrt.spec.ts`.\n\nThe React `<Card>` import pulls in `Card.css` as a side effect, so the\n`.st-card*` rules are loaded for the vanilla half too.\n\nThe footer here holds plain text rather than a `<Button>` so the comparison\nstays scoped to Card's own surface — Button parity is proven separately."}},layout:`centered`}},d={name:`React vs Vanilla HTML`,render:()=>l.jsxs(`div`,{className:`grid grid-cols-2 gap-12`,children:[l.jsxs(`div`,{children:[l.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`React`}),l.jsxs(c,{className:`w-[280px]`,children:[l.jsxs(n,{children:[l.jsx(a,{children:`Card title`}),l.jsx(o,{children:`A short supporting description.`})]}),l.jsx(i,{children:`Main content goes here.`}),l.jsx(r,{children:`Footer`})]})]}),l.jsxs(`div`,{children:[l.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Vanilla HTML`}),l.jsxs(`div`,{className:`st-card st-card--filled w-[280px]`,children:[l.jsxs(`div`,{className:`st-card__header`,children:[l.jsx(`div`,{className:`st-card__title`,children:`Card title`}),l.jsx(`div`,{className:`st-card__description`,children:`A short supporting description.`})]}),l.jsx(`div`,{className:`st-card__content`,children:`Main content goes here.`}),l.jsx(`div`,{className:`st-card__footer`,children:`Footer`})]})]})]})},f=[`Parity`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div>
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Card className="w-[280px]">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>A short supporting description.</CardDescription>
          </CardHeader>
          <CardContent>Main content goes here.</CardContent>
          <CardFooter>Footer</CardFooter>
        </Card>
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="st-card st-card--filled w-[280px]">
          <div className="st-card__header">
            <div className="st-card__title">Card title</div>
            <div className="st-card__description">A short supporting description.</div>
          </div>
          <div className="st-card__content">Main content goes here.</div>
          <div className="st-card__footer">Footer</div>
        </div>
      </div>
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Parity,f as __namedExportsOrder,u as default};