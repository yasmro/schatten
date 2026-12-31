import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DUWuVx-N.js";import{a,c,i,r,s,u}from"./docs-ui-DLlJRuO6.js";var e,l,o,d,f,p;function m(){return(m=n((()=>{u(),e=t(),l={title:`Tokens/Z-Index`,parameters:{layout:`fullscreen`}},o=[{token:`--z-base`,value:0,layer:`Default flow`,reserved:!0},{token:`--z-dropdown`,value:10,layer:`Consumer-reserved`,reserved:!0},{token:`--z-sticky`,value:20,layer:`Consumer-reserved (sticky chrome)`,reserved:!0},{token:`--z-fixed`,value:30,layer:`Consumer-reserved (fixed chrome)`,reserved:!0},{token:`--z-modal-backdrop`,value:40,layer:`Dialog overlay`,reserved:!1},{token:`--z-modal`,value:50,layer:`Dialog content`,reserved:!1},{token:`--z-popover`,value:60,layer:`Popover, Select, Combobox, DropdownMenu`,reserved:!1},{token:`--z-tooltip`,value:70,layer:`Tooltip`,reserved:!1},{token:`--z-toast`,value:80,layer:`Toast (front-most)`,reserved:!1}],d=[{label:`modal-backdrop (40)`,z:`var(--z-modal-backdrop)`,bg:`bg-surface`,fg:`text-foreground`,offset:0},{label:`modal (50)`,z:`var(--z-modal)`,bg:`bg-theme-100`,fg:`text-theme-950`,offset:36},{label:`popover (60)`,z:`var(--z-popover)`,bg:`bg-theme-300`,fg:`text-theme-950`,offset:72},{label:`tooltip (70)`,z:`var(--z-tooltip)`,bg:`bg-theme-500`,fg:`text-theme-950`,offset:108},{label:`toast (80)`,z:`var(--z-toast)`,bg:`bg-theme-700`,fg:`text-theme-50`,offset:144}],f={name:`Stacking Order`,render:()=>e.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[e.jsx(a,{children:`Z-Index`}),e.jsxs(r,{children:[`The order overlapping layers paint in, defined in `,e.jsx(`code`,{children:`src/core/tokens/z-index.css`}),`.`]}),e.jsx(c,{path:`foundations/z-index/`,children:`Z-index`}),e.jsx(s,{children:`The scale`}),e.jsxs(i,{children:[`No component uses the four slots marked `,e.jsx(`em`,{children:`reserved`}),`; they are for the page chrome of the consuming app.`]}),e.jsx(`div`,{className:`border border-border rounded-xl overflow-hidden`,children:o.map(n=>e.jsxs(`div`,{className:`flex items-center gap-4 px-5 py-2.5 border-b border-border last:border-b-0`,children:[e.jsx(`span`,{className:`w-10 text-right text-sm font-mono text-foreground tabular-nums`,children:n.value}),e.jsx(`span`,{className:`w-44 text-sm font-mono text-foreground`,children:n.token}),e.jsx(`span`,{className:`text-sm text-foreground-muted`,children:n.layer}),n.reserved&&e.jsx(`span`,{className:`ml-auto text-[10px] uppercase tracking-wide text-foreground-muted`,children:`reserved`})]},n.token))}),e.jsx(s,{children:`Paint order`}),e.jsx(i,{children:`Overlapping cards, each one tier higher than the last. The later token in the scale paints on top, regardless of DOM order.`}),e.jsx(`div`,{className:`relative h-64`,children:d.map(n=>e.jsx(`div`,{className:`absolute h-28 w-56 rounded-xl border border-border-strong ${n.bg} ${n.fg} flex items-start p-3 text-xs font-mono`,style:{zIndex:n.z,left:n.offset,top:n.offset/3},children:n.label},n.label))})]})},p=[`StackingOrder`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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