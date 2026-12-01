import { useNavigate, useParams } from 'react-router-dom'
import { ErrorState, LoadingState, PageHeader } from '@/shared/ui/feedback'
import { useCase } from '@/entities/case'
import { useUpdateCase } from '@/features/case-update'
import { CaseForm, toCaseInput } from '@/entities/case'

export function CaseEditPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data: caseItem, isLoading, isError } = useCase(id)
  const updateCase = useUpdateCase(id)

  if (isLoading) return <LoadingState />
  if (isError || !caseItem) return <ErrorState message="案件が見つかりません" />

  return (
    <>
      <PageHeader title="案件の編集" />
      <CaseForm
        initial={caseItem}
        submitting={updateCase.isPending}
        onCancel={() => navigate(`/cases/${id}`)}
        onSubmit={(values) => {
          updateCase.mutate(toCaseInput(values), {
            onSuccess: () => navigate(`/cases/${id}`),
          })
        }}
      />
    </>
  )
}
