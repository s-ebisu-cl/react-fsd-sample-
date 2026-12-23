import { Box, Card, CardContent, Typography } from '@mui/material'
import { CASE_STATUSES, type CaseItem } from '@/feature/common/case'
import { formatCurrency } from '@/common/lib/format'

// ダッシュボードは cases feature の「公開API（useCases フック）」経由でデータを受け取る。
// feature の内部ファイル（api/cases-api.ts 等）を直接 import しないのが境界の守り方。
export function StatCards({ cases }: { cases: CaseItem[] }) {
  const totalAmount = cases.reduce((sum, c) => sum + (c.amount ?? 0), 0)
  const cards: Array<{ label: string; value: string }> = [
    { label: '案件総数', value: `${cases.length}件` },
    { label: '金額合計', value: formatCurrency(totalAmount) },
    ...CASE_STATUSES.map((status) => ({
      label: status,
      value: `${cases.filter((c) => c.status === status).length}件`,
    })),
  ]
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(6, 1fr)' },
        gap: 2,
        mb: 3,
      }}
    >
      {cards.map((card) => (
        <Card key={card.label}>
          <CardContent>
            <Typography color="text.secondary">{card.label}</Typography>
            <Typography variant="h5">{card.value}</Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  )
}
