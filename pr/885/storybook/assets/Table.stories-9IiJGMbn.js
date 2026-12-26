import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BMIjwbQn.js";import{a as n,c as r,i,n as a,o,r as s,s as c,t as l}from"./Table-BAL31svV.js";function u(e){return d.jsx(`div`,{className:`w-[520px]`,children:d.jsxs(l,{...e,children:[d.jsx(s,{children:`Team members`}),d.jsx(o,{children:d.jsxs(c,{children:[d.jsx(n,{children:`Name`}),d.jsx(n,{children:`Email`}),d.jsx(n,{align:`end`,children:`Role`})]})}),d.jsx(a,{children:p.map(e=>d.jsxs(c,{children:[d.jsx(i,{children:e.name}),d.jsx(i,{children:e.email}),d.jsx(i,{align:`end`,children:e.role})]},e.email))})]})})}var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{r(),d=t(),f={title:`Components/lv1/Table`,component:l,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{size:{description:`Cell density (padding + font-size).`,control:`inline-radio`,options:[`sm`,`md`,`lg`],table:{type:{summary:`"sm" | "md" | "lg"`},defaultValue:{summary:`md`}}},striped:{description:`Zebra-stripe the body rows. Orthogonal to bordered.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},bordered:{description:`Draw a border around every cell. Orthogonal to striped.`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},hoverable:{description:`Tint body rows on hover (presentational only).`,control:`boolean`,table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}}},p=[{name:`Taro Tanaka`,email:`tanaka@example.com`,role:`Admin`},{name:`Hanako Sato`,email:`sato@example.com`,role:`Editor`},{name:`Ken Suzuki`,email:`suzuki@example.com`,role:`Viewer`}],m={args:{size:`md`,striped:!1,bordered:!1,hoverable:!1},render:e=>d.jsx(`div`,{className:`w-[520px]`,children:d.jsxs(l,{...e,children:[d.jsx(s,{children:`Team members`}),d.jsx(o,{children:d.jsxs(c,{children:[d.jsx(n,{children:`Name`}),d.jsx(n,{children:`Email`}),d.jsx(n,{align:`end`,children:`Role`})]})}),d.jsx(a,{children:p.map(e=>d.jsxs(c,{children:[d.jsx(i,{children:e.name}),d.jsx(i,{children:e.email}),d.jsx(i,{align:`end`,children:e.role})]},e.email))})]})})},h={name:`Treatments`,render:()=>d.jsxs(`div`,{className:`flex flex-col gap-8`,children:[d.jsxs(`div`,{children:[d.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Default`}),d.jsx(u,{})]}),d.jsxs(`div`,{children:[d.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Striped`}),d.jsx(u,{striped:!0})]}),d.jsxs(`div`,{children:[d.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Bordered`}),d.jsx(u,{bordered:!0})]}),d.jsxs(`div`,{children:[d.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Striped + Bordered`}),d.jsx(u,{striped:!0,bordered:!0})]})]})},g={name:`Sizes`,render:()=>d.jsxs(`div`,{className:`flex flex-col gap-8`,children:[d.jsxs(`div`,{children:[d.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`sm`}),d.jsx(u,{size:`sm`})]}),d.jsxs(`div`,{children:[d.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`md`}),d.jsx(u,{size:`md`})]}),d.jsxs(`div`,{children:[d.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`lg`}),d.jsx(u,{size:`lg`})]})]})},_={name:`Hoverable`,render:()=>d.jsx(u,{hoverable:!0})},v={name:`Selected Row`,render:()=>d.jsx(`div`,{className:`w-[520px]`,children:d.jsxs(l,{children:[d.jsx(s,{children:`Team members`}),d.jsx(o,{children:d.jsxs(c,{children:[d.jsx(n,{children:`Name`}),d.jsx(n,{children:`Email`}),d.jsx(n,{align:`end`,children:`Role`})]})}),d.jsxs(a,{children:[d.jsxs(c,{children:[d.jsx(i,{children:p[0].name}),d.jsx(i,{children:p[0].email}),d.jsx(i,{align:`end`,children:p[0].role})]}),d.jsxs(c,{selected:!0,children:[d.jsx(i,{children:p[1].name}),d.jsx(i,{children:p[1].email}),d.jsx(i,{align:`end`,children:p[1].role})]}),d.jsxs(c,{children:[d.jsx(i,{children:p[2].name}),d.jsx(i,{children:p[2].email}),d.jsx(i,{align:`end`,children:p[2].role})]})]})]})})},y=[`Playground`,`Treatments`,`Sizes`,`Hoverable`,`SelectedRow`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { size: 'md', striped: false, bordered: false, hoverable: false },
  render: (args) => (
    <div className="w-[520px]">
      <Table {...args}>
        <TableCaption>Team members</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead align="end">Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PEOPLE.map((p) => (
            <TableRow key={p.email}>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.email}</TableCell>
              <TableCell align="end">{p.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:"Interactive single instance — toggle `size` / `striped` / `bordered` /\n`hoverable` in the Controls panel.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Treatments',
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-2 text-xs text-foreground-muted">Default</p>
        <DemoTable />
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">Striped</p>
        <DemoTable striped />
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">Bordered</p>
        <DemoTable bordered />
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">Striped + Bordered</p>
        <DemoTable striped bordered />
      </div>
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:"The orthogonal treatments. `striped` and `bordered` are independent booleans,\nso they compose — the fourth table is both at once.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-2 text-xs text-foreground-muted">sm</p>
        <DemoTable size="sm" />
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">md</p>
        <DemoTable size="md" />
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">lg</p>
        <DemoTable size="lg" />
      </div>
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:"Cell density — `sm` / `md` / `lg`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Hoverable',
  render: () => <DemoTable hoverable />,
}`,..._.parameters?.docs?.source},description:{story:`Hover a body row to see the tint. (Resting state matches the default table;
the effect is only visible on pointer hover.)`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Selected Row',
  render: () => (
    <div className="w-[520px]">
      <Table>
        <TableCaption>Team members</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead align="end">Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>{PEOPLE[0].name}</TableCell>
            <TableCell>{PEOPLE[0].email}</TableCell>
            <TableCell align="end">{PEOPLE[0].role}</TableCell>
          </TableRow>
          <TableRow selected>
            <TableCell>{PEOPLE[1].name}</TableCell>
            <TableCell>{PEOPLE[1].email}</TableCell>
            <TableCell align="end">{PEOPLE[1].role}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>{PEOPLE[2].name}</TableCell>
            <TableCell>{PEOPLE[2].email}</TableCell>
            <TableCell align="end">{PEOPLE[2].role}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:'`selected` highlights a row via `data-state="selected"` — a theme-tinted\nsurface (a different token from the neutral hover / stripe tint) plus a left\naccent bar, so it stays distinct even on a striped or hoverable table. The\nhighlight fades in (respecting `prefers-reduced-motion`) and picks up a\nSpecial\'s brand hue.',...v.parameters?.docs?.description}}}})))()}b();export{_ as Hoverable,m as Playground,v as SelectedRow,g as Sizes,h as Treatments,y as __namedExportsOrder,f as default};