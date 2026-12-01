import { PGlite } from '@electric-sql/pglite'

// 「Node 上で起動できる Postgres」として PGlite を使う。
// 実物の PostgreSQL を WASM 化したもので、別途 DB サーバーのインストールなしに
// Node プロセスの中で Postgres の SQL がそのまま動く。
// 実案件で本物の PostgreSQL に替える場合は、この層を pg (node-postgres) の
// Pool に差し替えるだけで、SQL 文はほぼそのまま使える。

export const db = new PGlite() // インメモリ（起動するたびにまっさらな状態）

export async function initDb(): Promise<void> {
  // 起動時に毎回 seed を投入する方式：テーブルを作り直して初期データを入れる
  await db.exec(`
    DROP TABLE IF EXISTS cases;
    DROP TABLE IF EXISTS clients;

    CREATE TABLE clients (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      industry TEXT NOT NULL,
      contact_person TEXT NOT NULL,
      phone TEXT NOT NULL
    );

    CREATE TABLE cases (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      client_name TEXT NOT NULL,
      assignee TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('未着手', '進行中', '保留', '完了')),
      priority TEXT NOT NULL CHECK (priority IN ('高', '中', '低')),
      due_date DATE NOT NULL,
      amount INTEGER,
      notes TEXT NOT NULL DEFAULT '',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `)

  await db.exec(`
    INSERT INTO clients (id, name, industry, contact_person, phone) VALUES
      ('client-1', 'サンプル商事', '卸売', '山田', '03-0000-0001'),
      ('client-2', 'サンプル工業', '製造', '高橋', '06-0000-0002'),
      ('client-3', 'サンプル物流', '物流', '伊藤', '052-000-0003');

    INSERT INTO cases (id, title, client_name, assignee, status, priority, due_date, amount, notes, updated_at) VALUES
      ('case-1', '見積書の作成・送付', 'サンプル商事', '田中', '進行中', '高', '2026-12-11', 450000, '先方担当者へ送付後、電話でフォローする。', '2026-11-28T10:00:00+09:00'),
      ('case-2', '月次報告書の提出', '社内', '佐藤', '未着手', '中', '2026-12-20', NULL, '', '2026-11-25T09:30:00+09:00'),
      ('case-3', '契約更新の手続き', 'サンプル工業', '鈴木', '保留', '中', '2026-12-25', 1200000, '条件面の社内承認待ち。', '2026-11-20T15:00:00+09:00'),
      ('case-4', '納品物の検収対応', 'サンプル物流', '田中', '完了', '低', '2026-11-04', 280000, '', '2026-11-04T17:00:00+09:00'),
      ('case-5', '定例会議の日程調整', '社内', '佐藤', '進行中', '低', '2026-12-05', NULL, '候補日を3つ提示済み。', '2026-11-29T11:00:00+09:00'),
      ('case-6', '請求書発行と入金確認', 'サンプル商事', '鈴木', '未着手', '高', '2026-12-15', 680000, '', '2026-11-27T13:00:00+09:00'),
      ('case-7', '保守契約の見積依頼対応', 'サンプル物流', '田中', '進行中', '中', '2026-12-18', 320000, '', '2026-11-26T10:30:00+09:00'),
      ('case-8', '年次棚卸の立会い', 'サンプル工業', '佐藤', '未着手', '低', '2026-12-28', NULL, '', '2026-11-24T16:00:00+09:00');
  `)
}
