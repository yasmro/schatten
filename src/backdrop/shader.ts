/*
 * The fragment shader of `<Backdrop>` and the numbers it is built from (#878).
 *
 * The colours are not here: `backdrop.css` derives them from the season's four
 * stops, so the static background and the moving one use one recipe. These
 * constants are read by `backdrop.contrast.test.ts` to check the text contrast
 * of the soft variant, so change them here and nowhere else.
 */

/** How deep the folds are (0 to 1). */
export const FOLD_AMOUNT = 0.7
/** How strongly the coordinates are bent. */
export const WARP = 1
/** Phase of the one frame drawn while the motion is off. */
export const STILL_PHASE = 0.9

/**
 * Soft variant: the colour fades in between these two heights, measured from
 * the bottom (0) to the top (1), and is full below the first. Above the second
 * there is only the base colour. Moving them changes how far down text keeps
 * AA contrast (decision 11 in docs/decisions/2026-12-backdrop-motion.md).
 */
export const SOFT_FADE_FULL = 0.2
export const SOFT_FADE_NONE = 0.63
/** How far the fade edge waves up and down. */
export const SOFT_WOBBLE = 0.07
/** The strongest the colour gets over the base. */
export const SOFT_WEIGHT = Math.min(1, FOLD_AMOUNT * 1.2)

const float = (value: number) => (Number.isInteger(value) ? `${value}.` : String(value))

export const VERTEX_SHADER = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'

/*
 * Uniforms: `r` canvas size, `t` phase (0 to 2π), `soft` 1 or 0, `c` the four
 * vivid stops and `k` the five soft colours, all colours in OKLab. Every motion
 * uses a whole multiple of `t`, so one loop ends where it began.
 */
export const FRAGMENT_SHADER = `precision highp float;
uniform vec2 r;uniform float t,soft;uniform vec3 c[4],k[5];
vec2 bend(vec2 p){
  p+=${float(WARP)}*.34*sin(p.yx*vec2(2.1,1.7)+vec2(t,1.3-t));
  p+=${float(WARP)}*.22*sin(p.yx*vec2(3.3,2.6)+vec2(2.4-t,t+.6));
  p+=${float(WARP)}*.10*sin(p.yx*vec2(5.2,4.4)+vec2(t+4.,2.*t));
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
    float h=uv.y+${float(SOFT_WOBBLE)}*sin(q.x*2.+t);
    o=mix(k[0],o,${float(SOFT_WEIGHT)}*(1.-smoothstep(${float(SOFT_FADE_FULL)},${float(SOFT_FADE_NONE)},h)));
  }else{
    // Dark at the top to light at the bottom, pushed around by the folds.
    float d=1.-uv.y;
    float g=d*.92+${float(FOLD_AMOUNT)}*smoothstep(.12,.6,d)*(.62*(body-.5)+.26*(core-.5));
    g=clamp(g,0.,1.);
    o=mix(c[0],c[1],smoothstep(0.,.38,g));
    o=mix(o,c[2],smoothstep(.3,.7,g));
    o=mix(o,c[3],smoothstep(.62,1.,g));
  }
  gl_FragColor=vec4(srgb(o)+(hash(gl_FragCoord.xy)-.5)/255.*1.5,1.);}`
