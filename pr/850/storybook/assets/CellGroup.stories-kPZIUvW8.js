import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-3fvCVnEJ.js";import{n,t as r}from"./Badge-BsqAV-9r.js";import{n as i,t as a}from"./Button-Beu9Wo9I.js";import{a as o,n as s,o as c,s as l,t as u}from"./Card-DLcOl8Ja.js";import{n as d,r as f,t as p}from"./CellGroup-DzFrOIxd.js";import{n as m,t as h}from"./Text-DwLUjBRj.js";var g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),l(),m(),f(),g=t(),_={title:`Components/lv1/CellGroup`,component:p,parameters:{docs:{description:{component:"CellGroup — cells of equal weight inside one thin frame, divided by hairlines.\nIt has no role of its own; `as` picks the element."}},layout:`centered`},tags:[`autodocs`],argTypes:{direction:{description:`Stacked (column) or side by side and wrapping (row).`,control:`inline-radio`,options:[`column`,`row`],table:{type:{summary:`"column" | "row"`},defaultValue:{summary:`column`}}},variant:{description:`Outer frame: framed, or dividers only (unframed).`,control:`inline-radio`,options:[`framed`,`unframed`],table:{type:{summary:`"framed" | "unframed"`},defaultValue:{summary:`framed`}}},labelPosition:{description:`Where each item shows its label. The label is always read first.`,control:`inline-radio`,options:[`top`,`bottom`],table:{type:{summary:`"top" | "bottom"`},defaultValue:{summary:`top`}}},as:{description:`The element to render. It also decides the elements of the items.`,control:`select`,options:[`div`,`ul`,`ol`,`dl`],table:{type:{summary:`"div" | "ul" | "ol" | "dl"`},defaultValue:{summary:`div`}}}}},v={args:{direction:`row`,variant:`framed`,labelPosition:`top`,as:`dl`},render:e=>(0,g.jsxs)(p,{...e,style:{width:360,maxWidth:`calc(100vw - 2rem)`},children:[(0,g.jsx)(d,{label:`Followers`,value:`530`}),(0,g.jsx)(d,{label:`Following`,value:`159`})]})},y={name:`Numbers`,render:()=>(0,g.jsxs)(p,{direction:`row`,labelPosition:`bottom`,as:`dl`,style:{width:360},children:[(0,g.jsx)(d,{label:`Visitors`,value:`530`}),(0,g.jsx)(d,{label:`Likes`,value:`159`}),(0,g.jsx)(d,{label:`Reviews`,value:0})]})},b={name:`Label And Value`,render:()=>(0,g.jsxs)(p,{direction:`row`,as:`dl`,style:{width:420},children:[(0,g.jsx)(d,{label:`Side jobs`,value:`Open to offers`}),(0,g.jsx)(d,{label:`Job change`,value:`Open to offers`})]})},x={name:`Free Content`,render:()=>(0,g.jsx)(p,{style:{width:360},children:[[`Hanken Grotesk`,`var(--font-sans)`,`Used for body copy and interface text.`],[`EB Garamond`,`var(--font-serif)`,`Used for headings and long reading.`]].map(([e,t,n])=>(0,g.jsxs)(d,{children:[(0,g.jsx)(h,{as:`p`,variant:`label`,size:`md`,style:{fontFamily:t},children:e}),(0,g.jsx)(h,{as:`p`,size:`sm`,color:`muted`,children:n}),(0,g.jsx)(`pre`,{style:{margin:`0.5rem 0 0`,overflowX:`auto`,fontSize:`0.75rem`},children:(0,g.jsx)(`code`,{children:`font-family: ${t};`})})]},e))})},S={name:`With Badge`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`,width:420},children:[(0,g.jsxs)(p,{direction:`row`,as:`dl`,children:[(0,g.jsx)(d,{label:`Applications`,value:`12`,badge:(0,g.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,g.jsx)(d,{label:`Interviews`,value:`3`,children:(0,g.jsx)(h,{as:`p`,size:`sm`,children:`Two this week`})})]}),(0,g.jsxs)(p,{direction:`row`,labelPosition:`bottom`,as:`dl`,children:[(0,g.jsx)(d,{label:`Applications`,value:`12`,badge:(0,g.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,g.jsx)(d,{label:`Offers`,value:`1`})]}),(0,g.jsx)(p,{children:(0,g.jsxs)(d,{badge:(0,g.jsx)(r,{variant:`info`,size:`sm`,children:`New`}),children:[(0,g.jsx)(h,{as:`p`,variant:`label`,size:`md`,children:`M PLUS 1 Code`}),(0,g.jsx)(h,{as:`p`,size:`sm`,color:`muted`,children:`The Japanese face of the monospace stack.`})]})})]})},C={name:`Narrow`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`},children:[[343,240].map(e=>(0,g.jsxs)(p,{direction:`row`,labelPosition:`bottom`,as:`dl`,style:{width:e},children:[(0,g.jsx)(d,{label:`Visitors`,value:`530`}),(0,g.jsx)(d,{label:`Likes`,value:`159`}),(0,g.jsx)(d,{label:`Reviews`,value:0})]},e)),(0,g.jsxs)(p,{direction:`row`,as:`dl`,style:{width:343},children:[(0,g.jsx)(d,{label:`Apply`,value:`12`,badge:(0,g.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,g.jsx)(d,{label:`Jobs open this week`,value:`48`,badge:(0,g.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,g.jsx)(d,{label:`Hired`,value:`2`,badge:(0,g.jsx)(r,{variant:`neutral`,size:`sm`,children:`Much higher than last week`})})]})]})},w={name:`Inside Card`,render:()=>(0,g.jsxs)(u,{style:{width:360},children:[(0,g.jsx)(o,{children:(0,g.jsx)(c,{children:`Profile activity`})}),(0,g.jsx)(s,{children:(0,g.jsxs)(p,{variant:`unframed`,direction:`row`,labelPosition:`bottom`,as:`dl`,children:[(0,g.jsx)(d,{label:`Visitors`,value:`530`}),(0,g.jsx)(d,{label:`Likes`,value:`159`}),(0,g.jsx)(d,{label:`Reviews`,value:0})]})})]})},T={name:`Focus Ring`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:24,width:360},children:[(0,g.jsx)(p,{variant:`unframed`,direction:`row`,children:[`One`,`Two`,`Three`,`Four`,`Five`].map(e=>(0,g.jsx)(d,{children:(0,g.jsx)(a,{variant:`secondary`,style:{width:`100%`},children:e})},e))}),(0,g.jsx)(p,{variant:`unframed`,children:(0,g.jsx)(d,{children:(0,g.jsx)(a,{variant:`secondary`,style:{width:`100%`},children:`Stacked`})})}),(0,g.jsx)(p,{direction:`row`,children:(0,g.jsx)(d,{children:(0,g.jsx)(a,{variant:`secondary`,style:{width:`100%`},children:`Framed`})})})]})},E=[`Playground`,`Numbers`,`LabelAndValue`,`FreeContent`,`WithBadge`,`Narrow`,`InsideCard`,`FocusRing`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { direction: 'row', variant: 'framed', labelPosition: 'top', as: 'dl' },
  render: (args) => (
    <CellGroup {...args} style={{ width: 360, maxWidth: 'calc(100vw - 2rem)' }}>
      <CellGroupItem label="Followers" value="530" />
      <CellGroupItem label="Following" value="159" />
    </CellGroup>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Numbers',
  render: () => (
    <CellGroup direction="row" labelPosition="bottom" as="dl" style={{ width: 360 }}>
      <CellGroupItem label="Visitors" value="530" />
      <CellGroupItem label="Likes" value="159" />
      <CellGroupItem label="Reviews" value={0} />
    </CellGroup>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Label And Value',
  render: () => (
    <CellGroup direction="row" as="dl" style={{ width: 420 }}>
      <CellGroupItem label="Side jobs" value="Open to offers" />
      <CellGroupItem label="Job change" value="Open to offers" />
    </CellGroup>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`343px (three cells on a phone) and 240px (the row wraps).`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:"`unframed` inside a Card, so the two borders do not double up.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Focus Ring',
  render: () => (
    <div style={{ display: 'grid', gap: 24, width: 360 }}>
      <CellGroup variant="unframed" direction="row">
        {['One', 'Two', 'Three', 'Four', 'Five'].map((name) => (
          <CellGroupItem key={name}>
            <Button variant="secondary" style={{ width: '100%' }}>
              {name}
            </Button>
          </CellGroupItem>
        ))}
      </CellGroup>
      <CellGroup variant="unframed">
        <CellGroupItem>
          <Button variant="secondary" style={{ width: '100%' }}>
            Stacked
          </Button>
        </CellGroupItem>
      </CellGroup>
      <CellGroup direction="row">
        <CellGroupItem>
          <Button variant="secondary" style={{ width: '100%' }}>
            Framed
          </Button>
        </CellGroupItem>
      </CellGroup>
    </div>
  ),
}`,...T.parameters?.docs?.source},description:{story:`Controls that touch the group's edges, for the focus ring interaction test.`,...T.parameters?.docs?.description}}}})))()}D();export{T as FocusRing,x as FreeContent,w as InsideCard,b as LabelAndValue,C as Narrow,y as Numbers,v as Playground,S as WithBadge,E as __namedExportsOrder,_ as default};