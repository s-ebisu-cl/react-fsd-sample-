import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { PriorityChip, StatusChip } from '@/entities/case'
import { formatCurrency, formatDate } from '@/shared/lib/format'
import type { CaseItem } from '@/entities/case'

export function CaseTable({ cases }: { cases: CaseItem[] }) {
  const navigate = useNavigate()
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>件名</TableCell>
            <TableCell>取引先</TableCell>
            <TableCell>担当者</TableCell>
            <TableCell>ステータス</TableCell>
            <TableCell>優先度</TableCell>
            <TableCell>期日</TableCell>
            <TableCell align="right">金額</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {cases.map((c) => (
            <TableRow key={c.id} hover sx={{ cursor: 'pointer' }} onClick={() => navigate(`/cases/${c.id}`)}>
              <TableCell>{c.title}</TableCell>
              <TableCell>{c.clientName}</TableCell>
              <TableCell>{c.assignee}</TableCell>
              <TableCell>
                <StatusChip status={c.status} />
              </TableCell>
              <TableCell>
                <PriorityChip priority={c.priority} />
              </TableCell>
              <TableCell>{formatDate(c.dueDate)}</TableCell>
              <TableCell align="right">{formatCurrency(c.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
