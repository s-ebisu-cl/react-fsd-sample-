import { create } from 'zustand'

// アプリ全体で共有するUI状態（サイドバーの開閉など）は src/stores に置く。
// 画面固有の状態は feature 側（各画面フォルダの model）に置く。
type UiState = {
  sidebarOpen: boolean
  toggleSidebar: () => void
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}))
