import { MenuItem, Stack, TextField } from '@mui/material'
import { CASE_STATUSES } from '@/domain/case'
import { useCaseFilter, type CaseFilterStatus } from '../model/use-case-filter'

// 検索条件の入力部品。条件そのものは URL パラメータが保持する
export function CaseFilterBar() {
  const { keyword, status, setKeyword, setStatus } = useCaseFilter()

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
        onChange={(e) => setStatus(e.target.value as CaseFilterStatus)}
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
