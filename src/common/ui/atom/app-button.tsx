import { Button, type ButtonProps } from '@mui/material'

// 小さい部品（atom）：これ以上分解しない最小単位。
// 「継承」はクラス継承ではなく、MUI の Button の props を引き継いで（extends 相当）、
// 用途を variant という選択肢に絞る形で表す。色や形の自由度を画面側に渡さないことで、
// 見た目の統一を機械的に守る。
type Props = Omit<ButtonProps, 'variant' | 'color'> & {
  variant?: 'primary' | 'danger' | 'text'
}

const VARIANT_MAP = {
  primary: { variant: 'contained', color: 'primary' },
  danger: { variant: 'contained', color: 'error' },
  text: { variant: 'text', color: 'inherit' },
} as const

export function AppButton({ variant = 'primary', ...rest }: Props) {
  return <Button {...VARIANT_MAP[variant]} {...rest} />
}
