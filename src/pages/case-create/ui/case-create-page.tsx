import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/shared/ui/feedback'
import { useCreateCase } from '@/features/case-create'
import { CaseForm, toCaseInput } from '@/entities/case'

export function CaseCreatePage() {
  const navigate = useNavigate()
  const createCase = useCreateCase()

  return (
    <>
      <PageHeader title="案件の新規登録" />
      <CaseForm
        submitting={createCase.isPending}
        onCancel={() => navigate('/cases')}
        onSubmit={(values) => {
          createCase.mutate(toCaseInput(values), {
            onSuccess: () => navigate('/cases'),
          })
        }}
      />
    </>
  )
}
