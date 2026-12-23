# 業務アプリサンプル（feature / common 構成版）

大規模・多人数開発を想定した React 業務アプリ（案件管理）のサンプルです。
Feature-Sliced Design（FSD）の考え方（層・スライス・公開API・依存方向）を基に、
フォルダ名は複数形・過去形を使わず単数形に統一しています
（feature＝画面ごと、feature/common＝業務ごとの共通、common＝全体共通）。
書き方と依存方向を機械的に揃える仕組みまで入れた版です。

## ドキュメント

- [CRUDの流れ（画面 → DB）](doc/01-crud-flow.md)
- [バリデーション](doc/02-validation.md)
- [dirty（未保存の変更）と離脱時の処理](doc/03-dirty-handling.md)
- [フォルダ構成（層・スライスと、前の構成との対応）](doc/04-folder-structure.md)
- [書き方・部品を機械的に揃える仕組み](doc/05-consistency-tooling.md)
- [状態の置き場と保持ポリシー](doc/06-state-policy.md)
- [共通コンポーネントの扱い（小・中・大と継承）](doc/07-common-component.md)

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
npm run depcruise      # 依存ルールだけを検査
```

## フォルダ構成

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
├── doc/                       # 解説ドキュメント（01〜05）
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
    ├── feature/                # 画面ごと（下の層を組み立てる）
    │   ├── dashboard/
    │   │   ├── index.ts        # 公開API
    │   │   └── ui/
    │   │       ├── dashboard-page.tsx
    │   │       ├── stat-cards.tsx           # 件数・金額・ステータス別の集計カード
    │   │       └── stat-cards.stories.tsx
    │   ├── case-list/
    │   │   ├── index.ts        # 公開API（画面＋絞り込みstore）
    │   │   ├── model/use-case-filter.ts     # 絞り込み条件（URLパラメータ）
    │   │   └── ui/
    │   │       ├── case-list-page.tsx
    │   │       └── case-filter-bar.tsx      # キーワード・ステータスの入力欄
    │   ├── case-detail/
    │   │   ├── index.ts
    │   │   ├── api/use-delete-case.ts       # 削除の mutation フック
    │   │   └── ui/case-detail-page.tsx
    │   ├── case-create/
    │   │   ├── index.ts
    │   │   ├── api/use-create-case.ts       # 登録の mutation フック
    │   │   └── ui/case-create-page.tsx
    │   ├── case-edit/
    │   │   ├── index.ts
    │   │   ├── api/use-update-case.ts       # 更新の mutation フック
    │   │   └── ui/case-edit-page.tsx
    │   ├── client-list/
    │   │   ├── index.ts
    │   │   └── ui/
    │   │       ├── client-list-page.tsx
    │   │       └── client-table.tsx         # 取引先テーブル
    │   │
    │   └── common/             # 業務ごとの共通（業務データの単位）
    │       ├── case/
    │       │   ├── index.ts        # 公開API（外はここ経由でのみ参照）
    │       │   ├── model/
    │       │   │   ├── types.ts    # CaseItem / CaseInput、ステータス・優先度の定義
    │       │   │   └── schema.ts   # フォームの Zod スキーマ（バリデーション定義元）
    │       │   ├── api/
    │       │   │   ├── case-api.ts        # 入口（http / local の切替）
    │       │   │   ├── case-http-api.ts   # http 実装（Orval 生成クライアントのラッパー）
    │       │   │   ├── case-local-api.ts  # local 実装（ブラウザ内蔵 Postgres へ SQL）
    │       │   │   └── use-cases.ts       # 取得フック（useCases / useCase）とクエリキー
    │       │   └── ui/
    │       │       ├── case-form.tsx      # 登録・編集共通フォーム（dirty 処理含む）
    │       │       ├── case-table.tsx     # 案件テーブル（一覧・ダッシュボード共用）
    │       │       ├── case-table.stories.tsx
    │       │       ├── status-chip.tsx    # ステータス・優先度の色付き表示
    │       │       └── status-chip.stories.tsx
    │       └── client/
    │           ├── index.ts
    │           ├── model/types.ts         # Client 型
    │           └── api/
    │               ├── client-api.ts      # 入口（http / local の切替）
    │               ├── client-http-api.ts
    │               ├── client-local-api.ts
    │               └── use-clients.ts     # 取得フック（useClients）
    │
    └── common/                 # 全体共通（業務に依存しない部品・基盤）
        ├── ui/                        # 共通部品（大きさで3分割、doc/07 参照）
        │   ├── base/                  # 最小の部品（app-button）
        │   ├── part/                  # 組み合わせ部品（search-field、feedback）
        │   └── block/                 # 画面のまとまり（confirm-dialog、data-table）
        ├── api/
        │   ├── http-mutator.ts        # 生成クライアント用 fetch（共通作法の集約）
        │   ├── local-db.ts            # ブラウザ内蔵 Postgres（PGlite）の初期化と seed
        │   ├── query-client.ts        # TanStack Query のクライアント設定
        │   └── openapi/               # Orval の生成物（手で編集しない）
        │       ├── endpoints.ts       # 生成クライアント（listCases 等）
        │       └── model/             # 生成された型（CaseItem, CaseInput, Client 他）
        ├── lib/
        │   ├── format.ts              # 金額・日付の整形
        │   └── use-debounced-value.ts # 入力遅延用フック
        └── config/
            └── env.ts                 # 環境変数の読み取り（VITE_DATA_MODE 等）
```

依存は下向きのみ（app > feature（業務共通は feature/common） > common）、他スライスの参照は index.ts（公開API）経由のみ。
フォルダ名は複数形・過去形を使わない。
ルールの詳細と前の構成との対応は doc/04、自動検査の仕組みは doc/05 を参照。

## データについて

データは **Postgres** で持ちます。別途 DB サーバーを用意しなくて済むよう、
Node プロセスの中で実物の PostgreSQL（WASM 版）を起動する **PGlite** を使っています（`server/db.ts`）。

- 起動時に毎回、テーブルを作り直して seed データ（案件8件・取引先3社）を投入します。
  つまり **再起動するとデータは初期状態に戻ります**
- 本物の PostgreSQL に替える場合は、`server/db.ts` の接続層を `pg`（node-postgres）の
  Pool に差し替えるだけで、SQL はほぼそのまま使えます

### データの持ち方は2モード（環境変数 `VITE_DATA_MODE` で切替）

- `http`（既定）：API サーバー（Express + Postgres）経由。通信は OpenAPI から
  Orval で生成したクライアント（`src/common/api/openapi`）を使う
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
