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
- [状態の置き場と保持ポリシー](docs/06-state-policy.md)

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

プロジェクト全体（ファイル単位まで）：

```
react-fsd-sample/
├── index.html                  # エントリHTML
├── vite.config.ts              # Vite 設定（/api プロキシ、@ エイリアス）
├── tsconfig.json               # TypeScript 設定（strict、@/* パス）
├── package.json
│
├── openapi.yaml                # API の定義元（Express 実装と対応）
├── orval.config.ts             # OpenAPI → クライアント生成の設定
│
├── eslint.config.js            # ESLint（flat config）
├── .prettierrc.json            # Prettier（整形ルール）
├── .prettierignore             # 整形の対象外（生成物など）
├── .dependency-cruiser.cjs     # 依存方向の自動検査ルール
├── .storybook/
│   ├── main.ts                 # Storybook 設定（stories の場所）
│   └── preview.tsx             # 全 story への MUI テーマ適用
├── .github/workflows/
│   └── ci.yml                  # CI（check + Storybook ビルド）
│
├── server/                     # API サーバー（フロントとは独立）
│   ├── index.ts                # Express のエンドポイント（/api/cases, /api/clients）
│   └── db.ts                   # Postgres（PGlite）の初期化と seed 投入
│
├── docs/                       # 解説ドキュメント（01〜05）
│
└── src/
    ├── main.tsx                # 起動点（Router と Provider の接続）
    ├── vite-env.d.ts
    │
    ├── app/                    # 組み立て層
    │   ├── router.tsx          # ルーティング定義
    │   ├── provider.tsx        # QueryClient・MUI テーマの Provider
    │   ├── layout.tsx          # 共通レイアウト（ヘッダー＋サイドメニュー）
    │   └── model/
    │       └── ui-store.ts     # 全体 UI 状態（サイドバー開閉、Zustand）
    │
    ├── pages/                  # 画面（下の層を組み立てるだけ）
    │   ├── dashboard/
    │   │   ├── index.ts        # 公開API
    │   │   └── ui/dashboard-page.tsx
    │   ├── case-list/
    │   │   ├── index.ts
    │   │   └── ui/case-list-page.tsx        # widgets/case-table + features/case-filter を配置
    │   ├── case-detail/
    │   │   ├── index.ts
    │   │   └── ui/case-detail-page.tsx      # features/case-delete を配置
    │   ├── case-create/
    │   │   ├── index.ts
    │   │   └── ui/case-create-page.tsx      # entities のフォーム + features/case-create を接続
    │   ├── case-edit/
    │   │   ├── index.ts
    │   │   └── ui/case-edit-page.tsx
    │   └── client-list/
    │       ├── index.ts
    │       └── ui/client-list-page.tsx
    │
    ├── widgets/                # 画面を構成する大きな部品
    │   ├── case-table/
    │   │   ├── index.ts
    │   │   └── ui/
    │   │       ├── case-table.tsx           # 案件テーブル（表示専念、データは props）
    │   │       └── case-table.stories.tsx
    │   ├── client-table/
    │   │   ├── index.ts
    │   │   └── ui/client-table.tsx
    │   └── dashboard-stats/
    │       ├── index.ts
    │       └── ui/
    │           ├── stat-cards.tsx           # 件数・金額・ステータス別の集計カード
    │           └── stat-cards.stories.tsx
    │
    ├── features/               # ユーザーの操作
    │   ├── case-create/
    │   │   ├── index.ts
    │   │   └── api/use-create-case.ts       # 登録の mutation フック
    │   ├── case-update/
    │   │   ├── index.ts
    │   │   └── api/use-update-case.ts       # 更新の mutation フック
    │   ├── case-delete/
    │   │   ├── index.ts
    │   │   └── api/use-delete-case.ts       # 削除の mutation フック
    │   └── case-filter/
    │       ├── index.ts
    │       ├── model/case-filter-store.ts   # 絞り込み条件（Zustand）
    │       └── ui/case-filter-bar.tsx       # キーワード・ステータスの入力欄
    │
    ├── entities/               # 業務データの単位
    │   ├── case/
    │   │   ├── index.ts        # 公開API（外はここ経由でのみ参照）
    │   │   ├── model/
    │   │   │   ├── types.ts    # CaseItem / CaseInput、ステータス・優先度の定義
    │   │   │   └── schema.ts   # フォームの Zod スキーマ（バリデーション定義元）
    │   │   ├── api/
    │   │   │   ├── case-api.ts        # 入口（http / local の切替）
    │   │   │   ├── case-http-api.ts   # http 実装（Orval 生成クライアントのラッパー）
    │   │   │   ├── case-local-api.ts  # local 実装（ブラウザ内蔵 Postgres へ SQL）
    │   │   │   └── use-cases.ts       # 取得フック（useCases / useCase）とクエリキー
    │   │   └── ui/
    │   │       ├── case-form.tsx      # 登録・編集共通フォーム（dirty 処理含む）
    │   │       ├── status-chip.tsx    # ステータス・優先度の色付き表示
    │   │       └── status-chip.stories.tsx
    │   └── client/
    │       ├── index.ts
    │       ├── model/types.ts         # Client 型
    │       └── api/
    │           ├── client-api.ts      # 入口（http / local の切替）
    │           ├── client-http-api.ts
    │           ├── client-local-api.ts
    │           └── use-clients.ts     # 取得フック（useClients）
    │
    └── shared/                 # 業務に依存しない共通層
        ├── ui/
        │   ├── feedback.tsx           # PageHeader / Loading / Error / Empty 表示
        │   ├── confirm-dialog.tsx     # 確認ダイアログ（共通部品）
        │   └── confirm-dialog.stories.tsx
        ├── api/
        │   ├── http-mutator.ts        # 生成クライアント用 fetch（共通作法の集約）
        │   ├── local-db.ts            # ブラウザ内蔵 Postgres（PGlite）の初期化と seed
        │   ├── query-client.ts        # TanStack Query のクライアント設定
        │   └── generated/             # Orval の生成物（手で編集しない）
        │       ├── endpoints.ts       # 生成クライアント（listCases 等）
        │       └── model/             # 生成された型（CaseItem, CaseInput, Client 他）
        ├── lib/
        │   ├── format.ts              # 金額・日付の整形
        │   └── use-debounced-value.ts # 入力遅延用フック
        └── config/
            └── env.ts                 # 環境変数の読み取り（VITE_DATA_MODE 等）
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
