import { useMutation, useQueryClient } from '@tanstack/react-query'
import { caseKeys, deleteCase } from '@/domain/case'

export function useDeleteCase() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteCase(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: caseKeys.all })
    },
  })
}
