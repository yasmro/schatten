import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as l}from"./iframe-DVXa6WGM.js";import{a,c,i,n as e,o,r,s,t}from"./Table-C8beJ3pt.js";var u,d,f,p;function m(){return(m=n((()=>{c(),u=l(),d={title:`Components/lv1/Table`,component:t,parameters:{docs:{description:{component:"Parity story — the React `<Table>` compound and a hand-written vanilla\n`<table>` tree carrying the matching `.st-table*` class chain must render\npixel-identical. Backs the VRT in `Table.parity.vrt.spec.ts`.\n\nThe React `<Table>` import pulls in `Table.css` as a side effect, so the\n`.st-table*` rules are loaded for the vanilla half too. Both halves use\n`striped bordered` so the treatment descendant selectors are exercised."}},layout:`centered`}},f={name:`React vs Vanilla HTML`,render:()=>u.jsxs(`div`,{className:`grid grid-cols-2 gap-12`,children:[u.jsxs(`div`,{children:[u.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`React`}),u.jsx(`div`,{className:`w-[320px]`,children:u.jsxs(t,{striped:!0,bordered:!0,children:[u.jsx(r,{children:`Team members`}),u.jsx(o,{children:u.jsxs(s,{children:[u.jsx(a,{children:`Name`}),u.jsx(a,{align:`end`,children:`Role`})]})}),u.jsxs(e,{children:[u.jsxs(s,{children:[u.jsx(i,{children:`Taro Tanaka`}),u.jsx(i,{align:`end`,children:`Admin`})]}),u.jsxs(s,{children:[u.jsx(i,{children:`Hanako Sato`}),u.jsx(i,{align:`end`,children:`Editor`})]})]})]})})]}),u.jsxs(`div`,{children:[u.jsx(`p`,{className:`mb-2 text-xs text-foreground-muted`,children:`Vanilla HTML`}),u.jsx(`div`,{className:`w-[320px]`,children:u.jsx(`div`,{className:`st-table-scroll`,children:u.jsxs(`table`,{className:`st-table st-table--md st-table--striped st-table--bordered`,children:[u.jsx(`caption`,{className:`st-table__caption`,children:`Team members`}),u.jsx(`thead`,{className:`st-table__header`,children:u.jsxs(`tr`,{className:`st-table__row`,children:[u.jsx(`th`,{className:`st-table__head st-table__head--start`,children:`Name`}),u.jsx(`th`,{className:`st-table__head st-table__head--end`,children:`Role`})]})}),u.jsxs(`tbody`,{className:`st-table__body`,children:[u.jsxs(`tr`,{className:`st-table__row`,children:[u.jsx(`td`,{className:`st-table__cell st-table__cell--start`,children:`Taro Tanaka`}),u.jsx(`td`,{className:`st-table__cell st-table__cell--end`,children:`Admin`})]}),u.jsxs(`tr`,{className:`st-table__row`,children:[u.jsx(`td`,{className:`st-table__cell st-table__cell--start`,children:`Hanako Sato`}),u.jsx(`td`,{className:`st-table__cell st-table__cell--end`,children:`Editor`})]})]})]})})})]})]})},p=[`Parity`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div>
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <div className="w-[320px]">
          <Table striped bordered>
            <TableCaption>Team members</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead align="end">Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Taro Tanaka</TableCell>
                <TableCell align="end">Admin</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Hanako Sato</TableCell>
                <TableCell align="end">Editor</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <div className="w-[320px]">
          <div className="st-table-scroll">
            <table className="st-table st-table--md st-table--striped st-table--bordered">
              <caption className="st-table__caption">Team members</caption>
              <thead className="st-table__header">
                <tr className="st-table__row">
                  <th className="st-table__head st-table__head--start">Name</th>
                  <th className="st-table__head st-table__head--end">Role</th>
                </tr>
              </thead>
              <tbody className="st-table__body">
                <tr className="st-table__row">
                  <td className="st-table__cell st-table__cell--start">Taro Tanaka</td>
                  <td className="st-table__cell st-table__cell--end">Admin</td>
                </tr>
                <tr className="st-table__row">
                  <td className="st-table__cell st-table__cell--start">Hanako Sato</td>
                  <td className="st-table__cell st-table__cell--end">Editor</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  ),
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Parity,p as __namedExportsOrder,d as default};