# FSD（Feature-Sliced Design）構成

このサンプルのフォルダ構成と、層・スライスのルール。

## 層（上位 → 下位）

依存は下向きのみ。上の層は下の層を使えるが、逆は禁止。

```
src/
├── app/        組み立て（router / provider / layout、全体の UI 状態）
├── pages/      画面。下の層を組み立てるだけの薄い層
├── widgets/    画面を構成する大きな部品（案件テーブル、集計カード、取引先テーブル）
├── features/   ユーザーの操作（登録・更新・削除・絞り込み）
├── entities/   業務データの単位（案件・取引先：型、取得、フォーム、表示部品）
└── shared/     業務に依存しない共通層（ui 部品、api 基盤、lib、config）
```

## スライスとセグメント

- 層の中は業務の意味で切る（スライス）：`entities/case`、`features/case-create` など
- スライスの中は技術区分で統一（セグメント）：`ui / api / model`
- 他スライスからは `index.ts`（公開API）経由でのみ参照する。内部ファイルへの直接 import は禁止
- 同じ層のスライス同士は import しない。連携が必要なら上の層（pages）で組み立てる

## 前サンプル（bulletproof-react 流）との対応

| 前の置き場所                                | FSD での置き場所                                           | 理由                                             |
| ------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------ |
| app/routes/*（画面）                        | pages/*                                                    | 画面は pages 層                                  |
| features/cases/api の取得系                 | entities/case/api                                          | 「データの取得」は entity の関心事               |
| features/cases/api の登録・更新・削除フック | features/case-create / case-update / case-delete           | 「ユーザー操作」は feature の関心事              |
| features/cases/components/case-form         | entities/case/ui                                           | 登録と編集で共有するため、下の層（entity）に置く |
| features/cases/components/case-table        | widgets/case-table                                         | 画面を構成する大きな部品は widget                |
| features/cases/stores（絞り込み）           | features/case-filter/model                                 | 絞り込みは独立した feature                       |
| components/*（共通部品）                    | shared/ui、ただし案件専用の StatusChip は entities/case/ui | 業務専用かどうかで置き場所が変わる               |
| lib / utils / config                        | shared/api、shared/lib、shared/config                      | 業務に依存しないものは shared                    |

## 判断に迷ったら

- 「データそのもの・見た目」→ entities、「ユーザーの行為」→ features、
  「画面の区画」→ widgets、「画面」→ pages、「業務と無関係」→ shared
- 登録フォームのように複数 feature から使う部品は、使われる側（下の層）に置く
