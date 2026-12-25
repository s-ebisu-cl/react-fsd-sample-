import { useMutation, useQueryClient } from '@tanstack/react-query'
import { caseKeys, deleteCase } from '@/feature/case-common'

export function useDeleteCase() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteCase(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: caseKeys.all })
    },
  })
}
