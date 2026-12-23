import { Box, CircularProgress, Typography } from '@mui/material'
import type { ReactNode } from 'react'

// 中くらいの部品（molecule）：見出しと操作ボタン、状態表示など、画面で繰り返す定型の組み合わせ。
// 特定の業務に依存する部品は feature/common/*/ui か feature 側に置く。

export function PageHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
      <Typography variant="h5" component="h1" fontWeight="bold">
        {title}
      </Typography>
      {action}
    </Box>
  )
}

export function LoadingState() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
      <CircularProgress />
    </Box>
  )
}

export function ErrorState({ message }: { message: string }) {
  return (
    <Box sx={{ py: 8, textAlign: 'center' }}>
      <Typography color="error">{message}</Typography>
    </Box>
  )
}

export function EmptyState({ message }: { message: string }) {
  return (
    <Box sx={{ py: 8, textAlign: 'center' }}>
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  )
}
