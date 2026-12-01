import { QueryClientProvider } from '@tanstack/react-query'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import type { ReactNode } from 'react'
import { queryClient } from '@/shared/api/query-client'

const theme = createTheme({
  palette: { mode: 'light', primary: { main: '#1565c0' } },
  typography: { fontFamily: '"Hiragino Sans", "Noto Sans JP", sans-serif' },
})

// アプリ全体に効く Provider（データ取得・テーマ等）の合成は app/provider.tsx に集約する
export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  )
}
