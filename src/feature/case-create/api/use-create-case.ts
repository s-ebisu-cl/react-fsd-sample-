import { useMutation, useQueryClient } from '@tanstack/react-query'
import { caseKeys, createCase, type CaseInput } from '@/feature/common/case'

// 「案件を登録する」というユーザー操作は feature の関心事。
// 実データの書き込み自体は entity の createCase に委ね、ここは mutation とキャッシュ無効化を担う。
export function useCreateCase() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CaseInput) => createCase(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: caseKeys.all })
    },
  })
}
