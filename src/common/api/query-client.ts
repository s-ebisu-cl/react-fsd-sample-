import { QueryClient } from '@tanstack/react-query'

// サーバー状態（APIデータ）のキャッシュ設定はここに集約する。
// 業務アプリでは「一覧は少し古くてもよいが、詳細は都度確認」など
// 画面の性質に合わせて staleTime を調整するのが定石。
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})
