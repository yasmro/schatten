import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-B7ydbUMT.js";import{n as u,t as i}from"./Badge-KMpoCSpd.js";import{n as a,t as o}from"./Button-D432B3YG.js";import{n as s,t as c}from"./Text-CjJVa8Ik.js";import{n as l,r,t as d}from"./seasonal-D4SGOknX.js";var f,p;function m(){return(m=e((()=>{f=t(),p=f.createContext(null)})))()}function h(){if(typeof window>`u`)return!1;try{return window.localStorage!==void 0}catch{return!1}}function g(e){if(!h())return null;try{let t=window.localStorage.getItem(e);if(t===null)return null;let n=JSON.parse(t);if(typeof n!=`object`||!n)return null;let u={};return typeof n.mode==`string`&&v.has(n.mode)&&(u.mode=n.mode),n.special===null?u.special=null:typeof n.special==`string`&&(u.special=n.special),u}catch{return null}}function _(e,t){if(h())try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}var v;function y(){return(y=e((()=>{v=new Set([`light`,`dark`,`system`])})))()}function b(e){return typeof e==`string`&&j.has(e)}function x(e){return e==null?null:e===`auto-seasonal`?`season--${l()}`:b(e)?e:null}function S(e){return e===`system`?function(){if(typeof window>`u`||typeof window.matchMedia!=`function`)return`light`;try{return window.matchMedia(k).matches?`dark`:`light`}catch{return`light`}}():e}function C(){if(typeof document>`u`||document.getElementById(A))return;let e=document.createElement(`style`);e.id=A,e.appendChild(document.createTextNode(`*,*::before,*::after { transition: none !important; animation: none !important; }`)),document.head.appendChild(e),window.getComputedStyle(document.body).opacity,window.requestAnimationFrame(()=>{document.getElementById(A)?.remove()})}function w(e,t){if(typeof document>`u`)return;let n=document.documentElement;e===`dark`?n.classList.add(`dark`):n.classList.remove(`dark`),t===null?n.removeAttribute(`data-theme`):n.setAttribute(`data-theme`,t)}function T({defaultMode:e=`system`,defaultSpecial:t=null,storageKey:n=O,disableTransitionOnChange:u=!1,children:i}){let[a,o]=E.useState(e),[s,c]=E.useState(()=>e===`system`?`light`:e),[l,r]=E.useState(()=>x(t)),[d,f]=E.useState(!1),m=n,h=E.useRef(u);h.current=u,E.useEffect(()=>{let n=e,u=x(t);if(m!==null){let e=g(m);e?.mode!==void 0&&(n=e.mode),e?.special!==void 0&&(e.special===null?u=null:b(e.special)&&(u=e.special))}let i=S(n);o(n),c(i),r(u),w(i,u),f(!0)},[]),E.useEffect(()=>{if(a!==`system`||typeof window>`u`||typeof window.matchMedia!=`function`)return;let e=window.matchMedia(k);if(!e||typeof e.addEventListener!=`function`)return;let t=e=>{let t=e.matches?`dark`:`light`;h.current&&C(),c(t),w(t,l)};return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[a,l]),E.useEffect(()=>{if(m===null||typeof window>`u`)return;let e=e=>{if(e.key!==m)return;let t=g(m);if(t!==null){if(t.mode!==void 0){let e=S(t.mode);h.current&&C(),o(t.mode),c(e),w(e,t.special===void 0?l:t.special)}t.special!==void 0&&(r(t.special),w(t.mode===void 0?s:S(t.mode),t.special))}};return window.addEventListener(`storage`,e),()=>window.removeEventListener(`storage`,e)},[m,s,l]),E.useEffect(()=>{if(typeof document>`u`||typeof MutationObserver>`u`)return;let e=document.documentElement,t=new MutationObserver(()=>{let t=e.classList.contains(`dark`)?`dark`:`light`,n=e.getAttribute(`data-theme`),u=n!==null&&b(n)?n:null;c(e=>e===t?e:t),r(e=>e===u?e:u)});return t.observe(e,{attributes:!0,attributeFilter:[`class`,`data-theme`]}),()=>t.disconnect()},[]);let v=E.useCallback(e=>{let t=S(e);h.current&&C(),o(e),c(t),w(t,l),m!==null&&_(m,{mode:e,special:l})},[m,l]),y=E.useCallback(e=>{let t=e===null||b(e)?e:null;h.current&&C(),r(t),w(s,t),m!==null&&_(m,{mode:a,special:t})},[m,s,a]),T=E.useMemo(()=>({mode:s,modeSetting:a,setMode:v,special:l,setSpecial:y,isHydrated:d}),[s,a,v,l,y,d]);return D.jsx(p.Provider,{value:T,children:i})}var E,D,O,k,A,j;function M(){return(M=e((()=>{E=t(),r(),m(),y(),D=n(),O=`schatten-theme`,k=`(prefers-color-scheme: dark)`,A=`schatten-theme-transition-suppressor`,j=new Set(Object.keys(d)),T.displayName=`ThemeProvider`})))()}var N;function P(){return(P=e((()=>{N=t(),m()})))()}function F(){let{mode:e,modeSetting:t,special:n,setMode:u,setSpecial:a,isHydrated:s}=function(){let e=N.useContext(p);if(e===null)throw Error(`useTheme must be used within a <ThemeProvider>. Wrap your app root with <ThemeProvider> from "@yasmro/schatten/providers".`);return e}();return R.jsxs(`div`,{className:`flex flex-col gap-4 p-6 rounded-lg border border-border bg-surface min-w-[420px]`,children:[R.jsxs(`div`,{className:`flex flex-col gap-1`,children:[R.jsx(c,{variant:`label`,children:`State`}),R.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[R.jsxs(i,{children:[`mode: `,e]}),R.jsxs(i,{children:[`setting: `,t]}),R.jsxs(i,{children:[`special: `,n??`none`]}),R.jsxs(i,{variant:s?`success`:`warning`,children:[`hydrated: `,s?`yes`:`no`]})]})]}),R.jsxs(`div`,{className:`flex flex-col gap-1`,children:[R.jsx(c,{variant:`label`,children:`Mode`}),R.jsx(`div`,{className:`flex gap-2`,children:[`light`,`dark`,`system`].map(e=>R.jsx(o,{variant:t===e?`primary`:`secondary`,size:`sm`,onClick:()=>u(e),children:e},e))})]}),R.jsxs(`div`,{className:`flex flex-col gap-1`,children:[R.jsx(c,{variant:`label`,children:`Special`}),R.jsx(`div`,{className:`flex flex-wrap gap-2`,children:[null,`season--spring-early`,`season--spring-late`,`season--summer-early`,`season--summer-peak`,`season--autumn-early`,`season--autumn-late`,`season--winter-early`,`season--winter-deep`].map(e=>R.jsx(o,{variant:n===e?`primary`:`secondary`,size:`sm`,onClick:()=>a(e),children:e??`none`},e??`none`))})]}),R.jsxs(`div`,{className:`flex flex-col gap-1`,children:[R.jsx(c,{variant:`label`,children:`Theme scale preview`}),R.jsx(`div`,{className:`flex gap-1`,children:[50,100,200,300,400,500,600,700,800,900,950].map(e=>R.jsx(`div`,{className:`size-8 rounded border border-border`,style:{backgroundColor:`var(--color-theme-${e})`},title:`theme-${e}`},e))})]})]})}function I(){let[e]=L.useState(()=>Math.floor(Math.random()*1e4));return R.jsxs(`div`,{className:`flex flex-col gap-4 p-6 rounded-lg border border-border bg-surface`,children:[R.jsxs(c,{children:[`Inner component mounted with random id `,R.jsx(`strong`,{children:e}),`. Switch theme above — this number does NOT change, proving the JSX subtree did not re-render.`]}),R.jsxs(`div`,{className:`flex items-center gap-2`,children:[R.jsx(o,{variant:`primary`,children:`Primary`}),R.jsx(o,{variant:`secondary`,children:`Secondary`}),R.jsx(i,{variant:`success`,children:`Success`}),R.jsx(i,{variant:`warning`,children:`Warning`})]})]})}var L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{L=t(),u(),a(),s(),M(),P(),R=n(),z={title:`Theming/ThemeProvider`,component:T,parameters:{layout:`centered`,disableGlobalThemeDecorator:!0},tags:[`!dev`,`!autodocs`],argTypes:{defaultMode:{description:`Initial color-mode setting.`,control:`select`,options:[`light`,`dark`,`system`],table:{type:{summary:`"light" | "dark" | "system"`},defaultValue:{summary:`system`}}},defaultSpecial:{description:`Initial Special theme. "auto-seasonal" resolves the current date's season.`,control:`select`,options:[null,`auto-seasonal`,`season--spring-early`,`season--spring-late`,`season--summer-early`,`season--summer-peak`,`season--autumn-early`,`season--autumn-late`,`season--winter-early`,`season--winter-deep`],table:{type:{summary:`SpecialThemeId | "auto-seasonal" | null`},defaultValue:{summary:`null`}}},storageKey:{description:`localStorage key. Pass null to disable persistence.`,control:`text`,table:{type:{summary:`string | null`},defaultValue:{summary:`schatten-theme`}}},disableTransitionOnChange:{description:`Suppress CSS transitions during a mode/special change.`,control:`boolean`,table:{defaultValue:{summary:`false`}}}}},B={args:{defaultMode:`system`,defaultSpecial:null,storageKey:`schatten-theme-storybook`,disableTransitionOnChange:!1},render:e=>R.jsx(T,{...e,children:R.jsx(F,{})})},V={name:`With Controls`,render:()=>R.jsx(T,{defaultMode:`light`,storageKey:`schatten-theme-storybook-controls`,children:R.jsx(F,{})})},H={name:`System Mode Follows`,parameters:{docs:{description:{story:'When `defaultMode="system"`, the Provider subscribes to `matchMedia("(prefers-color-scheme: dark)")`. Toggle your OS dark mode setting while this story is open — the Mode chip should follow.'}}},render:()=>R.jsx(T,{defaultMode:`system`,storageKey:null,children:R.jsx(F,{})})},U={name:`Auto Seasonal`,parameters:{docs:{description:{story:'When `defaultSpecial="auto-seasonal"`, the current date is mapped to a seasonal palette via `getCurrentSeason()`.'}}},render:()=>R.jsx(T,{defaultSpecial:`auto-seasonal`,storageKey:null,children:R.jsx(F,{})})},W={name:`Paint Without Re-Render`,render:()=>R.jsx(T,{defaultMode:`light`,storageKey:null,children:R.jsxs(`div`,{className:`flex flex-col gap-4`,children:[R.jsx(F,{}),R.jsx(I,{})]})})},G=[`Playground`,`WithControls`,`SystemModeFollows`,`AutoSeasonal`,`PaintWithoutReactReRender`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    defaultMode: 'system',
    defaultSpecial: null,
    storageKey: 'schatten-theme-storybook',
    disableTransitionOnChange: false,
  },
  render: (args) => (
    <ThemeProvider {...args}>
      <ThemePanel />
    </ThemeProvider>
  ),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'With Controls',
  render: () => (
    <ThemeProvider defaultMode="light" storageKey="schatten-theme-storybook-controls">
      <ThemePanel />
    </ThemeProvider>
  ),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'System Mode Follows',
  parameters: {
    docs: {
      description: {
        story:
          'When \`defaultMode="system"\`, the Provider subscribes to \`matchMedia("(prefers-color-scheme: dark)")\`. Toggle your OS dark mode setting while this story is open — the Mode chip should follow.',
      },
    },
  },
  render: () => (
    <ThemeProvider defaultMode="system" storageKey={null}>
      <ThemePanel />
    </ThemeProvider>
  ),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Auto Seasonal',
  parameters: {
    docs: {
      description: {
        story:
          'When \`defaultSpecial="auto-seasonal"\`, the current date is mapped to a seasonal palette via \`getCurrentSeason()\`.',
      },
    },
  },
  render: () => (
    <ThemeProvider defaultSpecial="auto-seasonal" storageKey={null}>
      <ThemePanel />
    </ThemeProvider>
  ),
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Paint Without Re-Render',
  render: () => {
    return (
      <ThemeProvider defaultMode="light" storageKey={null}>
        <div className="flex flex-col gap-4">
          <ThemePanel />
          <PaintInner />
        </div>
      </ThemeProvider>
    )
  },
}`,...W.parameters?.docs?.source},description:{story:"Demonstrates that `useTheme()` updates do NOT trigger Schatten lv1\ncomponents to re-render in JSX — they re-paint via CSS cascade only.\nUse the `setMode` buttons; the static Button / Badge below redraws\nwith the new tokens with no React reconciliation.",...W.parameters?.docs?.description}}}})))()}K();export{U as AutoSeasonal,W as PaintWithoutReactReRender,B as Playground,H as SystemModeFollows,V as WithControls,G as __namedExportsOrder,z as default};