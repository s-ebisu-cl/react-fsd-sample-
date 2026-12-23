import { MenuItem, Stack, TextField } from '@mui/material'
import { CASE_STATUSES } from '@/feature/common/case'
import { SearchField } from '@/common/ui/molecule/search-field'
import { useCaseFilter, type CaseFilterStatus } from '../model/use-case-filter'

// 検索条件の入力部品。条件そのものは URL パラメータが保持する。
// キーワード入力は中くらいの共通部品（SearchField）を使い、
// ステータスの選択肢という業務知識はこの画面側が持つ。
export function CaseFilterBar() {
  const { keyword, status, setKeyword, setStatus } = useCaseFilter()

  return (
    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
      <SearchField label="キーワード検索" value={keyword} onChange={setKeyword} />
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
