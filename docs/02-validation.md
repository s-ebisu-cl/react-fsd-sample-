# バリデーション

案件フォームの入力チェックの仕組み。

## 役割分担

| 場所                                         | 役割                                           |
| -------------------------------------------- | ---------------------------------------------- |
| `entities/case/model/schema.ts`              | 検証ルールの定義（Zod スキーマ）＝唯一の定義元 |
| `entities/case/ui/case-form.tsx`             | スキーマをフォームに接続し、エラーを表示       |
| DB（`server/db.ts` / `src/lib/local-db.ts`） | 最終防衛線（CHECK 制約）                       |

## ルールの定義（caseFormSchema）

- 件名：必須、100文字以内
- 取引先：必須
- 担当者：必須
- ステータス／優先度：定義済みの選択肢のみ（`z.enum`、選択式UIなので実質常に妥当）
- 期日：必須
- 金額：任意。空文字か、0以上の数値（文字列のまま `refine` で検証）
- 備考：1000文字以内

型 `CaseFormValues` は `z.infer<typeof caseFormSchema>` でスキーマから導出するので、
型定義と検証ルールがずれない。

## フォームへの接続（case-form.tsx）

```ts
useForm<CaseFormValues>({
  resolver: zodResolver(caseFormSchema),
  defaultValues: { ... },
})
```

- 検証タイミング：送信時（React Hook Form の既定）。送信後は変更のたびに再検証
- エラー表示：各入力欄の `error` と `helperText` に `errors.<項目>.message` を渡すだけ
- `<form>` には `noValidate` を付け、ブラウザ標準の検証は無効化（二重表示を防ぐ）

## 金額の変換

- フォーム上は金額を文字列で扱う（空欄を許すため）
- 送信時に `case-form.tsx` の `toCaseInput()` で API 用に変換：
  空文字 → `null`、それ以外 → `Number(...)`

## サーバー側

- API（`server/index.ts`）では Zod の再検証はしていない
- 代わりに DB の CHECK 制約（ステータス／優先度の値域）が最後の防衛線になっている
- 実案件では、API 側でも同じスキーマで再検証するのが望ましい
  （画面の検証はすり抜け可能という前提に立つ）
