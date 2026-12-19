---
'@yasmro/schatten': minor
---

Types: `AvatarProps` を `interface` から `type`（union）に変えた。`interface X extends AvatarProps` はコンパイルエラーになるので、`type X = AvatarProps & { … }` に書き換える。`Omit<AvatarProps, …>` や `Pick<AvatarProps, …>` を使うと union が畳まれ、`status` だけを渡しても型エラーにならず（`statusLabel` の必須が型で強制されなくなる）、その型の値を `<Avatar>` に展開して渡すと型エラーになる。
