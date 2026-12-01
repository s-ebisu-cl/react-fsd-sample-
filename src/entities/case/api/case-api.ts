import { env } from '@/shared/config/env'
import * as httpApi from './case-http-api'
import * as localApi from './case-local-api'

// データ層の入口。環境変数 VITE_DATA_MODE で実装を切り替える。
// - http ： server/ の API サーバー経由（通常の開発・本番構成）
// - local： ブラウザ内蔵 Postgres（GitHub Pages など静的ホスティング用）
// 呼び出し側（use-cases.ts）はどちらの実装でも無変更。
const impl = env.dataMode === 'local' ? localApi : httpApi

export const fetchCases = impl.fetchCases
export const fetchCase = impl.fetchCase
export const createCase = impl.createCase
export const updateCase = impl.updateCase
export const deleteCase = impl.deleteCase
