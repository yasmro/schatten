import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-B0jQT0PD.js";import{n,t as r}from"./Badge-BfLBzq07.js";import{a as i,n as a,o,s,t as c}from"./Card-CshO9Uzx.js";import{n as l,r as u,t as d}from"./CellGroup-BEGWt3KQ.js";import{n as f,t as p}from"./Text-NBsVM7r8.js";var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),s(),f(),u(),m=t(),h={title:`Components/lv1/CellGroup`,component:d,parameters:{layout:`centered`,docs:{description:{component:"CellGroup — cells of equal weight inside one thin frame, divided by hairlines.\nIt has no role of its own; `as` picks the element."}}},tags:[`autodocs`],argTypes:{direction:{description:`Stacked (column) or side by side and wrapping (row).`,control:`inline-radio`,options:[`column`,`row`],table:{type:{summary:`"column" | "row"`},defaultValue:{summary:`column`}}},variant:{description:`Outer frame: framed, or dividers only (unframed).`,control:`inline-radio`,options:[`framed`,`unframed`],table:{type:{summary:`"framed" | "unframed"`},defaultValue:{summary:`framed`}}},labelPosition:{description:`Where each item shows its label. The label is always read first.`,control:`inline-radio`,options:[`top`,`bottom`],table:{type:{summary:`"top" | "bottom"`},defaultValue:{summary:`top`}}},as:{description:`The element to render. It also decides the elements of the items.`,control:`select`,options:[`div`,`ul`,`ol`,`dl`],table:{type:{summary:`"div" | "ul" | "ol" | "dl"`},defaultValue:{summary:`div`}}}}},g={args:{direction:`row`,variant:`framed`,labelPosition:`top`,as:`dl`},render:e=>(0,m.jsxs)(d,{...e,style:{width:360,maxWidth:`calc(100vw - 2rem)`},children:[(0,m.jsx)(l,{label:`Followers`,value:`530`}),(0,m.jsx)(l,{label:`Following`,value:`159`})]})},_={name:`Numbers`,render:()=>(0,m.jsxs)(d,{direction:`row`,labelPosition:`bottom`,as:`dl`,style:{width:360},children:[(0,m.jsx)(l,{label:`Visitors`,value:`530`}),(0,m.jsx)(l,{label:`Likes`,value:`159`}),(0,m.jsx)(l,{label:`Reviews`,value:0})]})},v={name:`Label And Value`,render:()=>(0,m.jsxs)(d,{direction:`row`,as:`dl`,style:{width:420},children:[(0,m.jsx)(l,{label:`Side jobs`,value:`Open to offers`}),(0,m.jsx)(l,{label:`Job change`,value:`Open to offers`})]})},y={name:`Free Content`,render:()=>(0,m.jsx)(d,{style:{width:360},children:[[`Hanken Grotesk`,`var(--font-sans)`,`Used for body copy and interface text.`],[`EB Garamond`,`var(--font-serif)`,`Used for headings and long reading.`]].map(([e,t,n])=>(0,m.jsxs)(l,{children:[(0,m.jsx)(p,{as:`p`,variant:`label`,size:`md`,style:{fontFamily:t},children:e}),(0,m.jsx)(p,{as:`p`,size:`sm`,color:`muted`,children:n}),(0,m.jsx)(`pre`,{style:{margin:`0.5rem 0 0`,overflowX:`auto`,fontSize:`0.75rem`},children:(0,m.jsx)(`code`,{children:`font-family: ${t};`})})]},e))})},b={name:`With Badge`,render:()=>(0,m.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`,width:420},children:[(0,m.jsxs)(d,{direction:`row`,as:`dl`,children:[(0,m.jsx)(l,{label:`Applications`,value:`12`,badge:(0,m.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,m.jsx)(l,{label:`Interviews`,value:`3`,children:(0,m.jsx)(p,{as:`p`,size:`sm`,children:`Two this week`})})]}),(0,m.jsxs)(d,{direction:`row`,labelPosition:`bottom`,as:`dl`,children:[(0,m.jsx)(l,{label:`Applications`,value:`12`,badge:(0,m.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,m.jsx)(l,{label:`Offers`,value:`1`})]}),(0,m.jsx)(d,{children:(0,m.jsxs)(l,{badge:(0,m.jsx)(r,{variant:`info`,size:`sm`,children:`New`}),children:[(0,m.jsx)(p,{as:`p`,variant:`label`,size:`md`,children:`M PLUS 1 Code`}),(0,m.jsx)(p,{as:`p`,size:`sm`,color:`muted`,children:`The Japanese face of the monospace stack.`})]})})]})},x={name:`Narrow`,render:()=>(0,m.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[[343,240].map(e=>(0,m.jsxs)(d,{direction:`row`,labelPosition:`bottom`,as:`dl`,style:{width:e},children:[(0,m.jsx)(l,{label:`Visitors`,value:`530`}),(0,m.jsx)(l,{label:`Likes`,value:`159`}),(0,m.jsx)(l,{label:`Reviews`,value:0})]},e)),(0,m.jsxs)(d,{direction:`row`,as:`dl`,style:{width:343},children:[(0,m.jsx)(l,{label:`Apply`,value:`12`,badge:(0,m.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,m.jsx)(l,{label:`Jobs open this week`,value:`48`,badge:(0,m.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,m.jsx)(l,{label:`Hired`,value:`2`,badge:(0,m.jsx)(r,{variant:`neutral`,size:`sm`,children:`Much higher than last week`})})]})]})},S={name:`Inside Card`,render:()=>(0,m.jsxs)(c,{style:{width:360},children:[(0,m.jsx)(i,{children:(0,m.jsx)(o,{children:`Profile activity`})}),(0,m.jsx)(a,{children:(0,m.jsxs)(d,{variant:`unframed`,direction:`row`,labelPosition:`bottom`,as:`dl`,children:[(0,m.jsx)(l,{label:`Visitors`,value:`530`}),(0,m.jsx)(l,{label:`Likes`,value:`159`}),(0,m.jsx)(l,{label:`Reviews`,value:0})]})})]})},C=[`Playground`,`Numbers`,`LabelAndValue`,`FreeContent`,`WithBadge`,`Narrow`,`InsideCard`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { direction: 'row', variant: 'framed', labelPosition: 'top', as: 'dl' },
  render: (args) => (
    <CellGroup {...args} style={{ width: 360, maxWidth: 'calc(100vw - 2rem)' }}>
      <CellGroupItem label="Followers" value="530" />
      <CellGroupItem label="Following" value="159" />
    </CellGroup>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Numbers',
  render: () => (
    <CellGroup direction="row" labelPosition="bottom" as="dl" style={{ width: 360 }}>
      <CellGroupItem label="Visitors" value="530" />
      <CellGroupItem label="Likes" value="159" />
      <CellGroupItem label="Reviews" value={0} />
    </CellGroup>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Label And Value',
  render: () => (
    <CellGroup direction="row" as="dl" style={{ width: 420 }}>
      <CellGroupItem label="Side jobs" value="Open to offers" />
      <CellGroupItem label="Job change" value="Open to offers" />
    </CellGroup>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Free Content',
  render: () => (
    <CellGroup style={{ width: 360 }}>
      {[
        ['Hanken Grotesk', 'var(--font-sans)', 'Used for body copy and interface text.'],
        ['EB Garamond', 'var(--font-serif)', 'Used for headings and long reading.'],
      ].map(([name, value, use]) => (
        <CellGroupItem key={name}>
          <Text as="p" variant="label" size="md" style={{ fontFamily: value }}>
            {name}
          </Text>
          <Text as="p" size="sm" color="muted">
            {use}
          </Text>
          <pre style={{ margin: '0.5rem 0 0', overflowX: 'auto', fontSize: '0.75rem' }}>
            <code>{\`font-family: \${value};\`}</code>
          </pre>
        </CellGroupItem>
      ))}
    </CellGroup>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'With Badge',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', width: 420 }}>
      <CellGroup direction="row" as="dl">
        <CellGroupItem
          label="Applications"
          value="12"
          badge={
            <Badge variant="success" size="sm">
              Up
            </Badge>
          }
        />
        <CellGroupItem label="Interviews" value="3">
          <Text as="p" size="sm">
            Two this week
          </Text>
        </CellGroupItem>
      </CellGroup>
      <CellGroup direction="row" labelPosition="bottom" as="dl">
        <CellGroupItem
          label="Applications"
          value="12"
          badge={
            <Badge variant="success" size="sm">
              Up
            </Badge>
          }
        />
        <CellGroupItem label="Offers" value="1" />
      </CellGroup>
      <CellGroup>
        <CellGroupItem
          badge={
            <Badge variant="info" size="sm">
              New
            </Badge>
          }
        >
          <Text as="p" variant="label" size="md">
            M PLUS 1 Code
          </Text>
          <Text as="p" size="sm" color="muted">
            The Japanese face of the monospace stack.
          </Text>
        </CellGroupItem>
      </CellGroup>
    </div>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Narrow',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {[343, 240].map((width) => (
        <CellGroup key={width} direction="row" labelPosition="bottom" as="dl" style={{ width }}>
          <CellGroupItem label="Visitors" value="530" />
          <CellGroupItem label="Likes" value="159" />
          <CellGroupItem label="Reviews" value={0} />
        </CellGroup>
      ))}
      <CellGroup direction="row" as="dl" style={{ width: 343 }}>
        <CellGroupItem
          label="Apply"
          value="12"
          badge={
            <Badge variant="success" size="sm">
              Up
            </Badge>
          }
        />
        <CellGroupItem
          label="Jobs open this week"
          value="48"
          badge={
            <Badge variant="success" size="sm">
              Up
            </Badge>
          }
        />
        <CellGroupItem
          label="Hired"
          value="2"
          badge={
            <Badge variant="neutral" size="sm">
              Much higher than last week
            </Badge>
          }
        />
      </CellGroup>
    </div>
  ),
}`,...x.parameters?.docs?.source},description:{story:`343px (three cells on a phone) and 240px (the row wraps).`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Inside Card',
  render: () => (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>Profile activity</CardTitle>
      </CardHeader>
      <CardContent>
        <CellGroup variant="unframed" direction="row" labelPosition="bottom" as="dl">
          <CellGroupItem label="Visitors" value="530" />
          <CellGroupItem label="Likes" value="159" />
          <CellGroupItem label="Reviews" value={0} />
        </CellGroup>
      </CardContent>
    </Card>
  ),
}`,...S.parameters?.docs?.source},description:{story:"`unframed` inside a Card, so the two borders do not double up.",...S.parameters?.docs?.description}}}})))()}w();export{y as FreeContent,S as InsideCard,v as LabelAndValue,x as Narrow,_ as Numbers,g as Playground,b as WithBadge,C as __namedExportsOrder,h as default};