import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CaseItem } from '@/feature/common/case'
import { StatCards } from './stat-cards'

const sampleCases: CaseItem[] = [
  {
    id: 'case-1',
    title: '見積書の作成・送付',
    clientName: 'サンプル商事',
    assignee: '田中',
    status: '進行中',
    priority: '高',
    dueDate: '2026-12-11',
    amount: 450000,
    notes: '',
    updatedAt: '2026-11-28T10:00:00+09:00',
  },
  {
    id: 'case-3',
    title: '契約更新の手続き',
    clientName: 'サンプル工業',
    assignee: '鈴木',
    status: '保留',
    priority: '中',
    dueDate: '2026-12-25',
    amount: 1200000,
    notes: '',
    updatedAt: '2026-11-20T15:00:00+09:00',
  },
  {
    id: 'case-4',
    title: '納品物の検収対応',
    clientName: 'サンプル物流',
    assignee: '田中',
    status: '完了',
    priority: '低',
    dueDate: '2026-11-04',
    amount: 280000,
    notes: '',
    updatedAt: '2026-11-04T17:00:00+09:00',
  },
]

const meta: Meta<typeof StatCards> = {
  title: 'Widgets/DashboardStats/StatCards',
  component: StatCards,
}

export default meta
type Story = StoryObj<typeof StatCards>

export const Default: Story = {
  args: { cases: sampleCases },
}

export const Empty: Story = {
  args: { cases: [] },
}
