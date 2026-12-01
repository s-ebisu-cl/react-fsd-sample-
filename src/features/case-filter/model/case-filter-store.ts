import { create } from 'zustand'
import type { CaseStatus } from '@/entities/case'

// 一覧の検索条件は「サーバーのデータ」ではなく「画面の状態」なので、
// TanStack Query ではなく Zustand の store で持つ（役割分担の見本）。
type CaseFilterState = {
  keyword: string
  status: CaseStatus | 'すべて'
  setKeyword: (value: string) => void
  setStatus: (value: CaseStatus | 'すべて') => void
  reset: () => void
}

export const useCaseFilterStore = create<CaseFilterState>((set) => ({
  keyword: '',
  status: 'すべて',
  setKeyword: (value) => set({ keyword: value }),
  setStatus: (value) => set({ status: value }),
  reset: () => set({ keyword: '', status: 'すべて' }),
}))
