import { useNavigate } from 'react-router-dom'
import { PriorityChip, StatusChip } from './status-chip'
import { formatCurrency, formatDate } from '@/common/lib/format'
import { DataTable, type DataTableColumn } from '@/common/ui/block/data-table'
import type { CaseItem } from '../model/types'

// 大きい共通部品（DataTable）の「特化」：表の枠組みは共通部品に任せ、
// ここでは案件という業務の列定義だけを与える。業務を知るのは feature/<業務>-common 側だけである。
const COLUMNS: DataTableColumn<CaseItem>[] = [
  { key: 'title', header: '件名', render: (c) => c.title },
  { key: 'clientName', header: '取引先', render: (c) => c.clientName },
  { key: 'assignee', header: '担当者', render: (c) => c.assignee },
  { key: 'status', header: 'ステータス', render: (c) => <StatusChip status={c.status} /> },
  { key: 'priority', header: '優先度', render: (c) => <PriorityChip priority={c.priority} /> },
  { key: 'dueDate', header: '期日', render: (c) => formatDate(c.dueDate) },
  { key: 'amount', header: '金額', align: 'right', render: (c) => formatCurrency(c.amount) },
]

export function CaseTable({ cases }: { cases: CaseItem[] }) {
  const navigate = useNavigate()
  return (
    <DataTable columns={COLUMNS} rows={cases} rowKey={(c) => c.id} onRowClick={(c) => navigate(`/cases/${c.id}`)} />
  )
}
