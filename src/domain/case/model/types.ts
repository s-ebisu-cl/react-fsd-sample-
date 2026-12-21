export const CASE_STATUSES = ['未着手', '進行中', '保留', '完了'] as const
export type CaseStatus = (typeof CASE_STATUSES)[number]

export const CASE_PRIORITIES = ['高', '中', '低'] as const
export type CasePriority = (typeof CASE_PRIORITIES)[number]

export type CaseItem = {
  id: string
  title: string
  clientName: string
  assignee: string
  status: CaseStatus
  priority: CasePriority
  dueDate: string // YYYY-MM-DD
  amount: number | null
  notes: string
  updatedAt: string // ISO 8601
}

export type CaseInput = Omit<CaseItem, 'id' | 'updatedAt'>
