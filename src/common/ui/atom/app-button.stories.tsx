import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppButton } from './app-button'

// 小さい部品（atom）。画面側は variant の選択だけを行い、色や形は直接指定しない。
const meta: Meta<typeof AppButton> = {
  title: 'Common/UI/Atom/AppButton',
  component: AppButton,
}

export default meta
type Story = StoryObj<typeof AppButton>

export const Primary: Story = { args: { children: '登録する' } }
export const Danger: Story = { args: { children: '削除する', variant: 'danger' } }
export const Text: Story = { args: { children: 'キャンセル', variant: 'text' } }
