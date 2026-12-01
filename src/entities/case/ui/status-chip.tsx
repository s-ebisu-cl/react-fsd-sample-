import { Chip } from '@mui/material'
import type { CasePriority, CaseStatus } from '@/entities/case/model/types'

// ステータス・優先度の表示色はアプリ全体で統一するため、共通部品として切り出す
const STATUS_COLORS: Record<CaseStatus, 'default' | 'primary' | 'warning' | 'success'> = {
  未着手: 'default',
  進行中: 'primary',
  保留: 'warning',
  完了: 'success',
}

export function StatusChip({ status }: { status: CaseStatus }) {
  return <Chip label={status} color={STATUS_COLORS[status]} size="small" />
}

const PRIORITY_COLORS: Record<CasePriority, 'error' | 'warning' | 'default'> = {
  高: 'error',
  中: 'warning',
  低: 'default',
}

export function PriorityChip({ priority }: { priority: CasePriority }) {
  return <Chip label={priority} color={PRIORITY_COLORS[priority]} size="small" variant="outlined" />
}
