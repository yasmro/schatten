import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-lEZI4hJg.js";import{n,t as r}from"./Button-qLoVEugV.js";import{n as i,t as a}from"./Field-BdC81C3K.js";import{n as o,t as s}from"./Input-EXCTQiKL.js";import{a as c,c as l,i as u,l as d,o as f,r as p,s as m}from"./docs-ui-DYL6m4Df.js";var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),o(),d(),h=t(),g={title:`Tokens/Spacing`,parameters:{layout:`fullscreen`}},_=[{token:`px`,value:`1px`,px:`1px`,tier:`public`},{token:`0`,value:`0`,px:`0px`,tier:`public`},{token:`0-5`,value:`0.125rem`,px:`2px`,tier:`not public`},{token:`1`,value:`0.25rem`,px:`4px`,tier:`public`},{token:`1-5`,value:`0.375rem`,px:`6px`,tier:`not public`},{token:`2`,value:`0.5rem`,px:`8px`,tier:`public`},{token:`2-5`,value:`0.625rem`,px:`10px`,tier:`not public`},{token:`3`,value:`0.75rem`,px:`12px`,tier:`public`},{token:`3-5`,value:`0.875rem`,px:`14px`,tier:`not public`},{token:`4`,value:`1rem`,px:`16px`,tier:`public`},{token:`5`,value:`1.25rem`,px:`20px`,tier:`public`},{token:`6`,value:`1.5rem`,px:`24px`,tier:`public`},{token:`7`,value:`1.75rem`,px:`28px`,tier:`not public`},{token:`8`,value:`2rem`,px:`32px`,tier:`public`},{token:`9`,value:`2.25rem`,px:`36px`,tier:`not public`},{token:`10`,value:`2.5rem`,px:`40px`,tier:`public`},{token:`12`,value:`3rem`,px:`48px`,tier:`public`},{token:`14`,value:`3.5rem`,px:`56px`,tier:`not public`},{token:`16`,value:`4rem`,px:`64px`,tier:`public`},{token:`20`,value:`5rem`,px:`80px`,tier:`public`},{token:`24`,value:`6rem`,px:`96px`,tier:`public`}],v=({tier:e})=>e===`public`?(0,h.jsx)(`span`,{className:`rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success-emphasis`,children:`public`}):(0,h.jsx)(`span`,{className:`rounded-full bg-warning-subtle px-2 py-0.5 text-xs font-medium text-warning-emphasis`,children:`not public`}),y=({token:e,value:t,px:n,tier:r})=>(0,h.jsxs)(`div`,{className:`flex items-center gap-4 py-3 border-b border-border last:border-b-0`,children:[(0,h.jsx)(`div`,{className:`w-32 shrink-0`,children:(0,h.jsxs)(`p`,{className:`text-sm font-medium text-foreground font-mono`,children:[`--spacing-`,e]})}),(0,h.jsxs)(`div`,{className:`w-24 shrink-0 text-xs text-foreground-muted font-mono`,children:[n,` / `,t]}),(0,h.jsx)(`div`,{className:`w-20 shrink-0`,children:(0,h.jsx)(v,{tier:r})}),(0,h.jsx)(`div`,{className:`flex-1`,children:(0,h.jsx)(`div`,{className:`h-4 bg-theme-500`,style:{width:n}})})]}),b={name:`Spacing Scale`,render:()=>(0,h.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,h.jsx)(c,{children:`Spacing`}),(0,h.jsxs)(p,{children:[`The spacing scale on a 4px base, defined in `,(0,h.jsx)(`code`,{children:`src/core/tokens/spacing.css`}),`.`]}),(0,h.jsx)(m,{path:`foundations/spacing/`,children:`Spacing`}),(0,h.jsx)(f,{children:`Full scale`}),(0,h.jsxs)(u,{children:[(0,h.jsx)(`strong`,{children:`public`}),` tokens are the ones to use. `,(0,h.jsx)(`strong`,{children:`not public`}),` tokens are declared in the CSS, but the manifest does not list them and no component uses them.`]}),(0,h.jsx)(`div`,{className:`border border-border rounded-xl px-5`,children:_.map(e=>(0,h.jsx)(y,{...e},e.token))})]})},x=({heading:e,note:t,values:n})=>(0,h.jsxs)(`div`,{className:`mb-6`,children:[(0,h.jsx)(l,{children:e}),(0,h.jsx)(u,{children:t}),(0,h.jsx)(`div`,{className:`flex flex-wrap items-end gap-4`,children:n.map(e=>(0,h.jsxs)(`div`,{className:`flex flex-col items-center gap-1`,children:[(0,h.jsx)(`div`,{className:`h-6 bg-theme-500`,style:{width:e.px}}),(0,h.jsxs)(`span`,{className:`text-xs font-mono text-foreground`,children:[`--spacing-`,e.step]}),(0,h.jsx)(`span`,{className:`text-[10px] font-mono text-foreground-muted`,children:e.px})]},e.step))})]}),S={name:`Recommended Scale`,render:()=>(0,h.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,h.jsx)(c,{children:`Recommended scale`}),(0,h.jsx)(p,{children:`The steps to reach for inside a component, and between components.`}),(0,h.jsx)(x,{heading:`Inner spacing — gap, padding`,note:`Spacing between elements inside a component or a tight group.`,values:[{step:`1`,px:`4px`},{step:`2`,px:`8px`},{step:`3`,px:`12px`},{step:`4`,px:`16px`},{step:`6`,px:`24px`},{step:`8`,px:`32px`}]}),(0,h.jsx)(x,{heading:`Outer spacing — margin, section gaps`,note:`Spacing between components and between page sections.`,values:[{step:`4`,px:`16px`},{step:`6`,px:`24px`},{step:`8`,px:`32px`},{step:`12`,px:`48px`},{step:`16`,px:`64px`}]}),(0,h.jsx)(f,{children:`Live example`}),(0,h.jsx)(u,{children:`The same Button row at three inner-spacing steps.`}),(0,h.jsx)(`div`,{className:`flex flex-col gap-6`,children:[`2`,`4`,`6`].map(e=>(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`p`,{className:`text-xs font-mono text-foreground-muted mb-2`,children:[`--spacing-`,e]}),(0,h.jsxs)(`div`,{className:`flex`,style:{gap:`var(--spacing-${e})`},children:[(0,h.jsx)(r,{children:`Save`}),(0,h.jsx)(r,{variant:`secondary`,children:`Cancel`}),(0,h.jsx)(r,{variant:`tertiary`,children:`Reset`})]})]},e))})]})},C={name:`Examples`,render:()=>(0,h.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,h.jsx)(c,{children:`Do & Don't`}),(0,h.jsx)(p,{children:`Both rows render, so nothing stops an off-scale value. The left column stays on the scale; the right column does not.`}),(0,h.jsxs)(`div`,{className:`grid grid-cols-2 gap-6`,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(l,{children:`✅ On the scale`}),(0,h.jsxs)(u,{children:[(0,h.jsx)(`code`,{children:`--spacing-2`}),` / `,(0,h.jsx)(`code`,{children:`--spacing-4`})]}),(0,h.jsxs)(`div`,{className:`flex gap-2 p-4 rounded-lg border border-success bg-success-subtle`,children:[(0,h.jsx)(r,{children:`OK`}),(0,h.jsx)(r,{variant:`secondary`,children:`Cancel`})]})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(l,{children:`❌ Off-scale`}),(0,h.jsxs)(u,{children:[(0,h.jsx)(`code`,{children:`28px`}),` / `,(0,h.jsx)(`code`,{children:`36px`})]}),(0,h.jsxs)(`div`,{className:`flex gap-7 p-9 rounded-lg border border-warning bg-warning-subtle`,children:[(0,h.jsx)(r,{children:`OK`}),(0,h.jsx)(r,{variant:`secondary`,children:`Cancel`})]})]})]}),(0,h.jsx)(f,{children:`Form layout`}),(0,h.jsxs)(u,{children:[(0,h.jsx)(`code`,{children:`--spacing-4`}),` between the fields and `,(0,h.jsx)(`code`,{children:`--spacing-2`}),` inside the action row.`]}),(0,h.jsxs)(`div`,{className:`flex flex-col gap-4 rounded-lg border border-border p-6`,children:[(0,h.jsx)(a,{label:`Email`,description:`We'll never share it.`,children:(0,h.jsx)(s,{type:`email`,placeholder:`you@example.com`})}),(0,h.jsx)(a,{label:`Password`,children:(0,h.jsx)(s,{type:`password`,placeholder:`••••••••`})}),(0,h.jsxs)(`div`,{className:`flex gap-2`,children:[(0,h.jsx)(r,{children:`Sign in`}),(0,h.jsx)(r,{variant:`tertiary`,children:`Cancel`})]})]})]})},w=[{token:`0-5`,value:`0.125rem`,px:`2px`},{token:`1-5`,value:`0.375rem`,px:`6px`},{token:`2-5`,value:`0.625rem`,px:`10px`},{token:`3-5`,value:`0.875rem`,px:`14px`}],T={name:`Half Steps`,render:()=>(0,h.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,h.jsx)(c,{children:`Half steps`}),(0,h.jsxs)(p,{children:[(0,h.jsx)(`code`,{children:`--spacing-0-5`}),` through `,(0,h.jsx)(`code`,{children:`--spacing-3-5`}),` are`,` `,(0,h.jsx)(`strong`,{children:`not public`}),`: the manifest does not list them, and no component uses them. Do not use them in application code.`]}),(0,h.jsx)(`div`,{className:`border border-border rounded-xl px-5`,children:w.map(e=>(0,h.jsx)(y,{token:e.token,value:e.value,px:e.px,tier:`not public`},e.token))})]})},E=[`SpacingScale`,`RecommendedScale`,`Examples`,`HalfSteps`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Spacing Scale',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Spacing</PageTitle>
      <Lead>
        The spacing scale on a 4px base, defined in <code>src/core/tokens/spacing.css</code>.
      </Lead>
      <SiteLink path="foundations/spacing/">Spacing</SiteLink>

      <SectionTitle>Full scale</SectionTitle>
      <Note>
        <strong>public</strong> tokens are the ones to use. <strong>not public</strong> tokens are
        declared in the CSS, but the manifest does not list them and no component uses them.
      </Note>
      <div className="border border-border rounded-xl px-5">
        {SPACING_TOKENS.map((t) => (
          <SpacingRow key={t.token} {...t} />
        ))}
      </div>
    </div>
  ),
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Recommended Scale',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Recommended scale</PageTitle>
      <Lead>The steps to reach for inside a component, and between components.</Lead>

      <RecommendBlock
        heading="Inner spacing — gap, padding"
        note="Spacing between elements inside a component or a tight group."
        values={[
          { step: '1', px: '4px' },
          { step: '2', px: '8px' },
          { step: '3', px: '12px' },
          { step: '4', px: '16px' },
          { step: '6', px: '24px' },
          { step: '8', px: '32px' },
        ]}
      />

      <RecommendBlock
        heading="Outer spacing — margin, section gaps"
        note="Spacing between components and between page sections."
        values={[
          { step: '4', px: '16px' },
          { step: '6', px: '24px' },
          { step: '8', px: '32px' },
          { step: '12', px: '48px' },
          { step: '16', px: '64px' },
        ]}
      />

      <SectionTitle>Live example</SectionTitle>
      <Note>The same Button row at three inner-spacing steps.</Note>
      <div className="flex flex-col gap-6">
        {(['2', '4', '6'] as const).map((step) => (
          <div key={step}>
            <p className="text-xs font-mono text-foreground-muted mb-2">--spacing-{step}</p>
            <div className="flex" style={{ gap: \`var(--spacing-\${step})\` }}>
              <Button>Save</Button>
              <Button variant="secondary">Cancel</Button>
              <Button variant="tertiary">Reset</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Examples',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Do &amp; Don't</PageTitle>
      <Lead>
        Both rows render, so nothing stops an off-scale value. The left column stays on the scale;
        the right column does not.
      </Lead>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <SubsectionTitle>✅ On the scale</SubsectionTitle>
          <Note>
            <code>--spacing-2</code> / <code>--spacing-4</code>
          </Note>
          <div className="flex gap-2 p-4 rounded-lg border border-success bg-success-subtle">
            <Button>OK</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </div>

        <div>
          <SubsectionTitle>❌ Off-scale</SubsectionTitle>
          <Note>
            <code>28px</code> / <code>36px</code>
          </Note>
          <div className="flex gap-7 p-9 rounded-lg border border-warning bg-warning-subtle">
            <Button>OK</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </div>
      </div>

      <SectionTitle>Form layout</SectionTitle>
      <Note>
        <code>--spacing-4</code> between the fields and <code>--spacing-2</code> inside the action
        row.
      </Note>
      <div className="flex flex-col gap-4 rounded-lg border border-border p-6">
        <Field label="Email" description="We'll never share it.">
          <Input type="email" placeholder="you@example.com" />
        </Field>
        <Field label="Password">
          <Input type="password" placeholder="••••••••" />
        </Field>
        <div className="flex gap-2">
          <Button>Sign in</Button>
          <Button variant="tertiary">Cancel</Button>
        </div>
      </div>
    </div>
  ),
}`,...C.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Half Steps',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Half steps</PageTitle>
      <Lead>
        <code>--spacing-0-5</code> through <code>--spacing-3-5</code> are{' '}
        <strong>not public</strong>: the manifest does not list them, and no component uses them. Do
        not use them in application code.
      </Lead>

      <div className="border border-border rounded-xl px-5">
        {HALF_STEPS.map((h) => (
          <SpacingRow key={h.token} token={h.token} value={h.value} px={h.px} tier="not public" />
        ))}
      </div>
    </div>
  ),
}`,...T.parameters?.docs?.source}}}})))()}D();export{C as Examples,T as HalfSteps,S as RecommendedScale,b as SpacingScale,E as __namedExportsOrder,g as default};