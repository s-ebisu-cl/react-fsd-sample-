import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ConfirmDialog } from '@/common/ui/organism/confirm-dialog'
import { ErrorState, LoadingState, PageHeader } from '@/common/ui/molecule/feedback'
import { PriorityChip, StatusChip } from '@/feature/common/case'
import { useCase } from '@/feature/common/case'
import { useDeleteCase } from '../api/use-delete-case'
import { formatCurrency, formatDate } from '@/common/lib/format'

export function CaseDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data: caseItem, isLoading, isError } = useCase(id)
  const deleteCase = useDeleteCase()
  const [confirmOpen, setConfirmOpen] = useState(false)

  if (isLoading) return <LoadingState />
  if (isError || !caseItem) return <ErrorState message="案件が見つかりません" />

  const handleDelete = () => {
    deleteCase.mutate(id, {
      onSuccess: () => navigate('/cases'),
    })
  }

  const rows: Array<[string, React.ReactNode]> = [
    ['取引先', caseItem.clientName],
    ['担当者', caseItem.assignee],
    ['ステータス', <StatusChip key="status" status={caseItem.status} />],
    ['優先度', <PriorityChip key="priority" priority={caseItem.priority} />],
    ['期日', formatDate(caseItem.dueDate)],
    ['金額', formatCurrency(caseItem.amount)],
    ['備考', caseItem.notes || '—'],
  ]

  return (
    <>
      <PageHeader
        title={caseItem.title}
        action={
          <Stack direction="row" spacing={1}>
            <Button variant="contained" onClick={() => navigate(`/cases/${id}/edit`)}>
              編集
            </Button>
            <Button color="error" variant="outlined" onClick={() => setConfirmOpen(true)}>
              削除
            </Button>
          </Stack>
        }
      />
      <Paper sx={{ p: 3, maxWidth: 720 }}>
        <Stack spacing={2}>
          {rows.map(([label, value]) => (
            <Box key={label} sx={{ display: 'flex', gap: 3 }}>
              <Typography sx={{ width: 100, color: 'text.secondary' }}>{label}</Typography>
              <Typography component="div">{value}</Typography>
            </Box>
          ))}
        </Stack>
      </Paper>
      <ConfirmDialog
        open={confirmOpen}
        title="案件を削除しますか"
        message={`「${caseItem.title}」を削除します。この操作は取り消せません。`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
      />
    </>
  )
}
