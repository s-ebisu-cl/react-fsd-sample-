import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'
import { AppButton } from '../atom/app-button'

type Props = {
  open: boolean
  title: string
  message: string
  onCancel: () => void
  onConfirm: () => void
}

// 大きい部品（organism）：小さい部品（AppButton）を組み合わせた、画面の区画になる部品。
// 削除確認など、業務アプリで繰り返し使う確認ダイアログはこれを使い回し、画面ごとに作らない。
export function ConfirmDialog({ open, title, message, onCancel, onConfirm }: Props) {
  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <AppButton variant="text" onClick={onCancel}>
          キャンセル
        </AppButton>
        <AppButton variant="danger" onClick={onConfirm}>
          実行する
        </AppButton>
      </DialogActions>
    </Dialog>
  )
}
