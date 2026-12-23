import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import type { Client } from '@/feature/common/client'

export function ClientTable({ clients }: { clients: Client[] }) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>取引先名</TableCell>
            <TableCell>業種</TableCell>
            <TableCell>先方担当者</TableCell>
            <TableCell>電話番号</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {clients.map((client) => (
            <TableRow key={client.id} hover>
              <TableCell>{client.name}</TableCell>
              <TableCell>{client.industry}</TableCell>
              <TableCell>{client.contactPerson}</TableCell>
              <TableCell>{client.phone}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
