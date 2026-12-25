# CRUDの流れ（画面 → DB）

案件データの読み書きが、どのファイルのどのメソッドを通るかのまとめ（FSD構成版）。

## 全体の流れ

```
feature（画面）      … 下の層を組み立てるだけ
  → feature/<業務>-common の読み取りフック／feature の操作フック … TanStack Query
  → feature/<業務>-common の api 関数（case-api.ts が http / local を切替）
  → DB（サーバーの Postgres、またはブラウザ内蔵の Postgres）
```

- 依存は一方向：app > feature（業務共通は feature/<業務>-common） > common
- 他スライスの参照は index.ts（公開API）経由のみ。dependency-cruiser が自動検査する
  （詳細は 05-consistency-tooling.md）

## 操作ごとの経路

### 一覧・ダッシュボード（Read）

1. `feature/case-list/ui/case-list-page.tsx`（ダッシュボードは `feature/dashboard/`）が
   `feature/case-common` の `useCases()` を呼ぶ
2. `feature/case-common/api/use-cases.ts` の `useCases()` →
   `useQuery({ queryKey: caseKeys.all, queryFn: fetchCases })`
   （クエリキーは caseKeys ファクトリで一元管理）
3. http版：`feature/case-common/api/case-http-api.ts` → Orval 生成クライアント
   （`common/api/openapi/endpoints.ts` の `listCases()`）→ `server/index.ts` の
   `app.get('/api/cases')` → Postgres へ SELECT
4. local版：`feature/case-common/api/case-local-api.ts` → `common/api/local-db.ts` の
   `getLocalDb()` → ブラウザ内蔵 Postgres へ同じ SELECT
5. 結果は Query のキャッシュ経由で `feature/case-common` の CaseTable が描画

### 詳細（Read）

- `feature/case-detail` → `useCase(id)` → `fetchCase(id)`
- http は生成クライアントの `getCase()`、local は `SELECT ... WHERE id = $1`

### 登録（Create）

- `feature/case-create` → フォーム送信で `feature/case-create/api` の `useCreateCase()` の `mutate()`
- mutation は entity の `createCase()` を呼び、成功時に `caseKeys.all` を invalidate
- http は生成クライアントの `createCase()` → `app.post('/api/cases')`、local は INSERT ... RETURNING

### 編集（Update）

- `feature/case-edit` → `useCase(id)` で取得、`feature/case-edit/api` の `useUpdateCase(id)` で保存
- 成功時に一覧と詳細の両キャッシュを invalidate

### 削除（Delete）

- `feature/case-detail` → 確認ダイアログ（`common/ui` の ConfirmDialog）→
  `feature/case-detail/api` の `useDeleteCase()` の `mutate()`

### 取引先一覧（Read のみ）

- `feature/client-list` → `feature/client-common` の `useClients()` → `fetchClients()`
- http は生成クライアントの `listClients()`、local は SELECT

## ポイント

- 読み取りは feature/<業務>-common、書き込み（ユーザー操作）は使う画面の feature フォルダ、と関心事で分ける
- 向き先（サーバー／ブラウザ内 Postgres）が変わっても、変わるのは entity の api 実装だけ
- http の通信コードは手書きせず、OpenAPI から生成する（05 参照）
