---
'@yasmro/schatten': minor
---

CSS API: `--font-mono` の先頭に、ブランドの等幅フォント `"Fira Code", "M PLUS 1 Code"` を足しました。変数の名前は変わりません。

`--font-sans` と `--font-serif` と同じく、フォントのファイルはパッケージに含めません。Fira Code と M PLUS 1 Code（ウェイト 400 / 500 / 600 / 700）を読み込むと、`<code>`・`<kbd>`・`<samp>`・`<pre>` がこのフォントで描かれます。読み込まない場合は、これまでと同じ OS の等幅フォントで描かれます。

Google Fonts から読み込む場合は、次の 1 行を `<head>` に足してください。

```html
<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400..700&family=M+PLUS+1+Code:wght@400..700&display=swap" rel="stylesheet" />
```

Fira Code の半角は 0.6em、和文の全角は 1em の幅です。そのため、日本語と英数字を混ぜた行の字幅の比は 3:5 になり、1:2 にはなりません。また、Fira Code は `=>` などの文字の組を 1 つの記号で描きます。これを避けたい場合は、コードの要素に `font-variant-ligatures: none` を指定してください。

これまでの OS の等幅フォントのままにしたい場合は、次のように上書きしてください。

```css
:root { --font-mono: var(--font-mono-fallback); }
```
