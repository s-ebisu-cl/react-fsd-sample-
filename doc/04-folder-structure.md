# フォルダ構成（feature / domain / common）

このサンプルのフォルダ構成と、層・スライスのルール。
Feature-Sliced Design（FSD）の考え方を基に、フォルダ名は複数形・過去形を使わず
単数形に統一している。

## 層（上位 → 下位）

依存は下向きのみ。上の層は下の層を使えるが、逆は禁止。

```
src/
├── app/        組み立て（router / provider / layout、全体の UI 状態）
├── feature/    画面ごと。画面と、その画面専用の部品・操作・状態
├── domain/     業務ごと。業務データの単位（案件・取引先：型、取得、フォーム、表示部品）
└── common/     全体共通。業務に依存しない部品・基盤（ui 部品、api 基盤、lib、config）
```

- feature の各画面フォルダには、その画面でだけ使う部品（ui）、操作フック（api）、
  状態（model）を入れる。例：集計カードは `feature/dashboard/ui`、
  絞り込みは `feature/case-list/model` と `ui`、削除フックは `feature/case-detail/api`
- 複数の画面で使う業務部品は domain に置く。例：案件テーブルは一覧とダッシュボードで
  共用するため `domain/case/ui/case-table.tsx`
- domain は common を使う（生成クライアントや共通部品）が、common は domain を知らない。
  汎用部品に業務知識を持ち込まないための境界

## スライスとセグメント

- 層の中は画面・業務の意味で切る（スライス）：`feature/case-list`、`domain/case` など
- スライスの中は技術区分で統一（セグメント）：`ui / api / model`
- 他スライスからは `index.ts`（公開API）経由でのみ参照する。内部ファイルへの直接 import は禁止
- 同じ層のスライス同士は import しない。連携が必要なら上の層（app）で組み立てるか、
  共用部品を下の層（domain / common）へ移す

## 前サンプル（bulletproof-react 流）との対応

| 前の置き場所                                | 今の置き場所                                             | 理由                                             |
| ------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------ |
| app/routes/*（画面）                        | feature/*                                                | 画面ごとのフォルダは feature                     |
| features/cases/api の取得系                 | domain/case/api                                          | 「データの取得」は業務（domain）の関心事         |
| features/cases/api の登録・更新・削除フック | feature/case-create・case-edit・case-detail の api       | 操作は使う画面のフォルダに入れる                 |
| features/cases/components/case-form         | domain/case/ui                                           | 登録と編集で共有するため、下の層（domain）に置く |
| features/cases/components/case-table        | domain/case/ui                                           | 一覧とダッシュボードで共用する業務部品           |
| features/cases/stores（絞り込み）           | feature/case-list/model                                  | 一覧画面専用の状態はその画面フォルダへ           |
| components/*（共通部品）                    | common/ui、ただし案件専用の StatusChip は domain/case/ui | 業務専用かどうかで置き場所が変わる               |
| lib / utils / config                        | common/api、common/lib、common/config                    | 業務に依存しないものは common                    |

## 判断に迷ったら

- 「画面」→ feature、「業務データ・業務部品」→ domain、「業務と無関係」→ common
- その画面でしか使わないものは feature の画面フォルダへ、複数画面で使う業務部品は domain へ、
  業務に依存しない汎用部品は common へ
- フォルダ名は複数形・過去形を使わない（pages ではなく feature、shared ではなく common）
