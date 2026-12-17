export function formatCurrency(value: number | null): string {
  if (value === null) return '—'
  return `${value.toLocaleString('ja-JP')}円`
}

export function formatDate(isoDate: string): string {
  // '2026-12-11' -> '2026/12/11'
  return isoDate.replaceAll('-', '/')
}
