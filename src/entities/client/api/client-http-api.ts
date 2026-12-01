import { listClients } from '@/shared/api/generated/endpoints'
import type { Client } from '../model/types'

// http モードの実装（Orval 生成クライアント経由）
export async function fetchClients(): Promise<Client[]> {
  const res = await listClients()
  return res.data
}
