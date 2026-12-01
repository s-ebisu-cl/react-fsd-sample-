import { create } from 'zustand'

// アプリ全体で共有するUI状態（サイドバーの開閉など）は src/stores に置く。
// feature 固有の状態は features/*/stores 側に置くのが bulletproof の流儀。
type UiState = {
  sidebarOpen: boolean
  toggleSidebar: () => void
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}))
