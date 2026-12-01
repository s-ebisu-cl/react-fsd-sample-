import { getLocalDb } from '@/shared/api/local-db'
import type { Client } from '../model/types'

// ブラウザ内蔵 Postgres（PGlite）版
export async function fetchClients(): Promise<Client[]> {
  const db = await getLocalDb()
  const { rows } = await db.query<Client>(
    `SELECT id, name, industry, contact_person AS "contactPerson", phone FROM clients ORDER BY id`,
  )
  return rows
}
