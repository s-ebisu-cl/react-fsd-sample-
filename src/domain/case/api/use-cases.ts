import { useQuery } from '@tanstack/react-query'
import { fetchCase, fetchCases } from './case-api'

// クエリキーは entity 内で一元管理する（factory パターン。文字列の散らかり防止）
export const caseKeys = {
  all: ['cases'] as const,
  detail: (id: string) => ['cases', id] as const,
}

// 読み取り系のフックは entity が持つ（「データの取得」は entity の関心事）
export function useCases() {
  return useQuery({ queryKey: caseKeys.all, queryFn: fetchCases })
}

export function useCase(id: string) {
  return useQuery({ queryKey: caseKeys.detail(id), queryFn: () => fetchCase(id) })
}
