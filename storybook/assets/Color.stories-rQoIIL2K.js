import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n}from"./iframe-B7ydbUMT.js";import{a,c,l,r,s,u}from"./docs-ui-BuiZRLkD.js";import{n as i,t}from"./seasonal-display-DZBcFI2J.js";var o,d,f,p,m,h,g;function _(){return(_=e((()=>{u(),i(),o=n(),d={title:`Tokens/Color`,parameters:{layout:`fullscreen`}},f=({name:e,description:n,className:a,style:c})=>o.jsxs(`div`,{className:`flex items-center gap-4 py-3 border-b border-border last:border-b-0`,children:[o.jsx(`div`,{className:`w-10 h-10 rounded-lg shrink-0 ${a??``}`,style:c}),o.jsxs(`div`,{children:[o.jsx(`p`,{className:`text-sm font-medium text-foreground font-mono`,children:e}),o.jsx(`p`,{className:`text-xs text-foreground-muted`,children:n})]})]}),p=({shades:e})=>o.jsx(`div`,{className:`flex gap-1`,children:e.map(e=>o.jsxs(`div`,{className:`flex flex-col items-center gap-1`,children:[o.jsx(`div`,{className:`w-12 h-12 rounded-lg ${e.className??``}`,style:e.style}),o.jsx(`span`,{className:`text-[10px] text-foreground-muted font-mono`,children:e.level})]},e.level))}),m=[{level:`50`,className:`bg-theme-50`},{level:`100`,className:`bg-theme-100`},{level:`200`,className:`bg-theme-200`},{level:`300`,className:`bg-theme-300`},{level:`400`,className:`bg-theme-400`},{level:`500`,className:`bg-theme-500`},{level:`600`,className:`bg-theme-600`},{level:`700`,className:`bg-theme-700`},{level:`800`,className:`bg-theme-800`},{level:`900`,className:`bg-theme-900`},{level:`950`,className:`bg-theme-950`}],h={name:`Colors`,parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}},render:()=>o.jsxs(`div`,{className:`max-w-3xl mx-auto px-8 py-12`,children:[o.jsx(a,{children:`Colors`}),o.jsx(r,{children:`Every semantic token, the contrast audit of the state tokens, and the primitive scales. Toggle the Storybook theme to check both Modes.`}),o.jsx(c,{path:`foundations/color/`,children:`Color`}),o.jsx(s,{children:`Semantic Colors`}),o.jsx(`p`,{className:`text-sm text-foreground-muted mb-3`,children:`These tokens are used in components. They automatically adapt to light/dark mode.`}),o.jsx(l,{children:`Surfaces & Foreground`}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`background`,description:`Page background`,className:`bg-background border border-border`}),o.jsx(f,{name:`surface`,description:`Card and container surfaces`,className:`bg-surface border border-border`}),o.jsx(f,{name:`surface-hover`,description:`Hover state for surfaces`,className:`bg-surface-hover border border-border`}),o.jsx(f,{name:`foreground`,description:`Primary text color`,className:`bg-foreground`}),o.jsx(f,{name:`foreground-muted`,description:`Secondary / helper text — ≥ 4.5:1 on background and surface; 3.98:1 on surface-hover in dark mode`,className:`bg-foreground-muted`}),o.jsx(f,{name:`foreground-subtle`,description:`Tertiary text — faint; large / incidental text only (AA large-text 3:1, below 4.5:1 for small text by design)`,className:`bg-foreground-subtle`})]}),o.jsx(l,{children:`Inverted Foreground`}),o.jsx(`p`,{className:`text-sm text-foreground-muted mb-3`,children:`For text placed on saturated / dark-background containers (solid Toast or Callout, primary fills, …). Mirrors the foreground hierarchy.`}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`inverted-foreground`,description:`Primary text on saturated surface`,className:`bg-inverted-foreground border border-border`}),o.jsx(f,{name:`inverted-foreground-muted`,description:`Secondary / helper text on saturated surface`,className:`bg-inverted-foreground-muted border border-border`}),o.jsx(f,{name:`inverted-foreground-subtle`,description:`Tertiary text on saturated surface`,className:`bg-inverted-foreground-subtle border border-border`})]}),o.jsx(l,{children:`Solid (Filled Components)`}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`solid`,description:`Filled component background (e.g. primary button)`,className:`bg-solid`}),o.jsx(f,{name:`solid-hover`,description:`Hover state for filled components`,className:`bg-solid-hover`}),o.jsx(f,{name:`solid-foreground`,description:`Text on filled components`,className:`bg-solid-foreground border border-border`}),o.jsx(f,{name:`solid-foreground-hover`,description:`Text on filled components, on hover`,className:`bg-solid-foreground-hover border border-border`})]}),o.jsx(l,{children:`Destructive`}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`destructive`,description:`Destructive actions`,className:`bg-destructive`}),o.jsx(f,{name:`destructive-hover`,description:`Hover state for destructive`,className:`bg-destructive-hover`}),o.jsx(f,{name:`destructive-foreground`,description:`Text on destructive`,className:`bg-destructive-foreground border border-border`}),o.jsx(f,{name:`destructive-subtle`,description:`Subtle background for destructive`,className:`bg-destructive-subtle border border-border`}),o.jsx(f,{name:`destructive-emphasis`,description:`Readable colored text on subtle/light surfaces`,className:`bg-destructive-emphasis`})]}),o.jsx(l,{children:`Brand`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`The two Schatten brand colors exposed as semantic tokens. Unlike state tokens, these name the `,o.jsx(`em`,{children:`color itself`}),` (朱 vermillion / 藍 indigo) rather than a meaning — reach for them for deliberate brand emphasis. The `,o.jsx(`code`,{children:`-foreground`}),` pair is the readable on-color text.`]}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`vermillion`,description:`Brand color — 朱 (vermillion)`,className:`bg-vermillion`}),o.jsx(f,{name:`vermillion-foreground`,description:`Text on vermillion`,className:`bg-vermillion-foreground border border-border`}),o.jsx(f,{name:`indigo`,description:`Brand color — 藍 (indigo)`,className:`bg-indigo`}),o.jsx(f,{name:`indigo-foreground`,description:`Text on indigo`,className:`bg-indigo-foreground border border-border`})]}),o.jsx(l,{children:`Border & Ring`}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`border`,description:`Default border for dividers`,className:`bg-border`}),o.jsx(f,{name:`border-strong`,description:`Strong border (e.g. secondary button)`,className:`bg-border-strong`}),o.jsx(f,{name:`ring`,description:`Focus ring color`,className:`bg-ring`}),o.jsx(f,{name:`ring-offset`,description:`Gap between a control and its focus ring`,className:`bg-ring-offset border border-border`})]}),o.jsx(l,{children:`State Tokens`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Each state provides five tokens — `,o.jsx(`code`,{children:`base`}),` (main color, used for fills / borders / icons), `,o.jsx(`code`,{children:`hover`}),` (interactive sibling), `,o.jsx(`code`,{children:`foreground`}),` (text on the solid base), `,o.jsx(`code`,{children:`subtle`}),` (faint tinted background) and `,o.jsx(`code`,{children:`emphasis`}),` (the readable colored `,o.jsx(`em`,{children:`text`}),` rung — `,o.jsx(`code`,{children:`-700`}),` in light, `,o.jsx(`code`,{children:`-400`}),` in dark — for colored text on a `,o.jsx(`code`,{children:`subtle`}),` or light surface). `,o.jsx(`code`,{children:`emphasis`}),` exists because `,o.jsx(`code`,{children:`base`}),` as text lands just under WCAG AA small-text 4.5:1; it clears AA without darkening the fill (#344 Phase B).`]}),o.jsx(l,{children:`Error`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Form validation and error notifications. Shares the `,o.jsx(`code`,{children:`red`}),` primitive with`,` `,o.jsx(`code`,{children:`destructive`}),`, but is semantically distinct.`]}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`error`,description:`Error base color`,className:`bg-error`}),o.jsx(f,{name:`error-hover`,description:`Hover state for error`,className:`bg-error-hover`}),o.jsx(f,{name:`error-foreground`,description:`Text on error base`,className:`bg-error-foreground border border-border`}),o.jsx(f,{name:`error-subtle`,description:`Subtle background for error states`,className:`bg-error-subtle border border-border`}),o.jsx(f,{name:`error-emphasis`,description:`Readable colored text on subtle/light surfaces`,className:`bg-error-emphasis`})]}),o.jsx(l,{children:`Success`}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`success`,description:`Success base color`,className:`bg-success`}),o.jsx(f,{name:`success-hover`,description:`Hover state for success`,className:`bg-success-hover`}),o.jsx(f,{name:`success-foreground`,description:`Text on success base`,className:`bg-success-foreground border border-border`}),o.jsx(f,{name:`success-subtle`,description:`Subtle background for success states`,className:`bg-success-subtle border border-border`}),o.jsx(f,{name:`success-emphasis`,description:`Readable colored text on subtle/light surfaces`,className:`bg-success-emphasis`})]}),o.jsx(l,{children:`Warning`}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`warning`,description:`Warning base color`,className:`bg-warning`}),o.jsx(f,{name:`warning-hover`,description:`Hover state for warning`,className:`bg-warning-hover`}),o.jsx(f,{name:`warning-foreground`,description:`Text on warning base`,className:`bg-warning-foreground border border-border`}),o.jsx(f,{name:`warning-subtle`,description:`Subtle background for warning states`,className:`bg-warning-subtle border border-border`}),o.jsx(f,{name:`warning-emphasis`,description:`Readable colored text on subtle/light surfaces`,className:`bg-warning-emphasis`})]}),o.jsx(l,{children:`Info`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Informational notifications. References blue directly so themes that retune the`,` `,o.jsx(`code`,{children:`theme`}),` scale do not affect info.`]}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`info`,description:`Info base color`,className:`bg-info`}),o.jsx(f,{name:`info-hover`,description:`Hover state for info`,className:`bg-info-hover`}),o.jsx(f,{name:`info-foreground`,description:`Text on info base`,className:`bg-info-foreground border border-border`}),o.jsx(f,{name:`info-subtle`,description:`Subtle background for info states`,className:`bg-info-subtle border border-border`}),o.jsx(f,{name:`info-emphasis`,description:`Readable colored text on subtle/light surfaces`,className:`bg-info-emphasis`})]}),o.jsx(l,{children:`Non-Interactive States`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Form controls that cannot be acted on (`,o.jsx(`code`,{children:`disabled`}),`) or are display-only (`,o.jsx(`code`,{children:`readOnly`}),`) consume these tokens. They are not state tokens in the`,` `,o.jsx(`code`,{children:`error`}),`/`,o.jsx(`code`,{children:`success`}),`/… sense — there is no `,o.jsx(`code`,{children:`hover`}),` slot.`]}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`surface-disabled`,description:`Background for disabled controls — cool, muted`,className:`bg-surface-disabled border border-border`}),o.jsx(f,{name:`foreground-disabled`,description:`Text/icon color for disabled controls`,className:`bg-foreground-disabled`}),o.jsx(f,{name:`border-disabled`,description:`Border for disabled controls`,className:`bg-border-disabled`}),o.jsx(f,{name:`surface-readonly`,description:`Background for readOnly controls — warm, static`,className:`bg-surface-readonly border border-border`}),o.jsx(f,{name:`border-readonly`,description:`Border for readOnly controls`,className:`bg-border-readonly`})]}),o.jsx(l,{children:`Disabled vs ReadOnly (a11y audit)`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Side-by-side preview of how the two non-interactive treatments look. `,o.jsx(`code`,{children:`disabled`}),` `,`uses a cool muted palette to convey "not usable"; `,o.jsx(`code`,{children:`readOnly`}),` uses a warm subtle palette to convey "value is informational, but the control is static". Verify both modes.`]}),o.jsxs(`div`,{className:`flex flex-col gap-2`,children:[o.jsxs(`div`,{className:`flex items-center gap-3 rounded-lg border border-border-disabled bg-surface-disabled px-4 py-3 text-foreground-disabled`,children:[o.jsx(`span`,{className:`font-mono text-xs opacity-70`,children:`disabled`}),o.jsx(`span`,{className:`text-sm font-medium`,children:`The quick brown fox jumps over the lazy dog`})]}),o.jsxs(`div`,{className:`flex items-center gap-3 rounded-lg border border-border-readonly bg-surface-readonly px-4 py-3 text-foreground`,children:[o.jsx(`span`,{className:`font-mono text-xs opacity-70`,children:`readOnly`}),o.jsx(`span`,{className:`text-sm font-medium`,children:`The quick brown fox jumps over the lazy dog`})]})]}),o.jsx(l,{children:`Filled Treatments (a11y audit)`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Each row shows a state's `,o.jsx(`code`,{children:`bg-X`}),` with `,o.jsx(`code`,{children:`text-X-foreground`}),` — the solid treatment of Badge, Callout and Toast, and the destructive Button. Text on`,` `,o.jsx(`code`,{children:`success`}),` and `,o.jsx(`code`,{children:`info`}),` is below 4.5:1 in light mode (4.26 and 4.44).`]}),o.jsx(`div`,{className:`flex flex-col gap-2`,children:[{name:`destructive`,bg:`bg-destructive`,fg:`text-destructive-foreground`},{name:`error`,bg:`bg-error`,fg:`text-error-foreground`},{name:`success`,bg:`bg-success`,fg:`text-success-foreground`},{name:`warning`,bg:`bg-warning`,fg:`text-warning-foreground`},{name:`info`,bg:`bg-info`,fg:`text-info-foreground`}].map(e=>o.jsxs(`div`,{className:`flex items-center gap-3 rounded-lg px-4 py-3 ${e.bg} ${e.fg}`,children:[o.jsx(`span`,{className:`font-mono text-xs opacity-70`,children:e.name}),o.jsx(`span`,{className:`text-sm font-medium`,children:`The quick brown fox jumps over the lazy dog`})]},e.name))}),o.jsx(l,{children:`Subtle Treatments (a11y audit)`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Each row shows a state's `,o.jsx(`code`,{children:`bg-X-subtle`}),` with `,o.jsx(`code`,{children:`text-X-emphasis`}),` — the subtle treatment of Badge, Callout and Toast. Every pair clears 4.5:1 in both Modes.`]}),o.jsx(`div`,{className:`flex flex-col gap-2`,children:[{name:`destructive`,bg:`bg-destructive-subtle`,fg:`text-destructive-emphasis`},{name:`error`,bg:`bg-error-subtle`,fg:`text-error-emphasis`},{name:`success`,bg:`bg-success-subtle`,fg:`text-success-emphasis`},{name:`warning`,bg:`bg-warning-subtle`,fg:`text-warning-emphasis`},{name:`info`,bg:`bg-info-subtle`,fg:`text-info-emphasis`}].map(e=>o.jsxs(`div`,{className:`flex items-center gap-3 rounded-lg border border-border px-4 py-3 ${e.bg} ${e.fg}`,children:[o.jsx(`span`,{className:`font-mono text-xs opacity-70`,children:e.name}),o.jsx(`span`,{className:`text-sm font-medium`,children:`The quick brown fox jumps over the lazy dog`})]},e.name))}),o.jsx(s,{children:`Primitive Palette`}),o.jsx(`p`,{className:`text-sm text-foreground-muted mb-3`,children:`Core brand colors inspired by Japanese calligraphy. These are fixed values that do not change between light and dark mode. Components should use semantic tokens above instead.`}),o.jsx(l,{children:`Ink & Paper`}),o.jsxs(`div`,{className:`border border-border rounded-xl px-5`,children:[o.jsx(f,{name:`--ink-black`,description:`sumi-900 — darkest ink tone`,style:{backgroundColor:`var(--ink-black)`}}),o.jsx(f,{name:`--ink-dark`,description:`sumi-700 — second darkest ink tone`,style:{backgroundColor:`var(--ink-dark)`}}),o.jsx(f,{name:`--ink-medium`,description:`sumi-600 — backs foreground-muted (secondary text)`,style:{backgroundColor:`var(--ink-medium)`}}),o.jsx(f,{name:`--ink-faint`,description:`sumi-500 — backs foreground-subtle (tertiary text)`,style:{backgroundColor:`var(--ink-faint)`}}),o.jsx(f,{name:`--ink-light`,description:`sumi-400 — light ink tone`,style:{backgroundColor:`var(--ink-light)`}}),o.jsx(f,{name:`--ink-subtle`,description:`sumi-300 — faintest ink; no text color uses it, because it is too light for AA`,style:{backgroundColor:`var(--ink-subtle)`}}),o.jsx(f,{name:`--paper-white`,description:`oklch(0.985 0 0) — Lightest paper`,style:{backgroundColor:`var(--paper-white)`,border:`1px solid var(--color-border)`}}),o.jsx(f,{name:`--paper-warm`,description:`oklch(0.965 0.005 70) — Warm paper`,style:{backgroundColor:`var(--paper-warm)`,border:`1px solid var(--color-border)`}}),o.jsx(f,{name:`--paper-cream`,description:`oklch(0.947 0.007 70) — Cream paper`,style:{backgroundColor:`var(--paper-cream)`,border:`1px solid var(--color-border)`}})]}),o.jsx(s,{children:`Color Scales`}),o.jsx(l,{children:`Theme`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Theme color scale mapped from semantic tokens. The default ramp is the neutral alabaster scale — with no Special active the expressive layer rests at the neutral ink look; seasonal themes override this entire scale via the `,o.jsx(`code`,{children:`data-theme`}),` attribute. The solid family (`,o.jsx(`code`,{children:`--color-solid*`}),`) consumes rungs of this ramp, so an active Special recolors every solid surface (Button primary, Badge/Callout/Toast neutral × solid).`]}),o.jsx(p,{shades:m}),o.jsx(l,{children:`Gray`}),o.jsx(`p`,{className:`text-sm text-foreground-muted mb-3`,children:`Neutral gray scale defined in OKLCH for perceptually uniform steps.`}),o.jsx(p,{shades:[{level:`50`,className:`bg-gray-50`},{level:`100`,className:`bg-gray-100`},{level:`200`,className:`bg-gray-200`},{level:`300`,className:`bg-gray-300`},{level:`400`,className:`bg-gray-400`},{level:`500`,className:`bg-gray-500`},{level:`600`,className:`bg-gray-600`},{level:`700`,className:`bg-gray-700`},{level:`800`,className:`bg-gray-800`},{level:`900`,className:`bg-gray-900`},{level:`950`,className:`bg-gray-950`}]}),o.jsx(l,{children:`Sumi (墨)`}),o.jsx(`p`,{className:`text-sm text-foreground-muted mb-3`,children:`Ink-tinted neutral scale with a subtle blue undertone, inspired by traditional sumi ink.`}),o.jsx(p,{shades:[{level:`50`,className:`bg-sumi-50`},{level:`100`,className:`bg-sumi-100`},{level:`200`,className:`bg-sumi-200`},{level:`300`,className:`bg-sumi-300`},{level:`400`,className:`bg-sumi-400`},{level:`500`,className:`bg-sumi-500`},{level:`600`,className:`bg-sumi-600`},{level:`700`,className:`bg-sumi-700`},{level:`800`,className:`bg-sumi-800`},{level:`900`,className:`bg-sumi-900`},{level:`950`,className:`bg-sumi-950`}]}),o.jsx(l,{children:`Blue`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Pinned primitive behind the `,o.jsx(`code`,{children:`info`}),` state tokens — independent of the Theme scale, so Specials can never drift its meaning.`]}),o.jsx(p,{shades:[{level:`50`,className:`bg-blue-50`},{level:`100`,className:`bg-blue-100`},{level:`200`,className:`bg-blue-200`},{level:`300`,className:`bg-blue-300`},{level:`400`,className:`bg-blue-400`},{level:`500`,className:`bg-blue-500`},{level:`600`,className:`bg-blue-600`},{level:`700`,className:`bg-blue-700`},{level:`800`,className:`bg-blue-800`},{level:`900`,className:`bg-blue-900`},{level:`950`,className:`bg-blue-950`}]}),o.jsx(l,{children:`Vermillion (朱)`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Traditional Japanese 真朱 (hue 30) — the primary Schatten brand color, surfaced at the semantic layer as `,o.jsx(`code`,{children:`--color-vermillion`}),`. The vivid brand anchor is`,` `,o.jsx(`code`,{children:`-500`}),` (≈ `,o.jsx(`code`,{children:`#ed3726`}),`); the displayed solid surface (`,o.jsx(`code`,{children:`--color-vermillion`}),`) uses `,o.jsx(`code`,{children:`-600`}),` in light / `,o.jsx(`code`,{children:`-400`}),` in dark, which are the AA-safe shades — `,o.jsx(`code`,{children:`#E73121`}),` itself sits in an AA dead zone, so the brand reference color is not used directly as a solid surface.`]}),o.jsx(p,{shades:[{level:`50`,className:`bg-vermillion-50`},{level:`100`,className:`bg-vermillion-100`},{level:`200`,className:`bg-vermillion-200`},{level:`300`,className:`bg-vermillion-300`},{level:`400`,className:`bg-vermillion-400`},{level:`500`,className:`bg-vermillion-500`},{level:`600`,className:`bg-vermillion-600`},{level:`700`,className:`bg-vermillion-700`},{level:`800`,className:`bg-vermillion-800`},{level:`900`,className:`bg-vermillion-900`},{level:`950`,className:`bg-vermillion-950`}]}),o.jsx(l,{children:`Indigo (藍)`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Traditional Japanese indigo, the second brand color alongside vermillion. Deeper and more saturated than the `,o.jsx(`code`,{children:`blue`}),` scale, which stays pinned to the lighter`,` `,o.jsx(`code`,{children:`info`}),` semantic.`]}),o.jsx(p,{shades:[{level:`50`,className:`bg-indigo-50`},{level:`100`,className:`bg-indigo-100`},{level:`200`,className:`bg-indigo-200`},{level:`300`,className:`bg-indigo-300`},{level:`400`,className:`bg-indigo-400`},{level:`500`,className:`bg-indigo-500`},{level:`600`,className:`bg-indigo-600`},{level:`700`,className:`bg-indigo-700`},{level:`800`,className:`bg-indigo-800`},{level:`900`,className:`bg-indigo-900`},{level:`950`,className:`bg-indigo-950`}]}),o.jsx(l,{children:`Red`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-3`,children:[`Danger scale (hue 22) — backs the `,o.jsx(`code`,{children:`error`}),` and `,o.jsx(`code`,{children:`destructive`}),` semantics. A separate primitive from brand `,o.jsx(`code`,{children:`vermillion`}),` so the two can be retuned independently; #239 concluded danger red stays put while #322 retuned brand 朱 toward 真朱 (hue 30), so the scales now hold intentionally different values.`]}),o.jsx(p,{shades:[{level:`50`,className:`bg-red-50`},{level:`100`,className:`bg-red-100`},{level:`200`,className:`bg-red-200`},{level:`300`,className:`bg-red-300`},{level:`400`,className:`bg-red-400`},{level:`500`,className:`bg-red-500`},{level:`600`,className:`bg-red-600`},{level:`700`,className:`bg-red-700`},{level:`800`,className:`bg-red-800`},{level:`900`,className:`bg-red-900`},{level:`950`,className:`bg-red-950`}]}),o.jsx(l,{children:`Green`}),o.jsx(p,{shades:[{level:`50`,className:`bg-green-50`},{level:`100`,className:`bg-green-100`},{level:`200`,className:`bg-green-200`},{level:`300`,className:`bg-green-300`},{level:`400`,className:`bg-green-400`},{level:`500`,className:`bg-green-500`},{level:`600`,className:`bg-green-600`},{level:`700`,className:`bg-green-700`},{level:`800`,className:`bg-green-800`},{level:`900`,className:`bg-green-900`},{level:`950`,className:`bg-green-950`}]}),o.jsx(l,{children:`Yellow`}),o.jsx(p,{shades:[{level:`50`,className:`bg-yellow-50`},{level:`100`,className:`bg-yellow-100`},{level:`200`,className:`bg-yellow-200`},{level:`300`,className:`bg-yellow-300`},{level:`400`,className:`bg-yellow-400`},{level:`500`,className:`bg-yellow-500`},{level:`600`,className:`bg-yellow-600`},{level:`700`,className:`bg-yellow-700`},{level:`800`,className:`bg-yellow-800`},{level:`900`,className:`bg-yellow-900`},{level:`950`,className:`bg-yellow-950`}]}),o.jsx(l,{children:`Amber`}),o.jsx(p,{shades:[{level:`50`,className:`bg-amber-50`},{level:`100`,className:`bg-amber-100`},{level:`200`,className:`bg-amber-200`},{level:`300`,className:`bg-amber-300`},{level:`400`,className:`bg-amber-400`},{level:`500`,className:`bg-amber-500`},{level:`600`,className:`bg-amber-600`},{level:`700`,className:`bg-amber-700`},{level:`800`,className:`bg-amber-800`},{level:`900`,className:`bg-amber-900`},{level:`950`,className:`bg-amber-950`}]}),o.jsx(l,{children:`Purple`}),o.jsx(p,{shades:[{level:`50`,className:`bg-purple-50`},{level:`100`,className:`bg-purple-100`},{level:`200`,className:`bg-purple-200`},{level:`300`,className:`bg-purple-300`},{level:`400`,className:`bg-purple-400`},{level:`500`,className:`bg-purple-500`},{level:`600`,className:`bg-purple-600`},{level:`700`,className:`bg-purple-700`},{level:`800`,className:`bg-purple-800`},{level:`900`,className:`bg-purple-900`},{level:`950`,className:`bg-purple-950`}]}),o.jsx(s,{children:`Seasonal themes`}),o.jsxs(`p`,{className:`text-sm text-foreground-muted mb-4`,children:[`The ramp each `,o.jsx(`code`,{children:`data-theme`}),` value puts in `,o.jsx(`code`,{children:`--color-theme-*`}),`, read from`,` `,o.jsx(`code`,{children:`src/themes/seasonal/themes.css`}),`.`]}),o.jsx(`div`,{className:`flex flex-col gap-5`,children:t.map(e=>o.jsxs(`div`,{"data-theme":e.id,children:[o.jsxs(`p`,{className:`text-sm font-medium text-foreground mb-1`,children:[e.label,` `,o.jsxs(`span`,{className:`text-foreground-muted`,children:[`(`,e.id,`)`]})]}),o.jsx(p,{shades:m})]},e.id))})]})},g=[`Colors`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Colors',
  parameters: {
    // This page IS the contrast-audit surface: the "Solid / Subtle Treatments
    // (a11y audit)" and disabled/readOnly sections deliberately render every
    // treatment, including the documented intentional exceptions (solid
    // trilemma, inverted-on-saturated, disabled tier — #344 / #346). axe
    // flagging those rows here is expected; real regressions are caught by
    // the component-level a11y suite, which is blocking.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Colors</PageTitle>
      <Lead>
        Every semantic token, the contrast audit of the state tokens, and the primitive scales.
        Toggle the Storybook theme to check both Modes.
      </Lead>
      <SiteLink path="foundations/color/">Color</SiteLink>

      <SectionTitle>Semantic Colors</SectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        These tokens are used in components. They automatically adapt to light/dark mode.
      </p>

      <SubsectionTitle>Surfaces &amp; Foreground</SubsectionTitle>
      <div className="border border-border rounded-xl px-5">
        <ColorRow
          name="background"
          description="Page background"
          className="bg-background border border-border"
        />
        <ColorRow
          name="surface"
          description="Card and container surfaces"
          className="bg-surface border border-border"
        />
        <ColorRow
          name="surface-hover"
          description="Hover state for surfaces"
          className="bg-surface-hover border border-border"
        />
        <ColorRow name="foreground" description="Primary text color" className="bg-foreground" />
        <ColorRow
          name="foreground-muted"
          description="Secondary / helper text — ≥ 4.5:1 on background and surface; 3.98:1 on surface-hover in dark mode"
          className="bg-foreground-muted"
        />
        <ColorRow
          name="foreground-subtle"
          description="Tertiary text — faint; large / incidental text only (AA large-text 3:1, below 4.5:1 for small text by design)"
          className="bg-foreground-subtle"
        />
      </div>

      <SubsectionTitle>Inverted Foreground</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        For text placed on saturated / dark-background containers (solid Toast or Callout, primary
        fills, …). Mirrors the foreground hierarchy.
      </p>
      <div className="border border-border rounded-xl px-5">
        <ColorRow
          name="inverted-foreground"
          description="Primary text on saturated surface"
          className="bg-inverted-foreground border border-border"
        />
        <ColorRow
          name="inverted-foreground-muted"
          description="Secondary / helper text on saturated surface"
          className="bg-inverted-foreground-muted border border-border"
        />
        <ColorRow
          name="inverted-foreground-subtle"
          description="Tertiary text on saturated surface"
          className="bg-inverted-foreground-subtle border border-border"
        />
      </div>

      <SubsectionTitle>Solid (Filled Components)</SubsectionTitle>
      <div className="border border-border rounded-xl px-5">
        <ColorRow
          name="solid"
          description="Filled component background (e.g. primary button)"
          className="bg-solid"
        />
        <ColorRow
          name="solid-hover"
          description="Hover state for filled components"
          className="bg-solid-hover"
        />
        <ColorRow
          name="solid-foreground"
          description="Text on filled components"
          className="bg-solid-foreground border border-border"
        />
        <ColorRow
          name="solid-foreground-hover"
          description="Text on filled components, on hover"
          className="bg-solid-foreground-hover border border-border"
        />
      </div>

      <SubsectionTitle>Destructive</SubsectionTitle>
      <div className="border border-border rounded-xl px-5">
        <ColorRow name="destructive" description="Destructive actions" className="bg-destructive" />
        <ColorRow
          name="destructive-hover"
          description="Hover state for destructive"
          className="bg-destructive-hover"
        />
        <ColorRow
          name="destructive-foreground"
          description="Text on destructive"
          className="bg-destructive-foreground border border-border"
        />
        <ColorRow
          name="destructive-subtle"
          description="Subtle background for destructive"
          className="bg-destructive-subtle border border-border"
        />
        <ColorRow
          name="destructive-emphasis"
          description="Readable colored text on subtle/light surfaces"
          className="bg-destructive-emphasis"
        />
      </div>

      <SubsectionTitle>Brand</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        The two Schatten brand colors exposed as semantic tokens. Unlike state tokens, these name
        the <em>color itself</em> (朱 vermillion / 藍 indigo) rather than a meaning — reach for them
        for deliberate brand emphasis. The <code>-foreground</code> pair is the readable on-color
        text.
      </p>
      <div className="border border-border rounded-xl px-5">
        <ColorRow
          name="vermillion"
          description="Brand color — 朱 (vermillion)"
          className="bg-vermillion"
        />
        <ColorRow
          name="vermillion-foreground"
          description="Text on vermillion"
          className="bg-vermillion-foreground border border-border"
        />
        <ColorRow name="indigo" description="Brand color — 藍 (indigo)" className="bg-indigo" />
        <ColorRow
          name="indigo-foreground"
          description="Text on indigo"
          className="bg-indigo-foreground border border-border"
        />
      </div>

      <SubsectionTitle>Border &amp; Ring</SubsectionTitle>
      <div className="border border-border rounded-xl px-5">
        <ColorRow name="border" description="Default border for dividers" className="bg-border" />
        <ColorRow
          name="border-strong"
          description="Strong border (e.g. secondary button)"
          className="bg-border-strong"
        />
        <ColorRow name="ring" description="Focus ring color" className="bg-ring" />
        <ColorRow
          name="ring-offset"
          description="Gap between a control and its focus ring"
          className="bg-ring-offset border border-border"
        />
      </div>

      <SubsectionTitle>State Tokens</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Each state provides five tokens — <code>base</code> (main color, used for fills / borders /
        icons), <code>hover</code> (interactive sibling), <code>foreground</code> (text on the solid
        base), <code>subtle</code> (faint tinted background) and <code>emphasis</code> (the readable
        colored <em>text</em> rung — <code>-700</code> in light, <code>-400</code> in dark — for
        colored text on a <code>subtle</code> or light surface). <code>emphasis</code> exists
        because <code>base</code> as text lands just under WCAG AA small-text 4.5:1; it clears AA
        without darkening the fill (#344 Phase B).
      </p>

      <SubsectionTitle>Error</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Form validation and error notifications. Shares the <code>red</code> primitive with{' '}
        <code>destructive</code>, but is semantically distinct.
      </p>
      <div className="border border-border rounded-xl px-5">
        <ColorRow name="error" description="Error base color" className="bg-error" />
        <ColorRow
          name="error-hover"
          description="Hover state for error"
          className="bg-error-hover"
        />
        <ColorRow
          name="error-foreground"
          description="Text on error base"
          className="bg-error-foreground border border-border"
        />
        <ColorRow
          name="error-subtle"
          description="Subtle background for error states"
          className="bg-error-subtle border border-border"
        />
        <ColorRow
          name="error-emphasis"
          description="Readable colored text on subtle/light surfaces"
          className="bg-error-emphasis"
        />
      </div>

      <SubsectionTitle>Success</SubsectionTitle>
      <div className="border border-border rounded-xl px-5">
        <ColorRow name="success" description="Success base color" className="bg-success" />
        <ColorRow
          name="success-hover"
          description="Hover state for success"
          className="bg-success-hover"
        />
        <ColorRow
          name="success-foreground"
          description="Text on success base"
          className="bg-success-foreground border border-border"
        />
        <ColorRow
          name="success-subtle"
          description="Subtle background for success states"
          className="bg-success-subtle border border-border"
        />
        <ColorRow
          name="success-emphasis"
          description="Readable colored text on subtle/light surfaces"
          className="bg-success-emphasis"
        />
      </div>

      <SubsectionTitle>Warning</SubsectionTitle>
      <div className="border border-border rounded-xl px-5">
        <ColorRow name="warning" description="Warning base color" className="bg-warning" />
        <ColorRow
          name="warning-hover"
          description="Hover state for warning"
          className="bg-warning-hover"
        />
        <ColorRow
          name="warning-foreground"
          description="Text on warning base"
          className="bg-warning-foreground border border-border"
        />
        <ColorRow
          name="warning-subtle"
          description="Subtle background for warning states"
          className="bg-warning-subtle border border-border"
        />
        <ColorRow
          name="warning-emphasis"
          description="Readable colored text on subtle/light surfaces"
          className="bg-warning-emphasis"
        />
      </div>

      <SubsectionTitle>Info</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Informational notifications. References blue directly so themes that retune the{' '}
        <code>theme</code> scale do not affect info.
      </p>
      <div className="border border-border rounded-xl px-5">
        <ColorRow name="info" description="Info base color" className="bg-info" />
        <ColorRow name="info-hover" description="Hover state for info" className="bg-info-hover" />
        <ColorRow
          name="info-foreground"
          description="Text on info base"
          className="bg-info-foreground border border-border"
        />
        <ColorRow
          name="info-subtle"
          description="Subtle background for info states"
          className="bg-info-subtle border border-border"
        />
        <ColorRow
          name="info-emphasis"
          description="Readable colored text on subtle/light surfaces"
          className="bg-info-emphasis"
        />
      </div>

      <SubsectionTitle>Non-Interactive States</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Form controls that cannot be acted on (<code>disabled</code>) or are display-only (
        <code>readOnly</code>) consume these tokens. They are not state tokens in the{' '}
        <code>error</code>/<code>success</code>/… sense — there is no <code>hover</code> slot.
      </p>
      <div className="border border-border rounded-xl px-5">
        <ColorRow
          name="surface-disabled"
          description="Background for disabled controls — cool, muted"
          className="bg-surface-disabled border border-border"
        />
        <ColorRow
          name="foreground-disabled"
          description="Text/icon color for disabled controls"
          className="bg-foreground-disabled"
        />
        <ColorRow
          name="border-disabled"
          description="Border for disabled controls"
          className="bg-border-disabled"
        />
        <ColorRow
          name="surface-readonly"
          description="Background for readOnly controls — warm, static"
          className="bg-surface-readonly border border-border"
        />
        <ColorRow
          name="border-readonly"
          description="Border for readOnly controls"
          className="bg-border-readonly"
        />
      </div>

      <SubsectionTitle>Disabled vs ReadOnly (a11y audit)</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Side-by-side preview of how the two non-interactive treatments look. <code>disabled</code>{' '}
        uses a cool muted palette to convey "not usable"; <code>readOnly</code> uses a warm subtle
        palette to convey "value is informational, but the control is static". Verify both modes.
      </p>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 rounded-lg border border-border-disabled bg-surface-disabled px-4 py-3 text-foreground-disabled">
          <span className="font-mono text-xs opacity-70">disabled</span>
          <span className="text-sm font-medium">The quick brown fox jumps over the lazy dog</span>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-border-readonly bg-surface-readonly px-4 py-3 text-foreground">
          <span className="font-mono text-xs opacity-70">readOnly</span>
          <span className="text-sm font-medium">The quick brown fox jumps over the lazy dog</span>
        </div>
      </div>

      <SubsectionTitle>Filled Treatments (a11y audit)</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Each row shows a state's <code>bg-X</code> with <code>text-X-foreground</code> — the solid
        treatment of Badge, Callout and Toast, and the destructive Button. Text on{' '}
        <code>success</code> and <code>info</code> is below 4.5:1 in light mode (4.26 and 4.44).
      </p>
      <div className="flex flex-col gap-2">
        {(
          [
            { name: 'destructive', bg: 'bg-destructive', fg: 'text-destructive-foreground' },
            { name: 'error', bg: 'bg-error', fg: 'text-error-foreground' },
            { name: 'success', bg: 'bg-success', fg: 'text-success-foreground' },
            { name: 'warning', bg: 'bg-warning', fg: 'text-warning-foreground' },
            { name: 'info', bg: 'bg-info', fg: 'text-info-foreground' },
          ] as const
        ).map((s) => (
          <div
            key={s.name}
            className={\`flex items-center gap-3 rounded-lg px-4 py-3 \${s.bg} \${s.fg}\`}
          >
            <span className="font-mono text-xs opacity-70">{s.name}</span>
            <span className="text-sm font-medium">The quick brown fox jumps over the lazy dog</span>
          </div>
        ))}
      </div>

      <SubsectionTitle>Subtle Treatments (a11y audit)</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Each row shows a state's <code>bg-X-subtle</code> with <code>text-X-emphasis</code> — the
        subtle treatment of Badge, Callout and Toast. Every pair clears 4.5:1 in both Modes.
      </p>
      <div className="flex flex-col gap-2">
        {(
          [
            { name: 'destructive', bg: 'bg-destructive-subtle', fg: 'text-destructive-emphasis' },
            { name: 'error', bg: 'bg-error-subtle', fg: 'text-error-emphasis' },
            { name: 'success', bg: 'bg-success-subtle', fg: 'text-success-emphasis' },
            { name: 'warning', bg: 'bg-warning-subtle', fg: 'text-warning-emphasis' },
            { name: 'info', bg: 'bg-info-subtle', fg: 'text-info-emphasis' },
          ] as const
        ).map((s) => (
          <div
            key={s.name}
            className={\`flex items-center gap-3 rounded-lg border border-border px-4 py-3 \${s.bg} \${s.fg}\`}
          >
            <span className="font-mono text-xs opacity-70">{s.name}</span>
            <span className="text-sm font-medium">The quick brown fox jumps over the lazy dog</span>
          </div>
        ))}
      </div>

      <SectionTitle>Primitive Palette</SectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Core brand colors inspired by Japanese calligraphy. These are fixed values that do not
        change between light and dark mode. Components should use semantic tokens above instead.
      </p>

      <SubsectionTitle>Ink &amp; Paper</SubsectionTitle>
      <div className="border border-border rounded-xl px-5">
        <ColorRow
          name="--ink-black"
          description="sumi-900 — darkest ink tone"
          style={{ backgroundColor: 'var(--ink-black)' }}
        />
        <ColorRow
          name="--ink-dark"
          description="sumi-700 — second darkest ink tone"
          style={{ backgroundColor: 'var(--ink-dark)' }}
        />
        <ColorRow
          name="--ink-medium"
          description="sumi-600 — backs foreground-muted (secondary text)"
          style={{ backgroundColor: 'var(--ink-medium)' }}
        />
        <ColorRow
          name="--ink-faint"
          description="sumi-500 — backs foreground-subtle (tertiary text)"
          style={{ backgroundColor: 'var(--ink-faint)' }}
        />
        <ColorRow
          name="--ink-light"
          description="sumi-400 — light ink tone"
          style={{ backgroundColor: 'var(--ink-light)' }}
        />
        <ColorRow
          name="--ink-subtle"
          description="sumi-300 — faintest ink; no text color uses it, because it is too light for AA"
          style={{ backgroundColor: 'var(--ink-subtle)' }}
        />
        <ColorRow
          name="--paper-white"
          description="oklch(0.985 0 0) — Lightest paper"
          style={{ backgroundColor: 'var(--paper-white)', border: '1px solid var(--color-border)' }}
        />
        <ColorRow
          name="--paper-warm"
          description="oklch(0.965 0.005 70) — Warm paper"
          style={{ backgroundColor: 'var(--paper-warm)', border: '1px solid var(--color-border)' }}
        />
        <ColorRow
          name="--paper-cream"
          description="oklch(0.947 0.007 70) — Cream paper"
          style={{ backgroundColor: 'var(--paper-cream)', border: '1px solid var(--color-border)' }}
        />
      </div>

      <SectionTitle>Color Scales</SectionTitle>

      <SubsectionTitle>Theme</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Theme color scale mapped from semantic tokens. The default ramp is the neutral alabaster
        scale — with no Special active the expressive layer rests at the neutral ink look; seasonal
        themes override this entire scale via the <code>data-theme</code> attribute. The solid
        family (<code>--color-solid*</code>) consumes rungs of this ramp, so an active Special
        recolors every solid surface (Button primary, Badge/Callout/Toast neutral × solid).
      </p>
      <ScaleRow shades={THEME_SHADES} />

      <SubsectionTitle>Gray</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Neutral gray scale defined in OKLCH for perceptually uniform steps.
      </p>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-gray-50' },
          { level: '100', className: 'bg-gray-100' },
          { level: '200', className: 'bg-gray-200' },
          { level: '300', className: 'bg-gray-300' },
          { level: '400', className: 'bg-gray-400' },
          { level: '500', className: 'bg-gray-500' },
          { level: '600', className: 'bg-gray-600' },
          { level: '700', className: 'bg-gray-700' },
          { level: '800', className: 'bg-gray-800' },
          { level: '900', className: 'bg-gray-900' },
          { level: '950', className: 'bg-gray-950' },
        ]}
      />

      <SubsectionTitle>Sumi (墨)</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Ink-tinted neutral scale with a subtle blue undertone, inspired by traditional sumi ink.
      </p>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-sumi-50' },
          { level: '100', className: 'bg-sumi-100' },
          { level: '200', className: 'bg-sumi-200' },
          { level: '300', className: 'bg-sumi-300' },
          { level: '400', className: 'bg-sumi-400' },
          { level: '500', className: 'bg-sumi-500' },
          { level: '600', className: 'bg-sumi-600' },
          { level: '700', className: 'bg-sumi-700' },
          { level: '800', className: 'bg-sumi-800' },
          { level: '900', className: 'bg-sumi-900' },
          { level: '950', className: 'bg-sumi-950' },
        ]}
      />

      <SubsectionTitle>Blue</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Pinned primitive behind the <code>info</code> state tokens — independent of the Theme scale,
        so Specials can never drift its meaning.
      </p>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-blue-50' },
          { level: '100', className: 'bg-blue-100' },
          { level: '200', className: 'bg-blue-200' },
          { level: '300', className: 'bg-blue-300' },
          { level: '400', className: 'bg-blue-400' },
          { level: '500', className: 'bg-blue-500' },
          { level: '600', className: 'bg-blue-600' },
          { level: '700', className: 'bg-blue-700' },
          { level: '800', className: 'bg-blue-800' },
          { level: '900', className: 'bg-blue-900' },
          { level: '950', className: 'bg-blue-950' },
        ]}
      />

      <SubsectionTitle>Vermillion (朱)</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Traditional Japanese 真朱 (hue 30) — the primary Schatten brand color, surfaced at the
        semantic layer as <code>--color-vermillion</code>. The vivid brand anchor is{' '}
        <code>-500</code> (≈ <code>#ed3726</code>); the displayed solid surface (
        <code>--color-vermillion</code>) uses <code>-600</code> in light / <code>-400</code> in
        dark, which are the AA-safe shades — <code>#E73121</code> itself sits in an AA dead zone, so
        the brand reference color is not used directly as a solid surface.
      </p>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-vermillion-50' },
          { level: '100', className: 'bg-vermillion-100' },
          { level: '200', className: 'bg-vermillion-200' },
          { level: '300', className: 'bg-vermillion-300' },
          { level: '400', className: 'bg-vermillion-400' },
          { level: '500', className: 'bg-vermillion-500' },
          { level: '600', className: 'bg-vermillion-600' },
          { level: '700', className: 'bg-vermillion-700' },
          { level: '800', className: 'bg-vermillion-800' },
          { level: '900', className: 'bg-vermillion-900' },
          { level: '950', className: 'bg-vermillion-950' },
        ]}
      />

      <SubsectionTitle>Indigo (藍)</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Traditional Japanese indigo, the second brand color alongside vermillion. Deeper and more
        saturated than the <code>blue</code> scale, which stays pinned to the lighter{' '}
        <code>info</code> semantic.
      </p>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-indigo-50' },
          { level: '100', className: 'bg-indigo-100' },
          { level: '200', className: 'bg-indigo-200' },
          { level: '300', className: 'bg-indigo-300' },
          { level: '400', className: 'bg-indigo-400' },
          { level: '500', className: 'bg-indigo-500' },
          { level: '600', className: 'bg-indigo-600' },
          { level: '700', className: 'bg-indigo-700' },
          { level: '800', className: 'bg-indigo-800' },
          { level: '900', className: 'bg-indigo-900' },
          { level: '950', className: 'bg-indigo-950' },
        ]}
      />

      <SubsectionTitle>Red</SubsectionTitle>
      <p className="text-sm text-foreground-muted mb-3">
        Danger scale (hue 22) — backs the <code>error</code> and <code>destructive</code> semantics.
        A separate primitive from brand <code>vermillion</code> so the two can be retuned
        independently; #239 concluded danger red stays put while #322 retuned brand 朱 toward 真朱
        (hue 30), so the scales now hold intentionally different values.
      </p>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-red-50' },
          { level: '100', className: 'bg-red-100' },
          { level: '200', className: 'bg-red-200' },
          { level: '300', className: 'bg-red-300' },
          { level: '400', className: 'bg-red-400' },
          { level: '500', className: 'bg-red-500' },
          { level: '600', className: 'bg-red-600' },
          { level: '700', className: 'bg-red-700' },
          { level: '800', className: 'bg-red-800' },
          { level: '900', className: 'bg-red-900' },
          { level: '950', className: 'bg-red-950' },
        ]}
      />

      <SubsectionTitle>Green</SubsectionTitle>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-green-50' },
          { level: '100', className: 'bg-green-100' },
          { level: '200', className: 'bg-green-200' },
          { level: '300', className: 'bg-green-300' },
          { level: '400', className: 'bg-green-400' },
          { level: '500', className: 'bg-green-500' },
          { level: '600', className: 'bg-green-600' },
          { level: '700', className: 'bg-green-700' },
          { level: '800', className: 'bg-green-800' },
          { level: '900', className: 'bg-green-900' },
          { level: '950', className: 'bg-green-950' },
        ]}
      />

      <SubsectionTitle>Yellow</SubsectionTitle>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-yellow-50' },
          { level: '100', className: 'bg-yellow-100' },
          { level: '200', className: 'bg-yellow-200' },
          { level: '300', className: 'bg-yellow-300' },
          { level: '400', className: 'bg-yellow-400' },
          { level: '500', className: 'bg-yellow-500' },
          { level: '600', className: 'bg-yellow-600' },
          { level: '700', className: 'bg-yellow-700' },
          { level: '800', className: 'bg-yellow-800' },
          { level: '900', className: 'bg-yellow-900' },
          { level: '950', className: 'bg-yellow-950' },
        ]}
      />

      <SubsectionTitle>Amber</SubsectionTitle>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-amber-50' },
          { level: '100', className: 'bg-amber-100' },
          { level: '200', className: 'bg-amber-200' },
          { level: '300', className: 'bg-amber-300' },
          { level: '400', className: 'bg-amber-400' },
          { level: '500', className: 'bg-amber-500' },
          { level: '600', className: 'bg-amber-600' },
          { level: '700', className: 'bg-amber-700' },
          { level: '800', className: 'bg-amber-800' },
          { level: '900', className: 'bg-amber-900' },
          { level: '950', className: 'bg-amber-950' },
        ]}
      />

      <SubsectionTitle>Purple</SubsectionTitle>
      <ScaleRow
        shades={[
          { level: '50', className: 'bg-purple-50' },
          { level: '100', className: 'bg-purple-100' },
          { level: '200', className: 'bg-purple-200' },
          { level: '300', className: 'bg-purple-300' },
          { level: '400', className: 'bg-purple-400' },
          { level: '500', className: 'bg-purple-500' },
          { level: '600', className: 'bg-purple-600' },
          { level: '700', className: 'bg-purple-700' },
          { level: '800', className: 'bg-purple-800' },
          { level: '900', className: 'bg-purple-900' },
          { level: '950', className: 'bg-purple-950' },
        ]}
      />

      <SectionTitle>Seasonal themes</SectionTitle>
      <p className="text-sm text-foreground-muted mb-4">
        The ramp each <code>data-theme</code> value puts in <code>--color-theme-*</code>, read from{' '}
        <code>src/themes/seasonal/themes.css</code>.
      </p>
      <div className="flex flex-col gap-5">
        {SEASONAL_DISPLAY.map((season) => (
          <div key={season.id} data-theme={season.id}>
            <p className="text-sm font-medium text-foreground mb-1">
              {season.label} <span className="text-foreground-muted">({season.id})</span>
            </p>
            <ScaleRow shades={THEME_SHADES} />
          </div>
        ))}
      </div>
    </div>
  ),
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Colors,g as __namedExportsOrder,d as default};