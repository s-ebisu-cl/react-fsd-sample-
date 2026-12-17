import { defineConfig } from 'orval'

// OpenAPI（openapi.yaml）から API クライアントと型を生成する設定。
// 生成物は src/common/api/openapi 配下。手で編集しない（`npm run gen:api` で再生成）。
export default defineConfig({
  api: {
    input: './openapi.yaml',
    output: {
      mode: 'single',
      target: './src/common/api/openapi/endpoints.ts',
      schemas: './src/common/api/openapi/model',
      client: 'fetch',
      override: {
        mutator: {
          path: './src/common/api/http-mutator.ts',
          name: 'customFetch',
        },
      },
    },
  },
})
