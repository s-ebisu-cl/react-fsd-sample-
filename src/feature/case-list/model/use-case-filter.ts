import { useSearchParams } from 'react-router-dom'
import { CASE_STATUSES, type CaseStatus } from '@/feature/case-common'

export type CaseFilterStatus = CaseStatus | 'すべて'

// 一覧の検索条件は URL を正とする。
// 例: /cases?q=田中&status=進行中
// - リロード・URL共有でも条件が残る
// - 詳細からブラウザの戻るで戻ると、パラメータ付きURLに戻るため条件が残る
// - メニューからは素の /cases へ遷移するため、条件はクリーンになる
export function useCaseFilter() {
  const [searchParams, setSearchParams] = useSearchParams()

  const keyword = searchParams.get('q') ?? ''
  const statusParam = searchParams.get('status')
  const status: CaseFilterStatus = CASE_STATUSES.includes(statusParam as CaseStatus)
    ? (statusParam as CaseStatus)
    : 'すべて'

  const update = (key: 'q' | 'status', value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value === '' || value === 'すべて') next.delete(key)
        else next.set(key, value)
        return next
      },
      // 入力のたびに履歴を増やさない。詳細へ進んだ後の「戻る」は
      // 最新の検索条件付きURLへ戻る。
      { replace: true },
    )
  }

  return {
    keyword,
    status,
    setKeyword: (value: string) => update('q', value),
    setStatus: (value: CaseFilterStatus) => update('status', value),
  }
}
