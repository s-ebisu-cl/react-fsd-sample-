# 業務アプリサンプル（Feature-Sliced Design 構成版）

大規模・多人数開発を想定した、React の **Feature-Sliced Design（FSD）** 構成のサンプルです。
前作（bulletproof-react 構成版）と同じ業務アプリ（案件管理）を、FSD の層・スライスに
再配置し、書き方と依存方向を機械的に揃える仕組みまで入れた版です。

## ドキュメント

- [CRUDの流れ（画面 → DB）](docs/01-crud-flow.md)
- [バリデーション](docs/02-validation.md)
- [dirty（未保存の変更）と離脱時の処理](docs/03-dirty-handling.md)
- [FSD構成（層・スライスと、前の構成との対応）](docs/04-fsd-structure.md)
- [書き方・部品を機械的に揃える仕組み](docs/05-consistency-tooling.md)

## 動かし方

前提: Node.js 24 以上（LTS）

```bash
npm install
npm run dev
```

API サーバー（http://localhost:3001）と画面（http://localhost:5173）が同時に起動します。
個別起動は `npm run dev:server` / `npm run dev:client` です。

## 開発用コマンド

```bash
npm run check          # lint・整形・依存ルール・ビルドの一括チェック（CI と同じ）
npm run storybook      # 部品カタログ（http://localhost:6006）
npm run gen:api        # OpenAPI から API クライアントを再生成
npm run depcruise      # FSD の依存ルールだけを検査
```

## フォルダ構成（FSD）

```
src/
├── app/        組み立て（router / provider / layout）
├── pages/      画面（下の層を組み立てるだけ）
├── widgets/    大きな部品（案件テーブル、集計カード、取引先テーブル）
├── features/   ユーザーの操作（登録・更新・削除・絞り込み）
├── entities/   業務データ（案件・取引先：型、取得、フォーム、表示部品）
└── shared/     共通層（ui 部品、api 基盤、lib、config）
server/         API サーバー（Express + Postgres）
openapi.yaml    API の定義元（ここからクライアントを生成）
```

依存は下向きのみ、他スライスの参照は index.ts（公開API）経由のみ。
ルールの詳細と前の構成との対応は docs/04、自動検査の仕組みは docs/05 を参照。

## データについて

データは **Postgres** で持ちます。別途 DB サーバーを用意しなくて済むよう、
Node プロセスの中で実物の PostgreSQL（WASM 版）を起動する **PGlite** を使っています（`server/db.ts`）。

- 起動時に毎回、テーブルを作り直して seed データ（案件8件・取引先3社）を投入します。
  つまり **再起動するとデータは初期状態に戻ります**
- 本物の PostgreSQL に替える場合は、`server/db.ts` の接続層を `pg`（node-postgres）の
  Pool に差し替えるだけで、SQL はほぼそのまま使えます

### データの持ち方は2モード（環境変数 `VITE_DATA_MODE` で切替）

- `http`（既定）：API サーバー（Express + Postgres）経由。通信は OpenAPI から
  Orval で生成したクライアント（`src/shared/api/generated`）を使う
- `local`：ブラウザ内蔵の Postgres（PGlite をブラウザで実行）。SQL と seed はサーバー版と同一。
  GitHub Pages のような静的ホスティング用。データはブラウザごとに独立し、開くたびに seed から作り直す

```bash
# 静的ホスティング用ビルドの例
VITE_DATA_MODE=local npx vite build --base=/<リポジトリ名>/
```

## 使っている主なライブラリ

- Vite / React 19 / TypeScript（strict）
- React Router / TanStack Query / Zustand
- React Hook Form + Zod / MUI
- Express + PGlite（Postgres）
- ESLint + Prettier / dependency-cruiser / Storybook / Orval
