---
---

開発用の検査だけの変更です。公開する CSS と API は変わりません。`pnpm audit:coverage` の `ref.test`・`testid.test`・`role.test` の3列を、警告のみから、失敗する検査（blocking）に上げました。欠けた必須テストは `missing` に入り、`--check` が失敗します。JSON 出力の `$schemaVersion` を 4 にし、`advisories` と `totals.advisoryGaps` を除きました。
