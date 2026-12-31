import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as d}from"./iframe-D8Lem46Y.js";import{n as e,s,t}from"./Card-C9UwCGSi.js";import{n as l,t as p}from"./Text-B_XmYFZS.js";import{n as r,t as u}from"./Code-1hGLq_cH.js";import{a,c,i,n as f,o,s as m,t as h}from"./Table-DAErqdfJ.js";var g,_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{s(),c(),l(),r(),g=d(),_={title:`Components/lv1/Code`,component:u,parameters:{docs:{description:{component:`An inline word in a monospace face, with a faint background and border.
It takes its colour from the text around it. It is not a code block.`}},layout:`centered`},tags:[`autodocs`],argTypes:{children:{description:`The word or short expression shown in a monospace face.`,control:`text`,table:{type:{summary:`ReactNode`}}}}},v={name:`Playground`,args:{children:`ThemeProvider`}},y={name:`In Text`,render:()=>g.jsxs(p,{className:`max-w-xl`,children:[g.jsx(u,{children:`Provider`}),` で、アプリケーションの最上位を囲む。テーマは `,g.jsx(u,{children:`data-theme`}),` `,`属性で切り替え、`,g.jsx(u,{children:`--color-theme-500`}),` などの変数は `,g.jsx(u,{children:`themes.css`}),` `,`が上書きする。`,g.jsx(u,{children:`light`}),` と `,g.jsx(u,{children:`dark`}),` は `,g.jsx(u,{children:`.dark`}),` クラスで指定し、`,g.jsx(u,{children:`useTheme()`}),` の戻り値は `,g.jsx(u,{children:`{ mode, special }`}),` になる。`,g.jsx(u,{children:`!==`}),` や `,g.jsx(u,{children:`=>`}),` は、1文字ずつ表示する。`]})},b={name:`Text Colors`,render:()=>g.jsxs(`div`,{className:`flex flex-col gap-3`,children:[g.jsxs(p,{children:[`default: `,g.jsx(u,{children:`aria-invalid`})]}),g.jsxs(p,{color:`muted`,children:[`muted: `,g.jsx(u,{children:`aria-invalid`})]}),g.jsxs(p,{color:`error`,children:[`error: `,g.jsx(u,{children:`name`}),` は必須です。`]}),g.jsxs(p,{color:`success`,children:[`success: `,g.jsx(u,{children:`config.yml`}),` を保存しました。`]}),g.jsx(p,{children:g.jsxs(`a`,{href:`#code`,className:`underline`,children:[`リンクの中の `,g.jsx(u,{children:`ThemeProvider`}),` の説明を読む`]})})]})},x={name:`Headings`,render:()=>g.jsxs(`div`,{className:`flex flex-col gap-3`,children:[[`sm`,`md`,`lg`,`xl`,`2xl`].map(n=>g.jsxs(p,{variant:`heading`,size:n,as:`h3`,children:[g.jsx(u,{children:`Code`}),` の見出し `,n]},n)),g.jsxs(p,{family:`serif`,children:[`serif の本文に `,g.jsx(u,{children:`Provider`}),` を混ぜる。`]})]})},S={name:`Surfaces`,render:()=>g.jsxs(`div`,{className:`flex w-96 flex-col gap-3`,children:[g.jsx(t,{children:g.jsx(e,{children:g.jsxs(p,{children:[`Card の上の `,g.jsx(u,{children:`variant="plain"`})]})})}),g.jsx(`div`,{className:`bg-solid p-4 text-solid-foreground`,children:g.jsxs(p,{color:`inherit`,children:[`solid の面の上の `,g.jsx(u,{children:`solid`})]})}),g.jsxs(`ul`,{className:`list-disc pl-5`,children:[g.jsx(`li`,{children:g.jsxs(p,{as:`span`,children:[g.jsx(u,{children:`ref`}),` と `,g.jsx(u,{children:`className`}),` を渡せる`]})}),g.jsx(`li`,{children:g.jsxs(p,{as:`span`,children:[g.jsx(u,{children:`size`}),` はない`]})})]})]})},C={name:`Narrow`,render:()=>g.jsxs(`div`,{className:`flex w-80 flex-col gap-4`,children:[g.jsxs(p,{children:[`パスは `,g.jsx(u,{children:`@yasmro/schatten/components/lv1/VeryLongComponentName`}),` で、変数は`,` `,g.jsx(u,{children:`--color-foreground-muted-and-more`}),` です。`]}),g.jsxs(h,{size:`sm`,children:[g.jsx(o,{children:g.jsxs(m,{children:[g.jsx(a,{children:`prop`}),g.jsx(a,{children:`型`})]})}),g.jsx(f,{children:g.jsxs(m,{children:[g.jsx(i,{children:g.jsx(u,{children:`onValueChange`})}),g.jsx(i,{children:g.jsx(u,{children:`(value: string[]) => void`})})]})})]})]})},w=[`Playground`,`InText`,`TextColors`,`Headings`,`Surfaces`,`Narrow`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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