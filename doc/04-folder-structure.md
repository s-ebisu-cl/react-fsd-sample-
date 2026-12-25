# フォルダ構成（feature / feature/<業務>-common / common）

このサンプルのフォルダ構成と、層・スライスのルール。
Feature-Sliced Design（FSD）の考え方を基に、フォルダ名は複数形・過去形を使わず
単数形に統一している。

## 層（上位 → 下位）

依存は下向きのみ。上の層は下の層を使えるが、逆は禁止。

```
src/
├── app/            組み立て（router / provider / layout、全体の UI 状態）
├── feature/        画面ごと。画面と、その画面専用の部品・操作・状態
│   ├── dashboard/、case-list/、case-detail/、case-create/、case-edit/、client-list/（画面）
│   ├── case-common/    案件業務の共通（型、取得、フォーム、表示部品）
│   └── client-common/  取引先業務の共通
└── common/         全体共通。業務に依存しない部品・基盤（ui 部品、api 基盤、lib、config）
```

- feature の各画面フォルダには、その画面でだけ使う部品（ui）、操作フック（api）、
  状態（model）を入れる。例：集計カードは `feature/dashboard/ui`、
  絞り込みは `feature/case-list/model` と `ui`、削除フックは `feature/case-detail/api`
- 複数の画面で使う業務部品・業務データは `feature/<業務>-common` に置く。
  例：案件テーブルは一覧とダッシュボードで共用するため `feature/case-common/ui/case-table.tsx`
- `feature/<業務>-common` は全体共通の `common` を使う（生成クライアントや共通部品）が、
  `common` は業務を知らない。汎用部品に業務知識を持ち込まないための境界
- `feature/<業務>-common` は画面フォルダを import できない。画面側が業務共通を使う一方向のみ

## スライスとセグメント

- 層の中は画面・業務の意味で切る（スライス）：`feature/case-list`、`feature/case-common` など
- スライスの中は技術区分で統一（セグメント）：`ui / api / model`
- 業務フォルダへは `index.ts`（公開API）経由でのみ参照する。内部ファイルへの直接 import は禁止
- 画面フォルダ同士は import しない。連携が必要なら上の層（app）で組み立てるか、
  共用部品を `feature/<業務>-common`（業務）か `common`（全体共通）へ移す
- 業務フォルダ同士（`feature/case-common` と `feature/client-common`）も直接 import しない

## 前サンプル（bulletproof-react 流）との対応

| 前の置き場所                                | 今の置き場所                                                     | 理由                                     |
| ------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------- |
| app/routes/*（画面）                        | feature/*                                                        | 画面ごとのフォルダは feature             |
| features/cases/api の取得系                 | feature/case-common/api                                          | 「データの取得」は業務共通の関心事       |
| features/cases/api の登録・更新・削除フック | feature/case-create・case-edit・case-detail の api               | 操作は使う画面のフォルダに入れる         |
| features/cases/components/case-form         | feature/case-common/ui                                           | 登録と編集で共有するため、業務共通に置く |
| features/cases/components/case-table        | feature/case-common/ui                                           | 一覧とダッシュボードで共用する業務部品   |
| features/cases/stores（絞り込み）           | feature/case-list/model                                          | 一覧画面専用の状態はその画面フォルダへ   |
| components/*（共通部品）                    | common/ui、ただし案件専用の StatusChip は feature/case-common/ui | 業務専用かどうかで置き場所が変わる       |
| lib / utils / config                        | common/api、common/lib、common/config                            | 業務に依存しないものは common            |

## 複数画面で共通の画面部分の置き場

部品が「業務を知っているかどうか」で分けるのが一般的である。

| 部品の種類               | 例                                             | 置き場所                                                                                                                       |
| ------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 業務を知らない部品       | ボタン、入力欄、ダイアログ、レイアウト枠       | `common/ui`（デザインシステム・Storybook の対象）                                                                              |
| 業務を知っている共通部品 | 案件テーブル、ステータスチップ、取引先セレクタ | `feature/<業務>-common/ui`（複数画面で使われても業務に属する）                                                                 |
| 画面の大きな区画         | ヘッダー、サイドバー、検索パネル一式           | FSD では widgets 層。実務では、使う画面が1つなら画面フォルダ内に置き、複数画面で使うようになったら共通側へ昇格させる運用も多い |

昇格の基準には「3回目の法則」がよく使われる。1画面で使う間はその画面フォルダ内、
2画面目で必要になったらコピーか共通化を検討、3画面目で共通置き場へ移す。
最初から全部を共通化すると、使われていない部品や、画面ごとの微妙な違いを吸収するための
props だらけの部品が増えるため、遅めの共通化が好まれる傾向がある。

このサンプルでは、案件テーブルを `feature/case-common/ui` に置いており、この分け方に沿っている。

## 判断に迷ったら

- 「画面」→ feature、「業務データ・業務部品」→ feature/<業務>-common、「業務と無関係」→ common
- その画面でしか使わないものは feature の画面フォルダへ、複数画面で使う業務部品は
  feature/<業務>-common へ、業務に依存しない汎用部品は common へ
- フォルダ名は複数形・過去形を使わない（pages ではなく feature、shared ではなく common）
