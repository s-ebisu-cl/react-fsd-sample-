// 環境変数はここで読み取り、アプリ内ではこのモジュール経由で参照する
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  appName: '業務アプリ（構成サンプル）',
  // データの持ち方の切り替え：
  // - 'http'（既定）：server/ の API サーバー（Express + Postgres）を使う
  // - 'local'：ブラウザ内蔵の Postgres（PGlite）を使う。GitHub Pages など静的ホスティング用
  dataMode: (import.meta.env.VITE_DATA_MODE as string | undefined) ?? 'http',
}
