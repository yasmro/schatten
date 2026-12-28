import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as o}from"./iframe-DRfSy_5p.js";import{a,c,l,r,s,t,u}from"./docs-ui-tj-U2Ac5.js";var i,e,d,f,p,m,h,g,_;function v(){return(v=n((()=>{u(),i=o(),e={title:`Patterns/Layout`,parameters:{layout:`fullscreen`}},d=({children:n})=>i.jsx(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:n}),f=({children:n})=>i.jsx(`div`,{className:`flex h-12 min-w-12 items-center justify-center rounded-md border border-border bg-surface px-3 text-sm font-medium text-foreground-muted`,children:n}),p=n=>Object.entries(n).map(([n,o])=>`${n.replace(/[A-Z]/g,n=>`-${n.toLowerCase()}`)}: ${o};`).join(`
`),m=({style:n,items:o})=>i.jsxs(`div`,{className:`mb-6`,children:[i.jsx(t,{children:p(n)}),i.jsx(`div`,{className:`rounded-lg border border-dashed border-border p-4`,children:i.jsx(`div`,{style:n,children:o.map(n=>i.jsx(f,{children:n},n))})})]}),h={name:`Flex (Row & Column)`,render:()=>i.jsxs(d,{children:[i.jsx(a,{children:`Layout`}),i.jsxs(r,{children:[`Schatten ships `,i.jsx(`code`,{children:`Box`}),`, `,i.jsx(`code`,{children:`Flex`}),` and `,i.jsx(`code`,{children:`Grid`}),` for padding, rows, columns and equal-column grids. These samples arrange boxes with plain CSS and the`,` `,i.jsx(`code`,{children:`--spacing-*`}),` tokens, for the arrangements those props do not cover.`]}),i.jsx(c,{path:`guides/layout/`,children:`Layout`}),i.jsx(s,{children:`Rows`}),i.jsx(l,{children:`Centered, with gap`}),i.jsx(m,{style:{display:`flex`,alignItems:`center`,gap:`var(--spacing-2)`},items:[`A`,`B`,`C`]}),i.jsx(l,{children:`Space between`}),i.jsx(m,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--spacing-2)`},items:[`Logo`,`Nav`,`Profile`]}),i.jsx(l,{children:`Wrap`}),i.jsx(m,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--spacing-2)`},items:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`,`13`,`14`]}),i.jsx(s,{children:`Columns`}),i.jsx(l,{children:`Stacked, with gap`}),i.jsx(m,{style:{display:`flex`,flexDirection:`column`,gap:`var(--spacing-4)`},items:[`First`,`Second`,`Third`]}),i.jsx(l,{children:`Centered column`}),i.jsx(m,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`var(--spacing-4)`},items:[`First`,`Second`]})]})},g={name:`Grid`,render:()=>i.jsxs(d,{children:[i.jsx(a,{children:`Grid`}),i.jsx(l,{children:`Two columns`}),i.jsx(m,{style:{display:`grid`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:`var(--spacing-4)`},items:[`1`,`2`,`3`,`4`]}),i.jsx(l,{children:`As many columns as fit`}),i.jsx(r,{children:`Resize the preview to watch the column count change. There is no media query.`}),i.jsx(m,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(min(100%, 10rem), 1fr))`,gap:`var(--spacing-4)`},items:[`A`,`B`,`C`,`D`,`E`]})]})},_=[`FlexRecipes`,`GridRecipes`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as FlexRecipes,g as GridRecipes,_ as __namedExportsOrder,e as default};