import { EmptyState, ErrorState, LoadingState, PageHeader } from '@/shared/ui/feedback'
import { useClients } from '@/entities/client'
import { ClientTable } from '@/widgets/client-table'

export function ClientListPage() {
  const { data: clients, isLoading, isError } = useClients()

  if (isLoading) return <LoadingState />
  if (isError || !clients) return <ErrorState message="取引先の取得に失敗しました" />

  return (
    <>
      <PageHeader title="取引先一覧" />
      {clients.length === 0 ? <EmptyState message="取引先がありません" /> : <ClientTable clients={clients} />}
    </>
  )
}
