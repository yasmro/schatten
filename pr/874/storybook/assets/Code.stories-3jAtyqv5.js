import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Bz0SaXgz.js";import{n,s as r,t as i}from"./Card-r-fdVjp1.js";import{n as a,t as o}from"./Text-CLNDC9jm.js";import{n as s,t as c}from"./Code-C2H5olkf.js";import{a as l,c as u,i as d,n as f,o as p,s as m,t as h}from"./Table-B6vq7nXW.js";var g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{r(),u(),a(),s(),g=t(),_={title:`Components/lv1/Code`,component:c,parameters:{docs:{description:{component:`An inline word in a monospace face, with a faint background and border.
It takes its colour from the text around it. It is not a code block.`}},layout:`centered`},tags:[`autodocs`],argTypes:{children:{description:`The word or short expression shown in a monospace face.`,control:`text`,table:{type:{summary:`ReactNode`}}}}},v={name:`Playground`,args:{children:`ThemeProvider`}},y={name:`In Text`,render:()=>(0,g.jsxs)(o,{className:`max-w-xl`,children:[(0,g.jsx)(c,{children:`Provider`}),` で、アプリケーションの最上位を囲む。テーマは `,(0,g.jsx)(c,{children:`data-theme`}),` `,`属性で切り替え、`,(0,g.jsx)(c,{children:`--color-theme-500`}),` などの変数は `,(0,g.jsx)(c,{children:`themes.css`}),` `,`が上書きする。`,(0,g.jsx)(c,{children:`light`}),` と `,(0,g.jsx)(c,{children:`dark`}),` は `,(0,g.jsx)(c,{children:`.dark`}),` クラスで指定し、`,(0,g.jsx)(c,{children:`useTheme()`}),` の戻り値は `,(0,g.jsx)(c,{children:`{ mode, special }`}),` になる。`,(0,g.jsx)(c,{children:`!==`}),` や `,(0,g.jsx)(c,{children:`=>`}),` は、1文字ずつ表示する。`]})},b={name:`Text Colors`,render:()=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,g.jsxs)(o,{children:[`default: `,(0,g.jsx)(c,{children:`aria-invalid`})]}),(0,g.jsxs)(o,{color:`muted`,children:[`muted: `,(0,g.jsx)(c,{children:`aria-invalid`})]}),(0,g.jsxs)(o,{color:`error`,children:[`error: `,(0,g.jsx)(c,{children:`name`}),` は必須です。`]}),(0,g.jsxs)(o,{color:`success`,children:[`success: `,(0,g.jsx)(c,{children:`config.yml`}),` を保存しました。`]}),(0,g.jsx)(o,{children:(0,g.jsxs)(`a`,{href:`#code`,className:`underline`,children:[`リンクの中の `,(0,g.jsx)(c,{children:`ThemeProvider`}),` の説明を読む`]})})]})},x={name:`Headings`,render:()=>(0,g.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[[`sm`,`md`,`lg`,`xl`,`2xl`].map(e=>(0,g.jsxs)(o,{variant:`heading`,size:e,as:`h3`,children:[(0,g.jsx)(c,{children:`Code`}),` の見出し `,e]},e)),(0,g.jsxs)(o,{family:`serif`,children:[`serif の本文に `,(0,g.jsx)(c,{children:`Provider`}),` を混ぜる。`]})]})},S={name:`Surfaces`,render:()=>(0,g.jsxs)(`div`,{className:`flex w-96 flex-col gap-3`,children:[(0,g.jsx)(i,{children:(0,g.jsx)(n,{children:(0,g.jsxs)(o,{children:[`Card の上の `,(0,g.jsx)(c,{children:`variant="plain"`})]})})}),(0,g.jsx)(`div`,{className:`bg-solid p-4 text-solid-foreground`,children:(0,g.jsxs)(o,{color:`inherit`,children:[`solid の面の上の `,(0,g.jsx)(c,{children:`solid`})]})}),(0,g.jsxs)(`ul`,{className:`list-disc pl-5`,children:[(0,g.jsx)(`li`,{children:(0,g.jsxs)(o,{as:`span`,children:[(0,g.jsx)(c,{children:`ref`}),` と `,(0,g.jsx)(c,{children:`className`}),` を渡せる`]})}),(0,g.jsx)(`li`,{children:(0,g.jsxs)(o,{as:`span`,children:[(0,g.jsx)(c,{children:`size`}),` はない`]})})]})]})},C={name:`Narrow`,render:()=>(0,g.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,g.jsxs)(o,{children:[`パスは `,(0,g.jsx)(c,{children:`@yasmro/schatten/components/lv1/VeryLongComponentName`}),` で、変数は`,` `,(0,g.jsx)(c,{children:`--color-foreground-muted-and-more`}),` です。`]}),(0,g.jsxs)(h,{size:`sm`,children:[(0,g.jsx)(p,{children:(0,g.jsxs)(m,{children:[(0,g.jsx)(l,{children:`prop`}),(0,g.jsx)(l,{children:`型`})]})}),(0,g.jsx)(f,{children:(0,g.jsxs)(m,{children:[(0,g.jsx)(d,{children:(0,g.jsx)(c,{children:`onValueChange`})}),(0,g.jsx)(d,{children:(0,g.jsx)(c,{children:`(value: string[]) => void`})})]})})]})]})},w=[`Playground`,`InText`,`TextColors`,`Headings`,`Surfaces`,`Narrow`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    children: 'ThemeProvider',
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'In Text',
  render: () => (
    <Text className="max-w-xl">
      <Code>Provider</Code> で、アプリケーションの最上位を囲む。テーマは <Code>data-theme</Code>{' '}
      属性で切り替え、<Code>--color-theme-500</Code> などの変数は <Code>themes.css</Code>{' '}
      が上書きする。<Code>light</Code> と <Code>dark</Code> は <Code>.dark</Code> クラスで指定し、
      <Code>useTheme()</Code> の戻り値は <Code>{'{ mode, special }'}</Code> になる。
      <Code>!==</Code> や <Code>=&gt;</Code> は、1文字ずつ表示する。
    </Text>
  ),
}`,...y.parameters?.docs?.source},description:{story:`Many words in one Japanese paragraph.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Text Colors',
  render: () => (
    <div className="flex flex-col gap-3">
      <Text>
        default: <Code>aria-invalid</Code>
      </Text>
      <Text color="muted">
        muted: <Code>aria-invalid</Code>
      </Text>
      <Text color="error">
        error: <Code>name</Code> は必須です。
      </Text>
      <Text color="success">
        success: <Code>config.yml</Code> を保存しました。
      </Text>
      <Text>
        <a href="#code" className="underline">
          リンクの中の <Code>ThemeProvider</Code> の説明を読む
        </a>
      </Text>
    </div>
  ),
}`,...b.parameters?.docs?.source},description:{story:`The colour, fill and border follow the surrounding text.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Headings',
  render: () => (
    <div className="flex flex-col gap-3">
      {(['sm', 'md', 'lg', 'xl', '2xl'] as const).map((size) => (
        <Text key={size} variant="heading" size={size} as="h3">
          <Code>Code</Code> の見出し {size}
        </Text>
      ))}
      <Text family="serif">
        serif の本文に <Code>Provider</Code> を混ぜる。
      </Text>
    </div>
  ),
}`,...x.parameters?.docs?.source},description:{story:`The size follows the heading it sits in.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Surfaces',
  render: () => (
    <div className="flex w-96 flex-col gap-3">
      <Card>
        <CardContent>
          <Text>
            Card の上の <Code>variant="plain"</Code>
          </Text>
        </CardContent>
      </Card>
      <div className="bg-solid p-4 text-solid-foreground">
        <Text color="inherit">
          solid の面の上の <Code>solid</Code>
        </Text>
      </div>
      <ul className="list-disc pl-5">
        <li>
          <Text as="span">
            <Code>ref</Code> と <Code>className</Code> を渡せる
          </Text>
        </li>
        <li>
          <Text as="span">
            <Code>size</Code> はない
          </Text>
        </li>
      </ul>
    </div>
  ),
}`,...S.parameters?.docs?.source},description:{story:`On a card and on a solid surface, and in a list.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Narrow',
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <Text>
        パスは <Code>@yasmro/schatten/components/lv1/VeryLongComponentName</Code> で、変数は{' '}
        <Code>--color-foreground-muted-and-more</Code> です。
      </Text>
      <Table size="sm">
        <TableHeader>
          <TableRow>
            <TableHead>prop</TableHead>
            <TableHead>型</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <Code>onValueChange</Code>
            </TableCell>
            <TableCell>
              <Code>(value: string[]) =&gt; void</Code>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
}`,...C.parameters?.docs?.source},description:{story:`At 320px: a long word wraps with the border on both parts, and in a table.`,...C.parameters?.docs?.description}}}})))()}T();export{x as Headings,y as InText,C as Narrow,v as Playground,S as Surfaces,b as TextColors,w as __namedExportsOrder,_ as default};