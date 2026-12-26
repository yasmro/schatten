import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-UhtYxAfp.js";import{n as r,t as i}from"./createLucideIcon-C3Ibs4Yr.js";import{n as a,t as o}from"./inbox-lxMK96Np.js";import{n as s,t as c}from"./utils-Bsn_MgGV.js";import{n as l,t as u}from"./Button-hJKqGZTK.js";import{a as d,n as f,o as p,s as m,t as h}from"./Card-CRVRbO7X.js";import{n as g,t as _}from"./Field-BEwi3Qkt.js";import{n as v}from"./merge-refs-68H9pR3q.js";import{n as y,t as b}from"./Input-ZggVAMA8.js";import{n as x,t as S}from"./EmptyState-CHIzjXqQ.js";import{a as C,c as w,i as T,n as E,r as D,s as O,t as k,u as A}from"./docs-ui-h3sUMYwg.js";var j,ee;function te(){return(te=e((()=>{r(),(j={name:`pause`,size:24,node:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]}).node,ee=i(j)})))()}var ne,re;function ie(){return(ie=e((()=>{r(),(ne={name:`play`,size:24,node:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]}).node,re=i(ne)})))()}function ae(e,t,n){let[r,i,a]=[e,t,n].map(e=>se(e/255)),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*c,1.9779984951*o-2.428592205*s+.4505937099*c,.0259040371*o+.7827717662*s-.808675766*c]}function oe(){let e=document.createElement(`canvas`);e.width=1,e.height=1;let t=e.getContext(`2d`,{willReadFrequently:!0});return t?e=>{t.fillStyle=`#000`,t.fillStyle=e;let n=t.fillStyle;if(t.fillStyle=`#fff`,t.fillStyle=e,t.fillStyle!==n)return null;t.clearRect(0,0,1,1),t.fillRect(0,0,1,1);let[r,i,a]=t.getImageData(0,0,1,1).data;return ae(r,i,a)}:null}var se;function ce(){return(ce=e((()=>{se=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4})))()}var M,le,ue,de,et,tt,N,nt,rt;function P(){return(P=e((()=>{M=.7,le=.9,ue=.2,de=.63,et=.07,tt=Math.min(1,M*1.2),N=e=>Number.isInteger(e)?`${e}.`:String(e),nt=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,rt=`precision highp float;
uniform vec2 r;uniform float t,soft;uniform vec3 c[4],k[5];
vec2 bend(vec2 p){
  p+=${N(1)}*.34*sin(p.yx*vec2(2.1,1.7)+vec2(t,1.3-t));
  p+=${N(1)}*.22*sin(p.yx*vec2(3.3,2.6)+vec2(2.4-t,t+.6));
  p+=${N(1)}*.10*sin(p.yx*vec2(5.2,4.4)+vec2(t+4.,2.*t));
  return p;}
// Gentle on one side and steep on the other: it reads as a fold in cloth.
float fold(float x){return .5+.5*sin(x+.75*sin(x));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 srgb(vec3 o){
  float l=o.x+.3963377774*o.y+.2158037573*o.z,m=o.x-.1055613458*o.y-.0638541728*o.z,s=o.x-.0894841775*o.y-1.2914855480*o.z;
  l=l*l*l;m=m*m*m;s=s*s*s;
  vec3 v=clamp(vec3(4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.7076147010*s),0.,1.);
  return mix(12.92*v,1.055*pow(v,vec3(1./2.4))-.055,step(.0031308,v));}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=(uv-.5)*vec2(min(r.x/r.y,2.2),1.)*1.25;
  vec2 q=bend(p+vec2(.3,.1));
  float body=fold(q.x*2.7+q.y*1.5+.5*sin(t)+.4);
  float core=fold(q.x*3.4-q.y*2.1+1.9+.4*cos(t));
  vec3 o;
  if(soft>.5){
    float tint=smoothstep(.5,.98,fold(q.x*2.1-q.y*1.2+3.6-.5*sin(t)));
    float m=smoothstep(.12,.95,body);
    o=mix(k[0],k[1],smoothstep(0.,.45,m));
    o=mix(o,k[2],smoothstep(.35,.9,m));
    o=mix(o,k[3],smoothstep(.5,1.,m)*smoothstep(.45,1.,core)*.9);
    o=mix(o,k[4],tint*(1.-smoothstep(.15,.7,m))*.95);
    float h=uv.y+${N(et)}*sin(q.x*2.+t);
    o=mix(k[0],o,${N(tt)}*(1.-smoothstep(${N(ue)},${N(de)},h)));
  }else{
    // Dark at the top to light at the bottom, pushed around by the folds.
    float d=1.-uv.y;
    float g=d*.92+${N(M)}*smoothstep(.12,.6,d)*(.62*(body-.5)+.26*(core-.5));
    g=clamp(g,0.,1.);
    o=mix(c[0],c[1],smoothstep(0.,.38,g));
    o=mix(o,c[2],smoothstep(.3,.7,g));
    o=mix(o,c[3],smoothstep(.62,1.,g));
  }
  gl_FragColor=vec4(srgb(o)+(hash(gl_FragCoord.xy)-.5)/255.*1.5,1.);}`})))()}function it(e){let t=e.createProgram(),n=e.createBuffer();if(!t||!n)return null;let r=[[e.VERTEX_SHADER,nt],[e.FRAGMENT_SHADER,rt]].map(([n,r])=>{let i=e.createShader(n);return i?(e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),i):null});e.bindAttribLocation(t,0,`a`),e.linkProgram(t);let i=()=>{for(let t of r)e.deleteShader(t);e.deleteProgram(t),e.deleteBuffer(n)};if(!e.getProgramParameter(t,e.LINK_STATUS))return i(),null;e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let a=n=>e.getUniformLocation(t,n),o=a(`r`),s=a(`t`),c=a(`soft`),l=a(`c`),u=a(`k`);return{setColors(t){e.uniform1f(c,+!!t.soft),e.uniform3fv(t.soft?u:l,t.colors.flat())},draw(t){e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.uniform2f(o,e.drawingBufferWidth,e.drawingBufferHeight),e.uniform1f(s,t),e.drawArrays(e.TRIANGLES,0,3)},dispose:i}}function at(){return(at=e((()=>{P()})))()}function ot(e,t,n,r){if(typeof IntersectionObserver!=`function`||typeof matchMedia!=`function`)return null;let i=matchMedia(st),a=matchMedia(ct),o=n,s=null,c=null,l=null,u=!1,d=!1,f=!1,p=!1,m=le,h=0,g=0,_=()=>o.paused||a.matches,v=()=>r({live:t.dataset.state!==`pending`,reducedMotion:a.matches}),y=()=>{p=!1,t.dataset.state=`pending`,v()},b=()=>{if(!s)return!1;l??=oe();let e=getComputedStyle(t),n=o.soft?5:4,r=[];for(let t=0;t<n;t++){let n=`--schatten-backdrop-live-${o.soft?t:t+1}`,i=l?.(e.getPropertyValue(n).trim());if(!i)return!1;r.push(i)}return s.setColors({soft:o.soft,colors:r}),!0},x=()=>{let e=Math.min(lt,ut/Math.max(t.clientWidth,t.clientHeight,1)),n=Math.max(1,Math.round(t.clientWidth*e)),r=Math.max(1,Math.round(t.clientHeight*e));return t.width===n&&t.height===r?!1:(t.width=n,t.height=r,!0)},S=()=>{cancelAnimationFrame(h),h=0},C=e=>{h=requestAnimationFrame(C);let t=e-g;t<32.333333333333336||(g=e,m=(m+Math.min(t,100)/1e3/o.duration*Math.PI*2)%(Math.PI*2),s?.draw(m))},w=()=>{(c??=t.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`low-power`}))&&!c.isContextLost()&&(s=it(c),f=!s)},T=()=>{if(S(),i.matches)p?y():v();else{if(!u||d||f||(s||w(),!s||!b()))return v();a.matches&&(m=le),x(),s.draw(m),p||(p=!0,t.dataset.state=_()?`still`:`ready`),v(),_()||(g=performance.now(),h=requestAnimationFrame(C))}},E=()=>{s&&p&&!h&&s.draw(m)},D=e=>{e.target===t&&e.propertyName.startsWith(`--schatten-`)&&(e.stopPropagation(),b()&&E())},O=e=>{e.preventDefault(),d=!0,s=null,S(),y()},k=()=>{d=!1,T()},A=new IntersectionObserver(e=>{let t=e[e.length-1].isIntersecting;t!==u&&(u=t,T())}),j=new ResizeObserver(()=>{s&&p&&x()&&s.draw(m)});return t.addEventListener(`transitionend`,D),t.addEventListener(`webglcontextlost`,O),t.addEventListener(`webglcontextrestored`,k),i.addEventListener(`change`,T),a.addEventListener(`change`,T),A.observe(e),j.observe(t),v(),{update(e){o=e,T()},destroy(){S(),A.disconnect(),j.disconnect(),t.removeEventListener(`transitionend`,D),t.removeEventListener(`webglcontextlost`,O),t.removeEventListener(`webglcontextrestored`,k),i.removeEventListener(`change`,T),a.removeEventListener(`change`,T),s?.dispose(),queueMicrotask(()=>{t.isConnected||c?.getExtension(`WEBGL_lose_context`)?.loseContext()})}}}var st,ct,lt,ut;function dt(){return(dt=e((()=>{ce(),at(),P(),st=`(forced-colors: active), (prefers-contrast: more), (prefers-reduced-transparency: reduce), print`,ct=`(prefers-reduced-motion: reduce)`,lt=.5,ut=1280})))()}var F,I,L,en,R;function tn(){return(tn=e((()=>{te(),ie(),F=t(),l(),s(),dt(),I=n(),L=20,en=6,R=F.forwardRef(function({variant:e=`soft`,duration:t=L,paused:n,defaultPaused:r=!1,onPausedChange:i,showPauseButton:a=!0,labels:o,className:s,children:l,...d},f){let p=F.useRef(null),m=F.useRef(null),h=F.useRef(null),g=F.useMemo(()=>v(f,p),[f]),[_,y]=F.useState({live:!1,reducedMotion:!1}),[b,x]=F.useState(r),S=n??b,C={soft:e===`soft`,paused:S,duration:Number.isFinite(t)?Math.max(t,en):L},w=F.useRef(C);w.current=C,F.useEffect(()=>{let e=p.current,t=m.current;if(e&&t)return h.current=ot(e,t,w.current,e=>y(t=>t.live===e.live&&t.reducedMotion===e.reducedMotion?t:e)),()=>{h.current?.destroy(),h.current=null}},[]),F.useEffect(()=>{h.current?.update(w.current)},[C.soft,C.paused,C.duration]);let T=()=>{x(!S),i?.(!S)};return I.jsxs(`div`,{...d,ref:g,className:c(`st-backdrop`,`st-backdrop--${e}`,s),children:[I.jsx(`canvas`,{ref:m,width:0,height:0,"aria-hidden":`true`,"data-state":`pending`}),l,a&&_.live&&!_.reducedMotion&&I.jsx(`div`,{"data-state":S?`paused`:`playing`,children:I.jsx(u,{variant:`tertiary`,size:`sm`,icon:S?re:ee,"aria-label":S?o?.play??`Play background animation`:o?.pause??`Pause background animation`,onClick:T})})]})}),R.displayName=`Backdrop`})))()}var nn;function rn(){return(rn=e((()=>{nn=[{name:`--st-backdrop-base`,default:`var(--color-background)`,note:`Flat color under the mesh. Also the single color shown when the gradient is off (forced colors, more contrast, reduced transparency, print). Text contrast is not guaranteed once you change it.`},{name:`--st-backdrop-accent`,default:`var(--color-theme-500)`,note:`The one hue of the mesh. It follows the active Special, so a seasonal theme gives the backdrop a slight tint.`},{name:`--st-backdrop-accent-2`,default:`var(--st-backdrop-accent, var(--color-theme-300))`,note:`An optional second hue. It follows --st-backdrop-accent, so one accent gives a one-hue mesh. With neither set it is a lighter rung of the theme ramp.`},{name:`--st-backdrop-grain`,default:`0.08`,note:`Grain strength, a number. 0 turns it off. Mostly for turning it down: the cap, 0.1, looks almost like the default. Larger values are clamped, and a non-number such as 8% falls back to 0.08. On a vivid region the default is 0.18 and the cap 0.25.`},{name:`--st-backdrop-grain-size`,default:`240px`,note:`Edge of the repeating grain tile.`},{name:`--st-backdrop-stop-1`,default:`oklch(0.17 0.008 70)`,note:`The darkest color of a vivid region, at the top. Vivid and soft regions only. Unset, it follows the active season; the default shown is the color with no season.`},{name:`--st-backdrop-stop-2`,default:`oklch(0.42 0.012 70)`,note:`The second color, at about a third of the way down. Vivid and soft regions only. Unset, it follows the active season; the default shown is the color with no season.`},{name:`--st-backdrop-stop-3`,default:`oklch(0.69 0.012 75)`,note:`The third color, at about two thirds. Vivid and soft regions only. Unset, it follows the active season; the default shown is the color with no season.`},{name:`--st-backdrop-stop-4`,default:`oklch(0.92 0.008 80)`,note:`The lightest color, at the bottom. Vivid and soft regions only. Unset, it follows the active season; the default shown is the color with no season.`}]})))()}var z,an,B,V,H,U,W,G,K,q,J,Y,on,X,Z,sn,Q,$,cn;function ln(){return(ln=e((()=>{a(),tn(),l(),m(),g(),y(),x(),rn(),A(),z=n(),an={title:`Tokens/Backdrop`,parameters:{layout:`fullscreen`}},B=()=>z.jsxs(`div`,{className:`max-w-md`,children:[z.jsx(`h2`,{className:`text-2xl font-semibold text-foreground m-0`,children:`A quiet place to begin`}),z.jsx(`p`,{className:`mt-3 mb-0 text-base text-foreground`,children:`Body text sits directly on the backdrop.`}),z.jsx(`p`,{className:`mt-2 mb-0 text-sm text-foreground-muted`,children:`Muted text carries the supporting detail.`})]}),V=({label:e,style:t,className:n=`p-8 min-h-60`,children:r=z.jsx(B,{})})=>z.jsxs(`figure`,{className:`m-0`,children:[z.jsx(`div`,{className:`st-backdrop ${n}`,style:t,children:r}),z.jsx(`figcaption`,{className:`mt-2 text-xs font-mono text-foreground-muted`,children:e})]}),H={name:`Mesh`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Backdrop`}),z.jsxs(D,{children:[z.jsx(`code`,{children:`.st-backdrop`}),` is a decorative background for large regions, made with CSS only. It is opt-in; no component uses it. It is not the dimming layer behind a Dialog. The React component `,z.jsx(`code`,{children:`<Backdrop>`}),` adds motion on top of it.`]}),z.jsx(w,{path:`foundations/backdrop/`,children:`Backdrop`}),z.jsxs(T,{children:[`With no Special active, the ramp is the neutral alabaster scale, so the mesh is nearly neutral. Pick a season in the Season toolbar to see the examples take a faint tint of its hue. In an app, set `,z.jsx(`code`,{children:`data-theme`}),` on `,z.jsx(`code`,{children:`<html>`}),`.`]}),z.jsx(O,{children:`Hero`}),z.jsx(V,{label:`class='st-backdrop'`,className:`px-8 py-16`,children:z.jsxs(`div`,{className:`max-w-md`,children:[z.jsx(`h2`,{className:`text-3xl font-semibold text-foreground m-0`,children:`Write it down, calmly`}),z.jsx(`p`,{className:`mt-3 mb-6 text-base text-foreground-muted`,children:`A notebook for the work that needs a second look.`}),z.jsxs(`div`,{className:`flex gap-3`,children:[z.jsx(u,{children:`Start writing`}),z.jsx(u,{variant:`secondary`,children:`Read the guide`})]})]})}),z.jsx(O,{children:`Sign-in screen`}),z.jsx(V,{label:`st-backdrop behind a Card`,className:`flex justify-center px-8 py-12`,children:z.jsxs(h,{className:`w-full max-w-xs`,children:[z.jsx(d,{children:z.jsx(p,{children:`Sign in`})}),z.jsx(f,{children:z.jsxs(`div`,{className:`grid gap-4`,children:[z.jsx(_,{label:`Email`,children:z.jsx(b,{type:`email`,autoComplete:`email`,placeholder:`you@example.com`})}),z.jsx(_,{label:`Password`,children:z.jsx(b,{type:`password`,autoComplete:`current-password`})}),z.jsx(u,{children:`Sign in`})]})})]})}),z.jsx(O,{children:`Empty state`}),z.jsx(V,{label:`st-backdrop around an EmptyState`,className:`px-8 py-10`,children:z.jsx(S,{icon:o,title:`No notes yet`,description:`Notes you write appear here.`,action:z.jsx(u,{children:`New note`})})})]})},U={name:`Grain and Second Hue`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Grain and second hue`}),z.jsxs(D,{children:[`The grain is its own axis: `,z.jsx(`code`,{children:`--st-backdrop-grain`}),` sets its strength and 0 turns it off. One accent gives a one-hue mesh, because `,z.jsx(`code`,{children:`--st-backdrop-accent-2`}),` follows it; pass a second color for a second hue.`]}),z.jsxs(`div`,{className:`grid gap-6`,children:[z.jsx(V,{label:`--st-backdrop-grain: 0`,style:{"--st-backdrop-grain":`0`}}),z.jsx(V,{label:`--st-backdrop-grain: 0.1 (the cap)`,style:{"--st-backdrop-grain":`0.1`}}),z.jsx(V,{label:`--st-backdrop-accent: var(--color-vermillion)`,style:{"--st-backdrop-accent":`var(--color-vermillion)`}}),z.jsx(V,{label:`accent: var(--color-vermillion); accent-2: var(--color-indigo) (the pair is outside the contrast guarantee)`,style:{"--st-backdrop-accent":`var(--color-vermillion)`,"--st-backdrop-accent-2":`var(--color-indigo)`}})]})]})},W=({label:e,style:t})=>z.jsxs(`figure`,{className:`m-0`,children:[z.jsx(`div`,{className:`st-backdrop st-backdrop--deep p-8 min-h-60`,style:t,children:z.jsxs(h,{className:`max-w-sm`,children:[z.jsx(d,{children:z.jsx(p,{children:`A quiet place to begin`})}),z.jsxs(f,{children:[z.jsx(`p`,{className:`m-0 text-base text-foreground`,children:`Text sits on a Card, not on the backdrop.`}),z.jsx(`p`,{className:`mt-2 mb-0 text-sm text-foreground-muted`,children:`Muted text carries the supporting detail.`})]})]})}),z.jsx(`figcaption`,{className:`mt-2 text-xs font-mono text-foreground-muted`,children:e})]}),G={name:`Deep`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Deep`}),z.jsxs(D,{children:[z.jsx(`code`,{children:`st-backdrop--deep`}),` paints the same mesh with the accent mixed in at 40% instead of about 10%. It still follows light and dark, the active Special and the accent tokens. No text contrast is guaranteed on it, so put text on a Card or another opaque panel.`]}),z.jsxs(`div`,{className:`grid gap-6`,children:[z.jsx(W,{label:`class='st-backdrop st-backdrop--deep'`}),z.jsx(W,{label:`--st-backdrop-accent: var(--color-vermillion)`,style:{"--st-backdrop-accent":`var(--color-vermillion)`}}),z.jsx(W,{label:`--st-backdrop-accent: var(--color-indigo)`,style:{"--st-backdrop-accent":`var(--color-indigo)`}})]})]})},K=[{theme:void 0,name:`White ash`},{theme:`season--spring-early`,name:`Purple clouds`},{theme:`season--spring-late`,name:`Mountain rim`},{theme:`season--summer-early`,name:`Fireflies`},{theme:`season--summer-peak`,name:`Moonlit night`},{theme:`season--autumn-early`,name:`Wild geese`},{theme:`season--autumn-late`,name:`Setting sun`},{theme:`season--winter-early`,name:`Frost`},{theme:`season--winter-deep`,name:`Snow light`}],q={"--schatten-backdrop-season-1":`initial`,"--schatten-backdrop-season-2":`initial`,"--schatten-backdrop-season-3":`initial`,"--schatten-backdrop-season-4":`initial`},J={name:`Vivid`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Vivid backdrop`}),z.jsxs(D,{children:[z.jsx(`code`,{children:`st-backdrop--vivid`}),` gives a region four colors, dark at the top and light at the bottom. The colors follow the seasonal Special: each season has its own palette, after a scene from the opening of `,z.jsx(`em`,{children:`The Pillow Book`}),`. With no season the region is a warm ash gray. Light and dark mode use the same colors.`]}),z.jsx(T,{children:`No text contrast is guaranteed on a vivid region. Put text on a Card or another opaque panel.`}),z.jsx(`div`,{className:`mt-8 grid grid-cols-3 gap-4`,children:K.map(e=>z.jsxs(`figure`,{className:`m-0`,"data-theme":e.theme,style:e.theme?void 0:q,children:[z.jsx(`div`,{className:`st-backdrop st-backdrop--vivid aspect-[3/4]`}),z.jsxs(`figcaption`,{className:`mt-2 text-xs text-foreground-muted`,children:[z.jsx(`span`,{className:`block font-semibold text-foreground`,children:e.name}),z.jsx(`code`,{children:e.theme??`no Special`})]})]},e.name))}),z.jsx(O,{children:`Your own colors`}),z.jsx(T,{children:`Set the four stops, dark to light, to use a palette of your own in every season:`}),z.jsx(k,{children:`.hero {
  --st-backdrop-stop-1: oklch(0.17 0.04 190);
  --st-backdrop-stop-2: oklch(0.42 0.09 185);
  --st-backdrop-stop-3: oklch(0.68 0.13 165);
  --st-backdrop-stop-4: oklch(0.85 0.12 125);
}`})]})},Y={name:`Soft`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Soft backdrop`}),z.jsxs(D,{children:[z.jsx(`code`,{children:`st-backdrop--soft`}),` takes the season's four colors, faint, into the lower part of the region. The top 40% stays the base color, so `,z.jsx(`code`,{children:`--color-foreground`}),` and`,` `,z.jsx(`code`,{children:`--color-foreground-muted`}),` text there keeps AA contrast.`]}),z.jsx(`div`,{className:`mt-8 grid grid-cols-3 gap-4`,children:K.map(e=>z.jsxs(`figure`,{className:`m-0`,"data-theme":e.theme,style:e.theme?void 0:q,children:[z.jsxs(`div`,{className:`st-backdrop st-backdrop--soft aspect-[3/4] p-4`,children:[z.jsx(`p`,{className:`m-0 text-sm font-semibold text-foreground`,children:e.name}),z.jsx(`p`,{className:`m-0 text-xs text-foreground-muted`,children:`Muted text`})]}),z.jsx(`figcaption`,{className:`mt-2 text-xs text-foreground-muted`,children:z.jsx(`code`,{children:e.theme??`no Special`})})]},e.name))})]})},on=({variant:e})=>z.jsx(`div`,{className:`mt-8 grid grid-cols-3 gap-4`,children:K.map(t=>z.jsxs(`figure`,{className:`m-0`,"data-theme":t.theme,style:t.theme?void 0:q,children:[z.jsx(R,{variant:e,defaultPaused:!0,className:`aspect-[4/3] p-4`,children:e===`soft`&&z.jsxs(z.Fragment,{children:[z.jsx(`p`,{className:`m-0 text-sm font-semibold text-foreground`,children:t.name}),z.jsx(`p`,{className:`m-0 text-xs text-foreground-muted`,children:`Muted text`})]})}),z.jsx(`figcaption`,{className:`mt-2 text-xs text-foreground-muted`,children:z.jsx(`code`,{children:t.theme??`no Special`})})]},t.name))}),X={name:`Motion Soft`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Moving soft backdrop`}),z.jsxs(D,{children:[z.jsx(`code`,{children:`<Backdrop variant='soft'>`}),` draws folds that move over`,` `,z.jsx(`code`,{children:`st-backdrop--soft`}),`. These are paused, to show one frame. Put text in the top 40%.`]}),z.jsx(on,{variant:`soft`})]})},Z={name:`Motion Vivid`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Moving vivid backdrop`}),z.jsxs(D,{children:[z.jsx(`code`,{children:`<Backdrop variant='vivid'>`}),` moves the four colors of a vivid region. No text contrast is guaranteed; put text on a Card.`]}),z.jsx(on,{variant:`vivid`})]})},sn=[[`variant`,`'soft'`,`How the season's four colors are laid out: 'soft' or 'vivid'.`],[`duration`,`20`,`Seconds for one loop. Values under 6 are treated as 6.`],[`paused`,`—`,`Stops the motion (controlled). Update it in onPausedChange, or the button does nothing.`],[`defaultPaused`,`false`,`Whether the motion starts stopped (uncontrolled).`],[`onPausedChange`,`—`,`Called with the next value when the button is pressed.`],[`showPauseButton`,`true`,`Shows the button that stops and starts the motion. With false, provide a way to stop it yourself.`],[`labels`,`'Pause background animation' / 'Play background animation'`,`Accessible names of the button: { pause, play }.`]],Q={name:`Motion Playing`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Moving backdrop`}),z.jsx(D,{children:`The motion starts by itself, with a button to stop it. With reduced motion it shows one still frame and no button.`}),z.jsxs(`div`,{className:`grid gap-6`,children:[z.jsx(R,{className:`p-8 min-h-80`,children:z.jsx(B,{})}),z.jsx(R,{variant:`vivid`,duration:32,className:`p-8 min-h-80`,children:z.jsx(h,{className:`max-w-sm`,children:z.jsx(f,{children:z.jsx(`p`,{className:`m-0 text-base text-foreground`,children:`Text sits on a Card.`})})})})]}),z.jsx(O,{children:`Props`}),z.jsx(E,{caption:`Props of the Backdrop component, besides those of a div`,headers:[`Prop`,`Default`,`Meaning`],rows:sn.map(([e,t,n])=>({key:e,cells:[z.jsx(`code`,{children:e},`n`),z.jsx(`code`,{children:t},`d`),n]}))}),z.jsx(O,{children:`Code`}),z.jsx(k,{children:`import { Backdrop } from '@yasmro/schatten/backdrop'
import '@yasmro/schatten/schatten.css'

<Backdrop className="hero">
  <h1>Write it down, calmly</h1>
</Backdrop>

<Backdrop variant="vivid" duration={32}>
  <Card>…</Card>
</Backdrop>`})]})},$={name:`Tokens and Usage`,render:()=>z.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[z.jsx(C,{children:`Backdrop tokens`}),z.jsxs(D,{children:[`The classes `,z.jsx(`code`,{children:`st-backdrop`}),`, `,z.jsx(`code`,{children:`st-backdrop--deep`}),`,`,` `,z.jsx(`code`,{children:`st-backdrop--vivid`}),` and `,z.jsx(`code`,{children:`st-backdrop--soft`}),` and these nine custom properties are the whole public surface. How it is built is in`,` `,z.jsx(`code`,{children:`.claude/rules/css-api.md §Non-component blocks — st-backdrop`}),`.`]}),z.jsx(O,{children:`Custom properties`}),z.jsx(E,{caption:`Backdrop custom properties and their defaults`,headers:[`Property`,`Default`,`Meaning`],rows:nn.map(e=>({key:e.name,cells:[z.jsx(`code`,{children:e.name},`n`),z.jsx(`code`,{children:e.default},`d`),e.note]}))})]})},cn=[`Mesh`,`GrainAndSecondHue`,`Deep`,`Vivid`,`Soft`,`MotionSoft`,`MotionVivid`,`MotionPlaying`,`TokensAndUsage`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Mesh',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop</PageTitle>
      <Lead>
        <code>.st-backdrop</code> is a decorative background for large regions, made with CSS only.
        It is opt-in; no component uses it. It is not the dimming layer behind a Dialog. The React
        component <code>{'<Backdrop>'}</code> adds motion on top of it.
      </Lead>
      <SiteLink path="foundations/backdrop/">Backdrop</SiteLink>
      <Note>
        With no Special active, the ramp is the neutral alabaster scale, so the mesh is nearly
        neutral. Pick a season in the Season toolbar to see the examples take a faint tint of its
        hue. In an app, set <code>data-theme</code> on <code>&lt;html&gt;</code>.
      </Note>

      <SectionTitle>Hero</SectionTitle>
      <Region label="class='st-backdrop'" className="px-8 py-16">
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold text-foreground m-0">Write it down, calmly</h2>
          <p className="mt-3 mb-6 text-base text-foreground-muted">
            A notebook for the work that needs a second look.
          </p>
          <div className="flex gap-3">
            <Button>Start writing</Button>
            <Button variant="secondary">Read the guide</Button>
          </div>
        </div>
      </Region>

      <SectionTitle>Sign-in screen</SectionTitle>
      <Region label="st-backdrop behind a Card" className="flex justify-center px-8 py-12">
        <Card className="w-full max-w-xs">
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <Field label="Email">
                <Input type="email" autoComplete="email" placeholder="you@example.com" />
              </Field>
              <Field label="Password">
                <Input type="password" autoComplete="current-password" />
              </Field>
              <Button>Sign in</Button>
            </div>
          </CardContent>
        </Card>
      </Region>

      <SectionTitle>Empty state</SectionTitle>
      <Region label="st-backdrop around an EmptyState" className="px-8 py-10">
        <EmptyState
          icon={Inbox}
          title="No notes yet"
          description="Notes you write appear here."
          action={<Button>New note</Button>}
        />
      </Region>
    </div>
  ),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Grain and Second Hue',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Grain and second hue</PageTitle>
      <Lead>
        The grain is its own axis: <code>--st-backdrop-grain</code> sets its strength and 0 turns it
        off. One accent gives a one-hue mesh, because <code>--st-backdrop-accent-2</code> follows
        it; pass a second color for a second hue.
      </Lead>

      <div className="grid gap-6">
        <Region label="--st-backdrop-grain: 0" style={{ '--st-backdrop-grain': '0' }} />
        <Region
          label="--st-backdrop-grain: 0.1 (the cap)"
          style={{ '--st-backdrop-grain': '0.1' }}
        />
        <Region
          label="--st-backdrop-accent: var(--color-vermillion)"
          style={{ '--st-backdrop-accent': 'var(--color-vermillion)' }}
        />
        <Region
          label="accent: var(--color-vermillion); accent-2: var(--color-indigo) (the pair is outside the contrast guarantee)"
          style={{
            '--st-backdrop-accent': 'var(--color-vermillion)',
            '--st-backdrop-accent-2': 'var(--color-indigo)',
          }}
        />
      </div>
    </div>
  ),
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Deep',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Deep</PageTitle>
      <Lead>
        <code>st-backdrop--deep</code> paints the same mesh with the accent mixed in at 40% instead
        of about 10%. It still follows light and dark, the active Special and the accent tokens. No
        text contrast is guaranteed on it, so put text on a Card or another opaque panel.
      </Lead>

      <div className="grid gap-6">
        <DeepRegion label="class='st-backdrop st-backdrop--deep'" />
        <DeepRegion
          label="--st-backdrop-accent: var(--color-vermillion)"
          style={{ '--st-backdrop-accent': 'var(--color-vermillion)' }}
        />
        <DeepRegion
          label="--st-backdrop-accent: var(--color-indigo)"
          style={{ '--st-backdrop-accent': 'var(--color-indigo)' }}
        />
      </div>
    </div>
  ),
}`,...G.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Vivid',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Vivid backdrop</PageTitle>
      <Lead>
        <code>st-backdrop--vivid</code> gives a region four colors, dark at the top and light at the
        bottom. The colors follow the seasonal Special: each season has its own palette, after a
        scene from the opening of <em>The Pillow Book</em>. With no season the region is a warm ash
        gray. Light and dark mode use the same colors.
      </Lead>
      <Note>
        No text contrast is guaranteed on a vivid region. Put text on a Card or another opaque
        panel.
      </Note>

      <div className="mt-8 grid grid-cols-3 gap-4">
        {VIVID_SCENES.map((scene) => (
          <figure
            key={scene.name}
            className="m-0"
            data-theme={scene.theme}
            style={scene.theme ? undefined : NO_SEASON}
          >
            <div className="st-backdrop st-backdrop--vivid aspect-[3/4]" />
            <figcaption className="mt-2 text-xs text-foreground-muted">
              <span className="block font-semibold text-foreground">{scene.name}</span>
              <code>{scene.theme ?? 'no Special'}</code>
            </figcaption>
          </figure>
        ))}
      </div>

      <SectionTitle>Your own colors</SectionTitle>
      <Note>Set the four stops, dark to light, to use a palette of your own in every season:</Note>
      <CodeBlock>{\`.hero {
  --st-backdrop-stop-1: oklch(0.17 0.04 190);
  --st-backdrop-stop-2: oklch(0.42 0.09 185);
  --st-backdrop-stop-3: oklch(0.68 0.13 165);
  --st-backdrop-stop-4: oklch(0.85 0.12 125);
}\`}</CodeBlock>
    </div>
  ),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Soft',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Soft backdrop</PageTitle>
      <Lead>
        <code>st-backdrop--soft</code> takes the season's four colors, faint, into the lower part of
        the region. The top 40% stays the base color, so <code>--color-foreground</code> and{' '}
        <code>--color-foreground-muted</code> text there keeps AA contrast.
      </Lead>
      <div className="mt-8 grid grid-cols-3 gap-4">
        {VIVID_SCENES.map((scene) => (
          <figure
            key={scene.name}
            className="m-0"
            data-theme={scene.theme}
            style={scene.theme ? undefined : NO_SEASON}
          >
            <div className="st-backdrop st-backdrop--soft aspect-[3/4] p-4">
              <p className="m-0 text-sm font-semibold text-foreground">{scene.name}</p>
              <p className="m-0 text-xs text-foreground-muted">Muted text</p>
            </div>
            <figcaption className="mt-2 text-xs text-foreground-muted">
              <code>{scene.theme ?? 'no Special'}</code>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Motion Soft',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Moving soft backdrop</PageTitle>
      <Lead>
        <code>{"<Backdrop variant='soft'>"}</code> draws folds that move over{' '}
        <code>st-backdrop--soft</code>. These are paused, to show one frame. Put text in the top
        40%.
      </Lead>
      <MotionScenes variant="soft" />
    </div>
  ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Motion Vivid',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Moving vivid backdrop</PageTitle>
      <Lead>
        <code>{"<Backdrop variant='vivid'>"}</code> moves the four colors of a vivid region. No text
        contrast is guaranteed; put text on a Card.
      </Lead>
      <MotionScenes variant="vivid" />
    </div>
  ),
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Motion Playing',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Moving backdrop</PageTitle>
      <Lead>
        The motion starts by itself, with a button to stop it. With reduced motion it shows one
        still frame and no button.
      </Lead>
      <div className="grid gap-6">
        <Backdrop className="p-8 min-h-80">
          <RegionText />
        </Backdrop>
        <Backdrop variant="vivid" duration={32} className="p-8 min-h-80">
          <Card className="max-w-sm">
            <CardContent>
              <p className="m-0 text-base text-foreground">Text sits on a Card.</p>
            </CardContent>
          </Card>
        </Backdrop>
      </div>
      <SectionTitle>Props</SectionTitle>
      <DocsTable
        caption="Props of the Backdrop component, besides those of a div"
        headers={['Prop', 'Default', 'Meaning']}
        rows={MOTION_PROPS.map(([name, value, meaning]) => ({
          key: name,
          cells: [<code key="n">{name}</code>, <code key="d">{value}</code>, meaning],
        }))}
      />
      <SectionTitle>Code</SectionTitle>
      <CodeBlock>{\`import { Backdrop } from '@yasmro/schatten/backdrop'
import '@yasmro/schatten/schatten.css'

<Backdrop className="hero">
  <h1>Write it down, calmly</h1>
</Backdrop>

<Backdrop variant="vivid" duration={32}>
  <Card>…</Card>
</Backdrop>\`}</CodeBlock>
    </div>
  ),
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Tokens and Usage',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Backdrop tokens</PageTitle>
      <Lead>
        The classes <code>st-backdrop</code>, <code>st-backdrop--deep</code>,{' '}
        <code>st-backdrop--vivid</code> and <code>st-backdrop--soft</code> and these nine custom
        properties are the whole public surface. How it is built is in{' '}
        <code>.claude/rules/css-api.md §Non-component blocks — st-backdrop</code>.
      </Lead>

      <SectionTitle>Custom properties</SectionTitle>
      <DocsTable
        caption="Backdrop custom properties and their defaults"
        headers={['Property', 'Default', 'Meaning']}
        rows={BACKDROP_TOKENS.map((t) => ({
          key: t.name,
          cells: [<code key="n">{t.name}</code>, <code key="d">{t.default}</code>, t.note],
        }))}
      />
    </div>
  ),
}`,...$.parameters?.docs?.source}}}})))()}ln();export{G as Deep,U as GrainAndSecondHue,H as Mesh,Q as MotionPlaying,X as MotionSoft,Z as MotionVivid,Y as Soft,$ as TokensAndUsage,J as Vivid,cn as __namedExportsOrder,an as default};