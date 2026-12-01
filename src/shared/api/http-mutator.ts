import { env } from '@/shared/config/env'

// Orval 生成クライアントが使う fetch 実装（mutator）。
// URL の解決・エラー処理など「通信の共通作法」はここに集約し、
// 生成コード側には持たせない。
// 戻り値は Orval の fetch クライアントの作法に合わせ { data, status, headers } で返す。
export async function customFetch<T>(url: string, options: RequestInit): Promise<T> {
  const res = await fetch(`${env.apiBaseUrl}${url}`, options)
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`)
  }
  const data = res.status === 204 ? undefined : await res.json()
  return { data, status: res.status, headers: res.headers } as T
}
