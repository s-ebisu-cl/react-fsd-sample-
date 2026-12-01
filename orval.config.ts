import { defineConfig } from 'orval'

// OpenAPI（openapi.yaml）から API クライアントと型を生成する設定。
// 生成物は src/shared/api/generated 配下。手で編集しない（`npm run gen:api` で再生成）。
export default defineConfig({
  api: {
    input: './openapi.yaml',
    output: {
      mode: 'single',
      target: './src/shared/api/generated/endpoints.ts',
      schemas: './src/shared/api/generated/model',
      client: 'fetch',
      override: {
        mutator: {
          path: './src/shared/api/http-mutator.ts',
          name: 'customFetch',
        },
      },
    },
  },
})
