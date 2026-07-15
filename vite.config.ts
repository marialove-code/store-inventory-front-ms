import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath, URL } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/**
 * 微服务本地联调：前端只打 Gateway（8080），由网关按路径转发到各服务。
 * 路由规则见 backend-ms/gateway-service application.yml。
 *
 * | 前缀 | 网关转发到 |
 * |------|------------|
 * | /api/inventory | inventory-service |
 * | /api/order     | order-service |
 * | /api/ai        | ai-service |
 * | /api           | platform-service |
 * | /upload        | platform-service（rewrite 为 /api/upload） |
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@/api': path.resolve(__dirname, 'src/api'),
      '@/views': path.resolve(__dirname, 'src/views'),
      '@/router': path.resolve(__dirname, 'src/router'),
      '@/store': path.resolve(__dirname, 'src/store'),
      '@/components': path.resolve(__dirname, 'src/components'),
      '@/hooks': path.resolve(__dirname, 'src/hooks'),
      '@/utils': path.resolve(__dirname, 'src/utils'),
      '@/constants': path.resolve(__dirname, 'src/constants'),
      '@/layouts': path.resolve(__dirname, 'src/layouts'),
      '@/types': path.resolve(__dirname, 'src/types'),
    },
  },
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/upload': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
