import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'

type Props = {
  open: boolean
  title: string
  message: string
  onCancel: () => void
  onConfirm: () => void
}

// 削除確認など、業務アプリで繰り返し使う確認ダイアログの共通部品
export function ConfirmDialog({ open, title, message, onCancel, onConfirm }: Props) {
  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>キャンセル</Button>
        <Button color="error" variant="contained" onClick={onConfirm}>
          実行する
        </Button>
      </DialogActions>
    </Dialog>
  )
}
