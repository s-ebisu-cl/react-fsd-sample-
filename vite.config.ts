import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    // 開発時：フロント(5173) → API サーバー(3001) へプロキシし、CORS を回避する
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
