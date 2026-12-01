import { z } from 'zod'
import { CASE_PRIORITIES, CASE_STATUSES } from './types'

// フォームのバリデーションは Zod スキーマを唯一の定義元にする。
// z.infer で型もここから導出するので、型定義と検証ルールがずれない。
export const caseFormSchema = z.object({
  title: z.string().min(1, '件名を入力してください').max(100, '100文字以内で入力してください'),
  clientName: z.string().min(1, '取引先を入力してください'),
  assignee: z.string().min(1, '担当者を入力してください'),
  status: z.enum(CASE_STATUSES),
  priority: z.enum(CASE_PRIORITIES),
  dueDate: z.string().min(1, '期日を選択してください'),
  // フォーム上は文字列で受け、送信時に number | null へ変換する
  amount: z.string().refine((v) => v === '' || (!Number.isNaN(Number(v)) && Number(v) >= 0), {
    message: '金額は0以上の数値で入力してください',
  }),
  notes: z.string().max(1000, '1000文字以内で入力してください'),
})

export type CaseFormValues = z.infer<typeof caseFormSchema>
