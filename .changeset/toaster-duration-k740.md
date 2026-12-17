---
'@yasmro/schatten': patch
---

Fix `<Toaster duration>` being ignored. A toast without its own `duration` now auto-dismisses after the `<Toaster>` value (5000 ms when that is not set). A per-toast `duration` still wins, and a loading toast still does not auto-dismiss.
