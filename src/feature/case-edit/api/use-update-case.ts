import { useMutation, useQueryClient } from '@tanstack/react-query'
import { caseKeys, updateCase, type CaseInput } from '@/feature/common/case'

export function useUpdateCase(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CaseInput) => updateCase(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: caseKeys.all })
      void queryClient.invalidateQueries({ queryKey: caseKeys.detail(id) })
    },
  })
}
