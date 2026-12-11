import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './layout'
import { DashboardPage } from '@/pages/dashboard'
import { CaseListPage } from '@/pages/case-list'
import { CaseDetailPage } from '@/pages/case-detail'
import { CaseCreatePage } from '@/pages/case-create'
import { CaseEditPage } from '@/pages/case-edit'
import { ClientListPage } from '@/pages/client-list'
import { ErrorState } from '@/shared/ui/feedback'

// ルーティング定義は app/router.tsx に集約する。
// pages は下の層（widgets / features / entities / shared）を組み立てるだけ。
// basename はビルド時の base（GitHub Pages では /<リポジトリ名>/）に合わせる。
// これがないと Pages のサブパス配信で全画面「ページが見つかりません」になる。
export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { index: true, element: <DashboardPage /> },
        { path: 'cases', element: <CaseListPage /> },
        { path: 'cases/new', element: <CaseCreatePage /> },
        { path: 'cases/:id', element: <CaseDetailPage /> },
        { path: 'cases/:id/edit', element: <CaseEditPage /> },
        { path: 'clients', element: <ClientListPage /> },
        { path: '*', element: <ErrorState message="ページが見つかりません" /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)
