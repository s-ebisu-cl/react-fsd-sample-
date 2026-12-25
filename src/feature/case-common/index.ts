// feature/case-common の公開API。外の層はこの index.ts 経由でのみ参照する（内部ファイルへの直接 import は禁止）
export {
  CASE_PRIORITIES,
  CASE_STATUSES,
  type CaseInput,
  type CaseItem,
  type CasePriority,
  type CaseStatus,
} from './model/types'
export { caseFormSchema, type CaseFormValues } from './model/schema'
export { createCase, deleteCase, fetchCase, fetchCases, updateCase } from './api/case-api'
export { caseKeys, useCase, useCases } from './api/use-cases'
export { CaseForm, toCaseInput } from './ui/case-form'
export { PriorityChip, StatusChip } from './ui/status-chip'
export { CaseTable } from './ui/case-table'
