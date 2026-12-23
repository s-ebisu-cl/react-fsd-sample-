import { Stack } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { PriorityChip, StatusChip } from './status-chip'

// feature/common/case の表示部品。ステータス・優先度の色はここで一元管理する。
const meta: Meta = {
  title: 'Entities/Case/StatusChip',
}

export default meta
type Story = StoryObj

export const Statuses: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <StatusChip status="未着手" />
      <StatusChip status="進行中" />
      <StatusChip status="保留" />
      <StatusChip status="完了" />
    </Stack>
  ),
}

export const Priorities: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <PriorityChip priority="高" />
      <PriorityChip priority="中" />
      <PriorityChip priority="低" />
    </Stack>
  ),
}
