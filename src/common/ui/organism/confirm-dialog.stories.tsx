import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfirmDialog } from './confirm-dialog'

// common/ui の共通部品。削除確認などの定型ダイアログはこれを使い回し、画面ごとに作らない。
const meta: Meta<typeof ConfirmDialog> = {
  title: 'Common/UI/Organism/ConfirmDialog',
  component: ConfirmDialog,
}

export default meta
type Story = StoryObj<typeof ConfirmDialog>

export const DeleteCase: Story = {
  args: {
    open: true,
    title: '案件を削除しますか？',
    message: '「見積書の作成・送付」を削除します。この操作は取り消せません。',
    onCancel: () => {},
    onConfirm: () => {},
  },
}
