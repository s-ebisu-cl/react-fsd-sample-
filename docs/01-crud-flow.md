# CRUDの流れ（画面 → DB）

案件データの読み書きが、どのファイルのどのメソッドを通るかのまとめ（FSD構成版）。

## 全体の流れ

```
pages（画面）        … 下の層を組み立てるだけ
  → entities の読み取りフック／features の操作フック … TanStack Query
  → entities の api 関数（case-api.ts が http / local を切替）
  → DB（サーバーの Postgres、またはブラウザ内蔵の Postgres）
```

- 依存は一方向：app > pages > widgets > features > entities > shared
- 他スライスの参照は index.ts（公開API）経由のみ。dependency-cruiser が自動検査する
  （詳細は 05-consistency-tooling.md）

## 操作ごとの経路

### 一覧・ダッシュボード（Read）

1. `pages/case-list/ui/case-list-page.tsx`（ダッシュボードは `pages/dashboard/`）が
   `entities/case` の `useCases()` を呼ぶ
2. `entities/case/api/use-cases.ts` の `useCases()` →
   `useQuery({ queryKey: caseKeys.all, queryFn: fetchCases })`
   （クエリキーは caseKeys ファクトリで一元管理）
3. http版：`entities/case/api/case-http-api.ts` → Orval 生成クライアント
   （`shared/api/generated/endpoints.ts` の `listCases()`）→ `server/index.ts` の
   `app.get('/api/cases')` → Postgres へ SELECT
4. local版：`entities/case/api/case-local-api.ts` → `shared/api/local-db.ts` の
   `getLocalDb()` → ブラウザ内蔵 Postgres へ同じ SELECT
5. 結果は Query のキャッシュ経由で `widgets/case-table` が描画

### 詳細（Read）

- `pages/case-detail` → `useCase(id)` → `fetchCase(id)`
- http は生成クライアントの `getCase()`、local は `SELECT ... WHERE id = $1`

### 登録（Create）

- `pages/case-create` → フォーム送信で `features/case-create` の `useCreateCase()` の `mutate()`
- mutation は entity の `createCase()` を呼び、成功時に `caseKeys.all` を invalidate
- http は生成クライアントの `createCase()` → `app.post('/api/cases')`、local は INSERT ... RETURNING

### 編集（Update）

- `pages/case-edit` → `useCase(id)` で取得、`features/case-update` の `useUpdateCase(id)` で保存
- 成功時に一覧と詳細の両キャッシュを invalidate

### 削除（Delete）

- `pages/case-detail` → 確認ダイアログ（`shared/ui` の ConfirmDialog）→
  `features/case-delete` の `useDeleteCase()` の `mutate()`

### 取引先一覧（Read のみ）

- `pages/client-list` → `entities/client` の `useClients()` → `fetchClients()`
- http は生成クライアントの `listClients()`、local は SELECT

## ポイント

- 読み取りは entities、書き込み（ユーザー操作）は features、と関心事で分けるのが FSD の流儀
- 向き先（サーバー／ブラウザ内 Postgres）が変わっても、変わるのは entity の api 実装だけ
- http の通信コードは手書きせず、OpenAPI から生成する（05 参照）
