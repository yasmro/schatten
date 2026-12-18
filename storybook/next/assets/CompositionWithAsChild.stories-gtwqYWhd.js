import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Ckqwp99Y.js";import{n,t as r}from"./arrow-right-DC3pjDvW.js";import{i,n as a,r as o,t as s}from"./Button-DLmQoi2l.js";import{i as c,n as l,r as u,t as d}from"./Text-BG7u919F.js";import{a as f,i as p,l as m,o as h,r as g,s as _}from"./docs-ui-D8BJKpoC.js";var v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),a(),l(),i(),u(),m(),v=t(),y={title:`Patterns/Composition with asChild`,parameters:{layout:`fullscreen`}},b=({title:e,children:t})=>(0,v.jsxs)(`div`,{className:`border border-border rounded-lg p-4`,children:[(0,v.jsx)(`h3`,{className:`text-xs font-semibold text-foreground-muted uppercase tracking-wide mb-3`,children:e}),(0,v.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:t})]}),x={name:`Overview`,render:()=>(0,v.jsxs)(`div`,{className:`mx-auto max-w-3xl px-8 py-12`,children:[(0,v.jsx)(f,{children:`Composition with asChild`}),(0,v.jsxs)(g,{children:[`Three ways to render a component's styling on a different element:`,` `,(0,v.jsx)(`code`,{className:`text-xs`,children:`asChild`}),` on Button, the`,` `,(0,v.jsx)(`code`,{className:`text-xs`,children:`*Variants()`}),` functions exported from`,` `,(0,v.jsx)(`code`,{className:`text-xs`,children:`@yasmro/schatten/variants`}),`, and`,` `,(0,v.jsx)(`code`,{className:`text-xs`,children:`as`}),` on Text. The other stories in this section render each one.`]}),(0,v.jsx)(_,{path:`guides/composition/`,children:`Rendering as another element`}),(0,v.jsx)(h,{children:`Contributor contract`}),(0,v.jsxs)(p,{children:[`Which component may expose which of the three is decided in`,` `,(0,v.jsx)(`code`,{className:`text-xs`,children:`.claude/rules/component-api-conventions.md §"asChild vs *Variants()"`}),` `,`and `,(0,v.jsx)(`code`,{className:`text-xs`,children:`.claude/rules/component-architecture.md`}),`.`]})]})},S={name:`asChild — Button as a link`,render:()=>(0,v.jsxs)(`div`,{className:`p-8`,children:[(0,v.jsx)(h,{children:`asChild — Button as a link`}),(0,v.jsxs)(p,{children:[`<Button asChild><a href="…">…</a></Button>`,` — the anchor receives Button styling and forwarded props / ref. The icon is authored inside the anchor;`,` `,(0,v.jsx)(`code`,{className:`text-xs`,children:`asChild`}),` does not project Button's`,` `,(0,v.jsx)(`code`,{className:`text-xs`,children:`icon`}),` prop.`]}),(0,v.jsxs)(b,{title:`Rendered`,children:[(0,v.jsx)(s,{asChild:!0,children:(0,v.jsx)(`a`,{href:`#button-as-link`,children:`Primary link`})}),(0,v.jsx)(s,{asChild:!0,variant:`secondary`,children:(0,v.jsx)(`a`,{href:`#button-as-link`,children:`Secondary link`})}),(0,v.jsx)(s,{asChild:!0,children:(0,v.jsxs)(`a`,{href:`#button-as-link`,children:[`With icon `,(0,v.jsx)(r,{"aria-hidden":`true`})]})})]})]})},C={name:`buttonVariants() — class only`,render:()=>(0,v.jsxs)(`div`,{className:`p-8`,children:[(0,v.jsx)(h,{children:`buttonVariants() — class only`}),(0,v.jsxs)(p,{children:[`<a className={buttonVariants({ variant })}>…</a>`,` — identical DOM, no prop forwarding, fully typed. Works outside React too (server-rendered HTML, email).`]}),(0,v.jsxs)(b,{title:`Rendered`,children:[(0,v.jsx)(`a`,{href:`#link-variants`,className:o({variant:`primary`}),children:`Primary`}),(0,v.jsx)(`a`,{href:`#link-variants`,className:o({variant:`secondary`}),children:`Secondary`}),(0,v.jsx)(`a`,{href:`#link-variants`,className:o({variant:`destructive`,size:`sm`}),children:`Destructive sm`})]})]})},w={name:`Text — as vs textVariants()`,render:()=>(0,v.jsxs)(`div`,{className:`p-8`,children:[(0,v.jsx)(h,{children:`Text — as vs textVariants()`}),(0,v.jsx)(p,{children:"`as` for a semantic tag swap; `textVariants()` for an arbitrary element."}),(0,v.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,v.jsxs)(b,{title:`as — semantic tag swap`,children:[(0,v.jsx)(d,{as:`h2`,variant:`heading`,size:`lg`,children:`Heading rendered as <h2>`}),(0,v.jsx)(d,{as:`span`,color:`muted`,children:`Body rendered as <span>`})]}),(0,v.jsx)(b,{title:`textVariants() — styling on an arbitrary element`,children:(0,v.jsx)(`a`,{href:`#text-variants`,className:c({variant:`body`,color:`info`}),children:`An anchor styled with textVariants()`})})]})]})},T=[`Overview`,`ButtonAsLink`,`LinkWithButtonVariants`,`TextPolymorphism`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Overview',
  render: () => (
    <div className="mx-auto max-w-3xl px-8 py-12">
      <PageTitle>Composition with asChild</PageTitle>
      <Lead>
        Three ways to render a component&apos;s styling on a different element:{' '}
        <code className="text-xs">asChild</code> on Button, the{' '}
        <code className="text-xs">*Variants()</code> functions exported from{' '}
        <code className="text-xs">@yasmro/schatten/variants</code>, and{' '}
        <code className="text-xs">as</code> on Text. The other stories in this section render each
        one.
      </Lead>
      <SiteLink path="guides/composition/">Rendering as another element</SiteLink>

      <SectionTitle>Contributor contract</SectionTitle>
      <Note>
        Which component may expose which of the three is decided in{' '}
        <code className="text-xs">
          .claude/rules/component-api-conventions.md §"asChild vs *Variants()"
        </code>{' '}
        and <code className="text-xs">.claude/rules/component-architecture.md</code>.
      </Note>
    </div>
  ),
}`,...x.parameters?.docs?.source},description:{story:`Entry page: the site link and the contributor contract.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'asChild — Button as a link',
  render: () => (
    <div className="p-8">
      <SectionTitle>asChild — Button as a link</SectionTitle>
      <Note>
        {'<Button asChild><a href="…">…</a></Button>'} — the anchor receives Button styling and
        forwarded props / ref. The icon is authored inside the anchor;{' '}
        <code className="text-xs">asChild</code> does not project Button's{' '}
        <code className="text-xs">icon</code> prop.
      </Note>
      <Block title="Rendered">
        <Button asChild>
          <a href="#button-as-link">Primary link</a>
        </Button>
        <Button asChild variant="secondary">
          <a href="#button-as-link">Secondary link</a>
        </Button>
        <Button asChild>
          <a href="#button-as-link">
            With icon <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </Block>
    </div>
  ),
}`,...S.parameters?.docs?.source},description:{story:"`asChild` — make a non-`<button>` element behave as a Button. Radix\n`Slot` merges Button's `className` and forwards its props / ref onto the\nsingle child. The child authors its own inner content (including any\nicon), because Button renders only `children` in `asChild` mode.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'buttonVariants() — class only',
  render: () => (
    <div className="p-8">
      <SectionTitle>buttonVariants() — class only</SectionTitle>
      <Note>
        {'<a className={buttonVariants({ variant })}>…</a>'} — identical DOM, no prop forwarding,
        fully typed. Works outside React too (server-rendered HTML, email).
      </Note>
      <Block title="Rendered">
        <a href="#link-variants" className={buttonVariants({ variant: 'primary' })}>
          Primary
        </a>
        <a href="#link-variants" className={buttonVariants({ variant: 'secondary' })}>
          Secondary
        </a>
        <a href="#link-variants" className={buttonVariants({ variant: 'destructive', size: 'sm' })}>
          Destructive sm
        </a>
      </Block>
    </div>
  ),
}`,...C.parameters?.docs?.source},description:{story:`\`buttonVariants()\` — only the class string. The consumer's element keeps
its full native typing, and it works in any context (SSR HTML, email,
framework Link) because nothing React-specific is involved.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Text — as vs textVariants()',
  render: () => (
    <div className="p-8">
      <SectionTitle>Text — as vs textVariants()</SectionTitle>
      <Note>\`as\` for a semantic tag swap; \`textVariants()\` for an arbitrary element.</Note>
      <div className="flex flex-col gap-4">
        <Block title="as — semantic tag swap">
          <Text as="h2" variant="heading" size="lg">
            Heading rendered as &lt;h2&gt;
          </Text>
          <Text as="span" color="muted">
            Body rendered as &lt;span&gt;
          </Text>
        </Block>
        <Block title="textVariants() — styling on an arbitrary element">
          <a href="#text-variants" className={textVariants({ variant: 'body', color: 'info' })}>
            An anchor styled with textVariants()
          </a>
        </Block>
      </div>
    </div>
  ),
}`,...w.parameters?.docs?.source},description:{story:"`Text` polymorphism — `as` swaps the semantic tag; `textVariants()` puts\nText styling on an arbitrary element. `Text` does **not** expose\n`asChild` (removed in v0.11.0).",...w.parameters?.docs?.description}}}})))()}E();export{S as ButtonAsLink,C as LinkWithButtonVariants,x as Overview,w as TextPolymorphism,T as __namedExportsOrder,y as default};