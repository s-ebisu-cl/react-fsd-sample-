import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/common/ui/molecule/feedback'
import { useCreateCase } from '../api/use-create-case'
import { CaseForm, toCaseInput } from '@/feature/common/case'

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
