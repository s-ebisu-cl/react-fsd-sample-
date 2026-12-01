import { MenuItem, Stack, TextField } from '@mui/material'
import { CASE_STATUSES, type CaseStatus } from '@/entities/case'
import { useCaseFilterStore } from '../model/case-filter-store'

// 検索条件の入力部品。条件そのものは Zustand store（stores/case-filter-store.ts）が保持する
export function CaseFilterBar() {
  const keyword = useCaseFilterStore((s) => s.keyword)
  const status = useCaseFilterStore((s) => s.status)
  const setKeyword = useCaseFilterStore((s) => s.setKeyword)
  const setStatus = useCaseFilterStore((s) => s.setStatus)

  return (
    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
      <TextField
        label="キーワード検索"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        sx={{ minWidth: 280 }}
        size="small"
      />
      <TextField
        label="ステータス"
        select
        value={status}
        onChange={(e) => setStatus(e.target.value as CaseStatus | 'すべて')}
        sx={{ minWidth: 160 }}
        size="small"
      >
        <MenuItem value="すべて">すべて</MenuItem>
        {CASE_STATUSES.map((s) => (
          <MenuItem key={s} value={s}>
            {s}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  )
}
