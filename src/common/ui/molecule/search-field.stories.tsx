import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { SearchField } from './search-field'

// 中くらいの部品（molecule）。検索アイコンとクリアボタンを内蔵する検索入力。
const meta: Meta<typeof SearchField> = {
  title: 'Common/UI/Molecule/SearchField',
  component: SearchField,
}

export default meta
type Story = StoryObj<typeof SearchField>

export const Default: Story = {
  render: function Render() {
    const [value, setValue] = useState('田中')
    return <SearchField label="キーワード検索" value={value} onChange={setValue} />
  },
}
