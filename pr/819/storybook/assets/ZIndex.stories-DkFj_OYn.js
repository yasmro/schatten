import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-BUHXPOnR.js";import{a as n,i as r,l as i,o as a,r as o,s}from"./docs-ui-0yNyZu73.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{i(),c=t(),l={title:`Tokens/Z-Index`,parameters:{layout:`fullscreen`}},u=[{token:`--z-base`,value:0,layer:`Default flow`,reserved:!0},{token:`--z-dropdown`,value:10,layer:`Consumer-reserved`,reserved:!0},{token:`--z-sticky`,value:20,layer:`Consumer-reserved (sticky chrome)`,reserved:!0},{token:`--z-fixed`,value:30,layer:`Consumer-reserved (fixed chrome)`,reserved:!0},{token:`--z-modal-backdrop`,value:40,layer:`Dialog overlay`,reserved:!1},{token:`--z-modal`,value:50,layer:`Dialog content`,reserved:!1},{token:`--z-popover`,value:60,layer:`Popover, Select, Combobox, DropdownMenu`,reserved:!1},{token:`--z-tooltip`,value:70,layer:`Tooltip`,reserved:!1},{token:`--z-toast`,value:80,layer:`Toast (front-most)`,reserved:!1}],d=[{label:`modal-backdrop (40)`,z:`var(--z-modal-backdrop)`,bg:`bg-surface`,fg:`text-foreground`,offset:0},{label:`modal (50)`,z:`var(--z-modal)`,bg:`bg-theme-100`,fg:`text-theme-950`,offset:36},{label:`popover (60)`,z:`var(--z-popover)`,bg:`bg-theme-300`,fg:`text-theme-950`,offset:72},{label:`tooltip (70)`,z:`var(--z-tooltip)`,bg:`bg-theme-500`,fg:`text-theme-950`,offset:108},{label:`toast (80)`,z:`var(--z-toast)`,bg:`bg-theme-700`,fg:`text-theme-50`,offset:144}],f={name:`Stacking Order`,render:()=>(0,c.jsxs)(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[(0,c.jsx)(n,{children:`Z-Index`}),(0,c.jsxs)(o,{children:[`The order overlapping layers paint in, defined in `,(0,c.jsx)(`code`,{children:`src/core/tokens/z-index.css`}),`.`]}),(0,c.jsx)(s,{path:`foundations/z-index/`,children:`Z-index`}),(0,c.jsx)(a,{children:`The scale`}),(0,c.jsxs)(r,{children:[`No component uses the four slots marked `,(0,c.jsx)(`em`,{children:`reserved`}),`; they are for the page chrome of the consuming app.`]}),(0,c.jsx)(`div`,{className:`border border-border rounded-xl overflow-hidden`,children:u.map(e=>(0,c.jsxs)(`div`,{className:`flex items-center gap-4 px-5 py-2.5 border-b border-border last:border-b-0`,children:[(0,c.jsx)(`span`,{className:`w-10 text-right text-sm font-mono text-foreground tabular-nums`,children:e.value}),(0,c.jsx)(`span`,{className:`w-44 text-sm font-mono text-foreground`,children:e.token}),(0,c.jsx)(`span`,{className:`text-sm text-foreground-muted`,children:e.layer}),e.reserved&&(0,c.jsx)(`span`,{className:`ml-auto text-[10px] uppercase tracking-wide text-foreground-muted`,children:`reserved`})]},e.token))}),(0,c.jsx)(a,{children:`Paint order`}),(0,c.jsx)(r,{children:`Overlapping cards, each one tier higher than the last. The later token in the scale paints on top, regardless of DOM order.`}),(0,c.jsx)(`div`,{className:`relative h-64`,children:d.map(e=>(0,c.jsx)(`div`,{className:`absolute h-28 w-56 rounded-xl border border-border-strong ${e.bg} ${e.fg} flex items-start p-3 text-xs font-mono`,style:{zIndex:e.z,left:e.offset,top:e.offset/3},children:e.label},e.label))})]})},p=[`StackingOrder`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Stacking Order',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Z-Index</PageTitle>
      <Lead>
        The order overlapping layers paint in, defined in <code>src/core/tokens/z-index.css</code>.
      </Lead>
      <SiteLink path="foundations/z-index/">Z-index</SiteLink>

      <SectionTitle>The scale</SectionTitle>
      <Note>
        No component uses the four slots marked <em>reserved</em>; they are for the page chrome of
        the consuming app.
      </Note>
      <div className="border border-border rounded-xl overflow-hidden">
        {Z_LAYERS.map((l) => (
          <div
            key={l.token}
            className="flex items-center gap-4 px-5 py-2.5 border-b border-border last:border-b-0"
          >
            <span className="w-10 text-right text-sm font-mono text-foreground tabular-nums">
              {l.value}
            </span>
            <span className="w-44 text-sm font-mono text-foreground">{l.token}</span>
            <span className="text-sm text-foreground-muted">{l.layer}</span>
            {l.reserved && (
              <span className="ml-auto text-[10px] uppercase tracking-wide text-foreground-muted">
                reserved
              </span>
            )}
          </div>
        ))}
      </div>

      <SectionTitle>Paint order</SectionTitle>
      <Note>
        Overlapping cards, each one tier higher than the last. The later token in the scale paints
        on top, regardless of DOM order.
      </Note>
      <div className="relative h-64">
        {STACK_DEMO.map((c) => (
          <div
            key={c.label}
            className={\`absolute h-28 w-56 rounded-xl border border-border-strong \${c.bg} \${c.fg} flex items-start p-3 text-xs font-mono\`}
            style={{ zIndex: c.z, left: c.offset, top: c.offset / 3 }}
          >
            {c.label}
          </div>
        ))}
      </div>
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:`Z-index is the *stacking* token scale — the order overlapping portal /
overlay layers paint in. It is distinct from elevation/depth
(\`--shadow-*\`); a layer's shadow says how raised it looks, its z-index
says what it paints in front of. Source of truth:
\`src/core/tokens/z-index.css\`.`,...f.parameters?.docs?.description}}}})))()}m();export{f as StackingOrder,p as __namedExportsOrder,l as default};