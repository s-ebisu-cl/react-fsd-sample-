import { AppBar, Box, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { NavLink, Outlet } from 'react-router-dom'
import { useUiStore } from '@/app/model/ui-store'
import { useCaseFilterStore } from '@/features/case-filter'

const DRAWER_WIDTH = 220

const NAV_ITEMS = [
  { to: '/', label: 'ダッシュボード' },
  { to: '/cases', label: '案件一覧' },
  { to: '/clients', label: '取引先一覧' },
]

// 全画面共通のレイアウト（ヘッダー＋サイドメニュー＋本文）。
// サイドバーの開閉状態は全体UIストア（src/stores/ui-store.ts）が持つ。
export function AppLayout() {
  const sidebarOpen = useUiStore((s) => s.sidebarOpen)
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const resetCaseFilter = useCaseFilterStore((s) => s.reset)

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={toggleSidebar} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6">業務アプリ（構成サンプル）</Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="persistent"
        open={sidebarOpen}
        sx={{
          width: sidebarOpen ? DRAWER_WIDTH : 0,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <List>
          {NAV_ITEMS.map((item) => (
            <ListItemButton
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.to === '/'}
              // 入り口による保持ポリシー：メニューから案件一覧へ入るときは「新しい作業」として
              // 絞り込み条件をリセットする。詳細からブラウザの戻るで戻る場合は store が
              // そのまま残るので条件は保持される（docs/06-state-policy.md）。
              onClick={item.to === '/cases' ? resetCaseFilter : undefined}
              sx={{ '&.active': { bgcolor: 'action.selected', fontWeight: 'bold' } }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  )
}
