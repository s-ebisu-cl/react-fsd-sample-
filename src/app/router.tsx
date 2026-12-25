import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './layout'
import { DashboardPage } from '@/feature/dashboard'
import { CaseListPage } from '@/feature/case-list'
import { CaseDetailPage } from '@/feature/case-detail'
import { CaseCreatePage } from '@/feature/case-create'
import { CaseEditPage } from '@/feature/case-edit'
import { ClientListPage } from '@/feature/client-list'
import { ErrorState } from '@/common/ui/part/feedback'

// ルーティング定義は app/router.tsx に集約する。
// feature（画面）は下の層（feature/<業務>-common / common）を組み立てるだけ。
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
