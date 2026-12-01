import { Button } from '@mui/material'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { EmptyState, ErrorState, LoadingState, PageHeader } from '@/shared/ui/feedback'
import { useCases } from '@/entities/case'
import { CaseFilterBar } from '@/features/case-filter'
import { CaseTable } from '@/widgets/case-table'
import { useCaseFilterStore } from '@/features/case-filter'

export function CaseListPage() {
  const navigate = useNavigate()
  const { data: cases, isLoading, isError } = useCases()
  const keyword = useCaseFilterStore((s) => s.keyword)
  const status = useCaseFilterStore((s) => s.status)

  // 絞り込みはクライアント側で実施（サーバー状態×画面状態の組み合わせの見本）
  const filtered = useMemo(() => {
    if (!cases) return []
    return cases.filter((c) => {
      const matchesKeyword =
        keyword === '' || c.title.includes(keyword) || c.clientName.includes(keyword) || c.assignee.includes(keyword)
      const matchesStatus = status === 'すべて' || c.status === status
      return matchesKeyword && matchesStatus
    })
  }, [cases, keyword, status])

  if (isLoading) return <LoadingState />
  if (isError) return <ErrorState message="案件の取得に失敗しました" />

  return (
    <>
      <PageHeader
        title="案件一覧"
        action={
          <Button variant="contained" onClick={() => navigate('/cases/new')}>
            新規登録
          </Button>
        }
      />
      <CaseFilterBar />
      {filtered.length === 0 ? <EmptyState message="該当する案件がありません" /> : <CaseTable cases={filtered} />}
    </>
  )
}
