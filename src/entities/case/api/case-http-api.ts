import {
  createCase as apiCreateCase,
  deleteCase as apiDeleteCase,
  getCase as apiGetCase,
  listCases,
  updateCase as apiUpdateCase,
} from '@/shared/api/generated/endpoints'
import type { CaseInput, CaseItem } from '../model/types'

// http モードの実装。通信は OpenAPI から Orval で生成したクライアント
// （src/shared/api/generated）に委ね、手書きの fetch は持たない。
// 生成型と entity の型は構造が同一のため、そのまま受け渡せる。
// 呼び出し側（フック）はこのファイルの関数名だけに依存する。

export async function fetchCases(): Promise<CaseItem[]> {
  const res = await listCases()
  return res.data
}

export async function fetchCase(id: string): Promise<CaseItem> {
  const res = await apiGetCase(id)
  if (res.status !== 200) throw new Error('案件が見つかりません')
  return res.data
}

export async function createCase(input: CaseInput): Promise<CaseItem> {
  const res = await apiCreateCase(input)
  return res.data
}

export async function updateCase(id: string, input: CaseInput): Promise<CaseItem> {
  const res = await apiUpdateCase(id, input)
  if (res.status !== 200) throw new Error('案件が見つかりません')
  return res.data
}

export async function deleteCase(id: string): Promise<void> {
  await apiDeleteCase(id)
}
