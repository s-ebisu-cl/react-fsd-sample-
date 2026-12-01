import express from 'express'
import { db, initDb } from './db.js'

const PORT = 3001

// フロント側の型（features/cases/types/case.ts）と揃えた返却形にする。
// 日付は to_char で 'YYYY-MM-DD' 文字列に固定し、ドライバの型変換に依存しない。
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

type CaseBody = {
  title: string
  clientName: string
  assignee: string
  status: string
  priority: string
  dueDate: string
  amount: number | null
  notes: string
}

async function main() {
  await initDb()
  console.log('[server] DB initialized (schema + seed)')

  const app = express()
  app.use(express.json())

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true })
  })

  app.get('/api/cases', async (_req, res) => {
    const { rows } = await db.query(`SELECT ${CASE_COLUMNS} FROM cases ORDER BY updated_at DESC`)
    res.json(rows)
  })

  app.get('/api/cases/:id', async (req, res) => {
    const { rows } = await db.query(`SELECT ${CASE_COLUMNS} FROM cases WHERE id = $1`, [req.params.id])
    if (rows.length === 0) {
      res.status(404).json({ message: '案件が見つかりません' })
      return
    }
    res.json(rows[0])
  })

  app.post('/api/cases', async (req, res) => {
    const body = req.body as CaseBody
    const id = `case-${Date.now()}`
    const { rows } = await db.query(
      `INSERT INTO cases (id, title, client_name, assignee, status, priority, due_date, amount, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING ${CASE_COLUMNS}`,
      [
        id,
        body.title,
        body.clientName,
        body.assignee,
        body.status,
        body.priority,
        body.dueDate,
        body.amount,
        body.notes ?? '',
      ],
    )
    res.status(201).json(rows[0])
  })

  app.put('/api/cases/:id', async (req, res) => {
    const body = req.body as CaseBody
    const { rows } = await db.query(
      `UPDATE cases
       SET title = $2, client_name = $3, assignee = $4, status = $5, priority = $6,
           due_date = $7, amount = $8, notes = $9, updated_at = now()
       WHERE id = $1
       RETURNING ${CASE_COLUMNS}`,
      [
        req.params.id,
        body.title,
        body.clientName,
        body.assignee,
        body.status,
        body.priority,
        body.dueDate,
        body.amount,
        body.notes ?? '',
      ],
    )
    if (rows.length === 0) {
      res.status(404).json({ message: '案件が見つかりません' })
      return
    }
    res.json(rows[0])
  })

  app.delete('/api/cases/:id', async (req, res) => {
    const result = await db.query('DELETE FROM cases WHERE id = $1', [req.params.id])
    if (result.affectedRows === 0) {
      res.status(404).json({ message: '案件が見つかりません' })
      return
    }
    res.status(204).end()
  })

  app.get('/api/clients', async (_req, res) => {
    const { rows } = await db.query(
      `SELECT id, name, industry, contact_person AS "contactPerson", phone FROM clients ORDER BY id`,
    )
    res.json(rows)
  })

  app.listen(PORT, () => {
    console.log(`[server] API listening on http://localhost:${PORT}`)
  })
}

main().catch((err) => {
  console.error('[server] failed to start', err)
  process.exit(1)
})
