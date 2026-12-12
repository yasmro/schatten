import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-K8y5zrP-.js";import{n,t as r}from"./Text-BbKmjf3e.js";function i(e){return`(function(){try{var s=localStorage.getItem(${JSON.stringify(e).replace(/</g,`\\u003c`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`)});var t=s?JSON.parse(s):{};var m=t.mode||'system';var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');if(t.special)document.documentElement.setAttribute('data-theme',t.special)}catch(e){}})();`}var a;function o(){return(o=e((()=>{a=i(`schatten-theme`)})))()}function s({nonce:e,storageKey:t=`schatten-theme`}){let n=t===`schatten-theme`?a:i(t);return(0,c.jsx)(`script`,{nonce:e,dangerouslySetInnerHTML:{__html:n}})}var c;function l(){return(l=e((()=>{o(),c=t(),s.displayName=`ThemeInitScript`})))()}var u,d,f,p;function m(){return(m=e((()=>{n(),o(),l(),u=t(),d={title:`Theming/ThemeInitScript`,component:s,parameters:{layout:`centered`,docs:{description:{component:"Renders the synchronous FOUC-avoidance `<script>` for `<head>`. It applies the persisted Mode (`.dark`) and Special (`data-theme`) before first paint, so an SSR page never flashes the light/default theme. The component output is an invisible `<script>` — the panel below shows the exact bytes it emits for the chosen `storageKey`."}}},tags:[`!dev`,`!autodocs`],argTypes:{nonce:{description:"CSP nonce forwarded to the rendered `<script>` element.",control:`text`,table:{type:{summary:`string`}}},storageKey:{description:`localStorage key the snippet reads. Must match the Provider.`,control:`text`,table:{type:{summary:`string`},defaultValue:{summary:`schatten-theme`}}}}},f={args:{storageKey:`schatten-theme`},render:e=>(0,u.jsxs)(`div`,{className:`flex flex-col gap-2 max-w-[640px]`,children:[(0,u.jsx)(r,{variant:`label`,children:`Emitted snippet`}),(0,u.jsx)(`pre`,{className:`text-xs whitespace-pre-wrap break-all p-3 rounded border border-border bg-surface`,children:i(e.storageKey??`schatten-theme`)}),(0,u.jsx)(s,{...e})]})},p=[`Playground`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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