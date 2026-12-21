import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-BMZ-FVw2.js";import{a as n,c as r,l as i,r as a,s as o,t as s,u as c}from"./docs-ui-DY4i2PKR.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{c(),l=t(),u={title:`Patterns/Layout`,parameters:{layout:`fullscreen`}},d=({children:e})=>(0,l.jsx)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:e}),f=({children:e})=>(0,l.jsx)(`div`,{className:`flex h-12 min-w-12 items-center justify-center rounded-md border border-border bg-surface px-3 text-sm font-medium text-foreground-muted`,children:e}),p=e=>Object.entries(e).map(([e,t])=>`${e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}: ${t};`).join(`
`),m=({style:e,items:t})=>(0,l.jsxs)(`div`,{className:`mb-6`,children:[(0,l.jsx)(s,{children:p(e)}),(0,l.jsx)(`div`,{className:`rounded-lg border border-dashed border-border p-4`,children:(0,l.jsx)(`div`,{style:e,children:t.map(e=>(0,l.jsx)(f,{children:e},e))})})]}),h={name:`Flex (Row & Column)`,render:()=>(0,l.jsxs)(d,{children:[(0,l.jsx)(n,{children:`Layout`}),(0,l.jsxs)(a,{children:[`Schatten ships `,(0,l.jsx)(`code`,{children:`Box`}),`, `,(0,l.jsx)(`code`,{children:`Flex`}),` and `,(0,l.jsx)(`code`,{children:`Grid`}),` for padding, rows, columns and equal-column grids. These samples arrange boxes with plain CSS and the`,` `,(0,l.jsx)(`code`,{children:`--spacing-*`}),` tokens, for the arrangements those props do not cover.`]}),(0,l.jsx)(r,{path:`guides/layout/`,children:`Layout`}),(0,l.jsx)(o,{children:`Rows`}),(0,l.jsx)(i,{children:`Centered, with gap`}),(0,l.jsx)(m,{style:{display:`flex`,alignItems:`center`,gap:`var(--spacing-2)`},items:[`A`,`B`,`C`]}),(0,l.jsx)(i,{children:`Space between`}),(0,l.jsx)(m,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--spacing-2)`},items:[`Logo`,`Nav`,`Profile`]}),(0,l.jsx)(i,{children:`Wrap`}),(0,l.jsx)(m,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--spacing-2)`},items:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`,`13`,`14`]}),(0,l.jsx)(o,{children:`Columns`}),(0,l.jsx)(i,{children:`Stacked, with gap`}),(0,l.jsx)(m,{style:{display:`flex`,flexDirection:`column`,gap:`var(--spacing-4)`},items:[`First`,`Second`,`Third`]}),(0,l.jsx)(i,{children:`Centered column`}),(0,l.jsx)(m,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`var(--spacing-4)`},items:[`First`,`Second`]})]})},g={name:`Grid`,render:()=>(0,l.jsxs)(d,{children:[(0,l.jsx)(n,{children:`Grid`}),(0,l.jsx)(i,{children:`Two columns`}),(0,l.jsx)(m,{style:{display:`grid`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:`var(--spacing-4)`},items:[`1`,`2`,`3`,`4`]}),(0,l.jsx)(i,{children:`As many columns as fit`}),(0,l.jsx)(a,{children:`Resize the preview to watch the column count change. There is no media query.`}),(0,l.jsx)(m,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(min(100%, 10rem), 1fr))`,gap:`var(--spacing-4)`},items:[`A`,`B`,`C`,`D`,`E`]})]})},_=[`FlexRecipes`,`GridRecipes`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Flex (Row & Column)',
  render: () => (
    <Page>
      <PageTitle>Layout</PageTitle>
      <Lead>
        Schatten ships <code>Box</code>, <code>Flex</code> and <code>Grid</code> for padding, rows,
        columns and equal-column grids. These samples arrange boxes with plain CSS and the{' '}
        <code>--spacing-*</code> tokens, for the arrangements those props do not cover.
      </Lead>
      <SiteLink path="guides/layout/">Layout</SiteLink>

      <SectionTitle>Rows</SectionTitle>

      <SubsectionTitle>Centered, with gap</SubsectionTitle>
      <Recipe
        style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}
        items={['A', 'B', 'C']}
      />

      <SubsectionTitle>Space between</SubsectionTitle>
      <Recipe
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--spacing-2)',
        }}
        items={['Logo', 'Nav', 'Profile']}
      />

      <SubsectionTitle>Wrap</SubsectionTitle>
      <Recipe
        style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)' }}
        items={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14']}
      />

      <SectionTitle>Columns</SectionTitle>

      <SubsectionTitle>Stacked, with gap</SubsectionTitle>
      <Recipe
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}
        items={['First', 'Second', 'Third']}
      />

      <SubsectionTitle>Centered column</SubsectionTitle>
      <Recipe
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--spacing-4)',
        }}
        items={['First', 'Second']}
      />
    </Page>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Grid',
  render: () => (
    <Page>
      <PageTitle>Grid</PageTitle>

      <SubsectionTitle>Two columns</SubsectionTitle>
      <Recipe
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 'var(--spacing-4)',
        }}
        items={['1', '2', '3', '4']}
      />

      <SubsectionTitle>As many columns as fit</SubsectionTitle>
      <Lead>Resize the preview to watch the column count change. There is no media query.</Lead>
      <Recipe
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 10rem), 1fr))',
          gap: 'var(--spacing-4)',
        }}
        items={['A', 'B', 'C', 'D', 'E']}
      />
    </Page>
  ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as FlexRecipes,g as GridRecipes,_ as __namedExportsOrder,u as default};