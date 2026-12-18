---
'@yasmro/schatten': minor
---

feat(lv2): ページ上部の見出し `PageHeader` を追加しました。title・description・actions・breadcrumb を、固定のレイアウトで並べます。`headingLevel`（1〜6、既定 1）で見出しのレベルを決め、`size`（`sm` / `md` / `lg`）で大きさを変えます。React 専用です。

CSS API: `.st-page-header` と、`.st-page-header--sm` / `--md` / `--lg` を追加しました。サブ要素のクラスは公開していません。per-component のサブパス `@yasmro/schatten/css/pageheader` を追加し、サイズ予算 `css/pageheader`（1.5 KB）を足しました。
