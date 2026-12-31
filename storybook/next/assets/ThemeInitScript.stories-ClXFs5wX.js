import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as r}from"./iframe-CfM39X1m.js";import{n as e,t}from"./Text-BHY6mqFI.js";function i(n){return`(function(){try{var s=localStorage.getItem(${JSON.stringify(n).replace(/</g,`\\u003c`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`)});var t=s?JSON.parse(s):{};var m=t.mode||'system';var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');if(t.special)document.documentElement.setAttribute('data-theme',t.special)}catch(e){}})();`}var a;function o(){return(o=n((()=>{a=i(`schatten-theme`)})))()}function s({nonce:n,storageKey:r=`schatten-theme`}){let e=r===`schatten-theme`?a:i(r);return c.jsx(`script`,{nonce:n,dangerouslySetInnerHTML:{__html:e}})}var c;function l(){return(l=n((()=>{o(),c=r(),s.displayName=`ThemeInitScript`})))()}var u,d,f,p;function m(){return(m=n((()=>{e(),o(),l(),u=r(),d={title:`Theming/ThemeInitScript`,component:s,parameters:{layout:`centered`,docs:{description:{component:"Renders the synchronous FOUC-avoidance `<script>` for `<head>`. It applies the persisted Mode (`.dark`) and Special (`data-theme`) before first paint, so an SSR page never flashes the light/default theme. The component output is an invisible `<script>` — the panel below shows the exact bytes it emits for the chosen `storageKey`."}}},tags:[`!dev`,`!autodocs`],argTypes:{nonce:{description:"CSP nonce forwarded to the rendered `<script>` element.",control:`text`,table:{type:{summary:`string`}}},storageKey:{description:`localStorage key the snippet reads. Must match the Provider.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`schatten-theme`}}}}},f={args:{storageKey:`schatten-theme`},render:n=>u.jsxs(`div`,{className:`flex flex-col gap-2 max-w-[640px]`,children:[u.jsx(t,{variant:`label`,children:`Emitted snippet`}),u.jsx(`pre`,{className:`text-xs whitespace-pre-wrap break-all p-3 rounded border border-border bg-surface`,children:i(n.storageKey??`schatten-theme`)}),u.jsx(s,{...n})]})},p=[`Playground`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    storageKey: 'schatten-theme',
  },
  render: (args) => (
    <div className="flex flex-col gap-2 max-w-[640px]">
      <Text variant="label">Emitted snippet</Text>
      <pre className="text-xs whitespace-pre-wrap break-all p-3 rounded border border-border bg-surface">
        {buildThemeInitScript(args.storageKey ?? 'schatten-theme')}
      </pre>
      {/* The actual component output is an invisible <script>. */}
      <ThemeInitScript {...args} />
    </div>
  ),
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Playground,p as __namedExportsOrder,d as default};