# UI SDK の試作: トランスファーリスト

調査用の試作。出荷しない。`@ui-sdk/core` と `@ui-sdk/react` は 0.1.0-beta.25 で試した。

## 結論

UI SDK で、schatten の見た目のトランスファーリストを作れた。`pnpm typecheck`、`pnpm lint`、`pnpm test`、`pnpm build`、`pnpm size` は通り、出荷物（`dist`）は変わらなかった。

## 置き場所

`src/docs/prototypes/transfer-list/` に置いた。`src/runtime-dependencies.test.ts` は、`src/docs/` 以下を出荷するソースの対象から外している。また、`tsup` の入り口から、このディレクトリは参照されない。`@ui-sdk/*` は `devDependencies` にだけ入れ、バージョンを固定した（ベータ版のため）。

## ファイル

- `primitive.ts`: `definePrimitive` による定義
- `TransferList.tsx` / `TransferList.css`: React 側と見た目
- `TransferList.stories.tsx`: Storybook（`Components/Prototypes/UI SDK Transfer List`）
- `TransferList.test.tsx`: 17 件のテスト
- `screenshots/`: スクリーンショット 3 枚
