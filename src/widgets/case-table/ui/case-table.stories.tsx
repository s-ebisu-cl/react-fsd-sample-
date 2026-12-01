import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import type { CaseItem } from '@/entities/case'
import { CaseTable } from './case-table'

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
    id: 'case-2',
    title: '月次報告書の提出',
    clientName: '社内',
    assignee: '佐藤',
    status: '未着手',
    priority: '中',
    dueDate: '2026-12-20',
    amount: null,
    notes: '',
    updatedAt: '2026-11-25T09:30:00+09:00',
  },
]

const meta: Meta<typeof CaseTable> = {
  title: 'Widgets/CaseTable/CaseTable',
  component: CaseTable,
  // 行クリックで遷移するため、story では MemoryRouter で包む
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof CaseTable>

export const Default: Story = {
  args: { cases: sampleCases },
}

export const Empty: Story = {
  args: { cases: [] },
}
