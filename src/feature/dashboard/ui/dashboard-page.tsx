import { Typography } from '@mui/material'
import { EmptyState, ErrorState, LoadingState, PageHeader } from '@/common/ui/molecule/feedback'
import { useCases } from '@/feature/common/case'
import { CaseTable } from '@/feature/common/case'
import { StatCards } from './stat-cards'

// ルート（画面）は app/routes に置き、feature の部品やフックを組み合わせて画面を構成する。
// 画面固有のロジックが育ってきたら feature 側へ寄せていく。
export function DashboardPage() {
  const { data: cases, isLoading, isError } = useCases()

  if (isLoading) return <LoadingState />
  if (isError || !cases) return <ErrorState message="データの取得に失敗しました" />

  return (
    <>
      <PageHeader title="ダッシュボード" />
      <StatCards cases={cases} />
      <Typography variant="h6" sx={{ mb: 2 }}>
        最近更新された案件
      </Typography>
      {cases.length === 0 ? <EmptyState message="案件がありません" /> : <CaseTable cases={cases.slice(0, 5)} />}
    </>
  )
}
