---
'@yasmro/schatten': minor
---

feat(ConfirmDialog): 確認ダイアログの lv2 コンポーネント `ConfirmDialog` を追加しました（`@yasmro/schatten/components/lv2`）。`Dialog` の上に、確認の決まりごとを固定しています。フォーカスは Cancel から始まり、`onConfirm` が Promise を返すと、スピナーの表示・閉じる操作の抑止・成功時の自動クローズを行います。失敗するとダイアログは開いたままになり、`onError` にエラーが渡ります。

feat(Dialog): `initialFocus?: 'action' | 'cancel'` を追加しました。開いたときにフォーカスするフッターのボタンを選べます。既定は `'action'` で、これまでの動作と変わりません。`cancelButton` がないときは `'action'` として扱います。

CSS API: 追加・変更はありません。`ConfirmDialog` は自前の CSS を持たず、`Dialog` の `.st-dialog__*` をそのまま使います。
