---
'@yasmro/schatten': minor
---

CSS API: `--font-mono` の先頭に、ブランドの等幅フォント `"Fira Code", "M PLUS 1 Code"` を足しました。変数の名前は変わりません。

`--font-sans` と `--font-serif` と同じく、フォントのファイルはパッケージに含めません。Fira Code と M PLUS 1 Code（ウェイト 400 / 500 / 600 / 700）を読み込むと、`<code>`・`<kbd>`・`<samp>`・`<pre>` がこのフォントで描かれます。読み込まない場合は、これまでと同じ OS の等幅フォントで描かれます。ただし、見る人の OS に Fira Code が入っていれば、読み込まなくてもこのフォントで描かれます。

Google Fonts から読み込む場合は、次の 1 行を `<head>` に足してください。

```html
<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400..700&family=M+PLUS+1+Code:wght@400..700&display=swap" rel="stylesheet" />
```

Fira Code の半角は 0.6em、和文の全角は 1em の幅です。さらに、本文のリセットの `font-size-adjust: cap-height 0.7` が、2 つのフォントのキャップハイトをそろえます。そのため、描かれる幅は半角が約 0.61em、全角が約 0.96em になります。全角 1 文字は半角約 1.57 文字分で、2 文字分にはなりません。日本語と英数字を混ぜた行は、桁がそろいません。`--st-font-size-adjust: none` にすると、比は 3:5 になります。また、Fira Code は `=>` などの文字の組を 1 つの記号で描きます。これを避けたい場合は、コードの要素に `font-variant-ligatures: none` を指定してください。

これまでの OS の等幅フォントのままにしたい場合は、次のように上書きしてください。

```css
:root { --font-mono: var(--font-mono-fallback); }
```
