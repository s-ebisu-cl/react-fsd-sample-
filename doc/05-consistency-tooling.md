# 書き方・部品を機械的に揃える仕組み

複数人で開発しても構成と書き方が崩れないよう、規約は「文書＋自動検査」で担保する。
このサンプルに入っているものの一覧と、使い方。

## 一括チェック

```bash
npm run check   # lint → 整形チェック → 依存ルール → ビルド を全部実行
```

CI（`.github/workflows/ci.yml`）でも同じ `npm run check` と Storybook のビルドを回し、
落ちたらマージできない運用にする（ブランチ保護とセット）。

## ESLint + Prettier（書き方の統一）

- Prettier（`.prettierrc.json`）：整形専任。`npm run format` で一括整形
- ESLint（`eslint.config.js`、flat config）：間違いと規約違反の検出専任。
  整形ルールは持たない（`eslint-config-prettier` で競合回避）
- 命名規則の機械化の一例として、型名の PascalCase を `@typescript-eslint/naming-convention` で強制
- フックのルール（依存配列など）は `eslint-plugin-react-hooks` が検出
- 既知の警告 1 件：`feature/case-common/ui/case-form.tsx` が部品と変換関数（toCaseInput）を
  同居させているための react-refresh 警告。実害はないため warn のまま許容している

## dependency-cruiser（依存方向の自動検査）

設定は `.dependency-cruiser.cjs`。FSD のルールをそのまま検査にしている。

| ルール                        | 内容                                                                      |
| ----------------------------- | ------------------------------------------------------------------------- |
| no-import-from-higher-layer-* | 下の層が上の層を import したら違反                                        |
| no-cross-slice-imports        | 同じ層の別スライスを直接 import したら違反                                |
| only-via-public-api           | 他スライスの内部（ui/api/model）への直接 import は違反。index.ts 経由のみ |
| no-circular                   | 循環依存は違反                                                            |

実行：`npm run depcruise`（現状 68 モジュール・違反 0 件を確認済み。
feature/<業務>-common から画面フォルダを import する違反コードを試しに入れると即座に検出されることも確認済み）

## TypeScript strict

- `tsconfig.json` で `strict: true` を共通適用（プロジェクト全体で 1 つの設定）
- 型は定義の二重管理を避ける：フォーム型は Zod スキーマから `z.infer`、
  API の型は OpenAPI から生成（下記）

## Storybook（部品のカタログ）

- 起動：`npm run storybook`（http://localhost:6006）、静的ビルド：`npm run build-storybook`
- stories は部品と同じフォルダに `*.stories.tsx` として置く（現在 4 部品分）
- 全 story は `.storybook/preview.tsx` でアプリと同じ MUI テーマを適用
- 目的は「似た部品を各自が作る」事故の防止。新しい共通部品を作ったら story を足すのがルール

## OpenAPI + Orval（API 接続の自動生成）

- API の定義元は `openapi.yaml`（Express の実装と対応）
- `npm run gen:api` で `src/common/api/openapi/` にクライアントと型を生成（Orval、fetch クライアント）
- 通信の共通作法（URL 解決・エラー処理）は `src/common/api/http-mutator.ts` に集約し、生成コードは触らない
- feature/<業務>-common の http 実装（`case-http-api.ts` 等）は生成関数の薄いラッパー。
  手書き fetch は置かないので、画面ごとの書き方のばらつきが生まれない
- 生成物は ESLint / Prettier / dependency-cruiser の対象外（`.prettierignore` と各設定で除外）

## 運用ルール（文書側）

- API を変えるとき：`server/` の実装と `openapi.yaml` を直し、`npm run gen:api` を実行してから PR
- 規約を変えるとき：この文書ではなく、ESLint / dependency-cruiser の設定ファイルを PR で変える
  （「ツールが決める」状態を保つ）
