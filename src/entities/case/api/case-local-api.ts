import { getLocalDb } from '@/shared/api/local-db'
import type { CaseInput, CaseItem } from '../model/types'

// ブラウザ内蔵 Postgres（PGlite）版のデータ層。
// server/index.ts のエンドポイントと同じ SQL を、ブラウザの中で直接実行する。
// 返却形（カラムの alias）はサーバー版と揃えてある。

const CASE_COLUMNS = `
  id,
  title,
  client_name AS "clientName",
  assignee,
  status,
  priority,
  to_char(due_date, 'YYYY-MM-DD') AS "dueDate",
  amount,
  notes,
  updated_at::text AS "updatedAt"
`

export async function fetchCases(): Promise<CaseItem[]> {
  const db = await getLocalDb()
  const { rows } = await db.query<CaseItem>(`SELECT ${CASE_COLUMNS} FROM cases ORDER BY updated_at DESC`)
  return rows
}

export async function fetchCase(id: string): Promise<CaseItem> {
  const db = await getLocalDb()
  const { rows } = await db.query<CaseItem>(`SELECT ${CASE_COLUMNS} FROM cases WHERE id = $1`, [id])
  if (rows.length === 0) throw new Error('案件が見つかりません')
  return rows[0]
}

export async function createCase(input: CaseInput): Promise<CaseItem> {
  const db = await getLocalDb()
  const id = `case-${Date.now()}`
  const { rows } = await db.query<CaseItem>(
    `INSERT INTO cases (id, title, client_name, assignee, status, priority, due_date, amount, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING ${CASE_COLUMNS}`,
    [
      id,
      input.title,
      input.clientName,
      input.assignee,
      input.status,
      input.priority,
      input.dueDate,
      input.amount,
      input.notes,
    ],
  )
  return rows[0]
}

export async function updateCase(id: string, input: CaseInput): Promise<CaseItem> {
  const db = await getLocalDb()
  const { rows } = await db.query<CaseItem>(
    `UPDATE cases
     SET title = $2, client_name = $3, assignee = $4, status = $5, priority = $6,
         due_date = $7, amount = $8, notes = $9, updated_at = now()
     WHERE id = $1
     RETURNING ${CASE_COLUMNS}`,
    [
      id,
      input.title,
      input.clientName,
      input.assignee,
      input.status,
      input.priority,
      input.dueDate,
      input.amount,
      input.notes,
    ],
  )
  if (rows.length === 0) throw new Error('案件が見つかりません')
  return rows[0]
}

export async function deleteCase(id: string): Promise<void> {
  const db = await getLocalDb()
  const result = await db.query('DELETE FROM cases WHERE id = $1', [id])
  if (result.affectedRows === 0) throw new Error('案件が見つかりません')
}
