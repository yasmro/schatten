---
'@yasmro/schatten': minor
---

Toast shows the time left until it auto-dismisses as a thin bar on its bottom edge. The bar stops while the timer is paused, is not rendered on toasts that do not auto-dismiss, and shrinks in four steps under `prefers-reduced-motion: reduce`. Turn it off with `<Toaster showTimer={false}>`.

CSS API: adds `.st-toast__timer`.
