import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath, URL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 微服务本地联调代理（无 Gateway 时由 Vite 按路径拆到四个后端）。
 * 注意：更具体的前缀写在前面；通用 `/api` 兜底到 platform。
 *
 * | 前缀 | 服务 | 端口 |
 * |------|------|------|
 * | /api/inventory | inventory-service | 8082 |
 * | /api/order     | order-service     | 8083 |
 * | /api/ai        | ai-service        | 8084 |
 * | /api           | platform-service  | 8081 |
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
      // —— 库存服务 ——
      '/api/inventory': {
        target: 'http://localhost:8082',
        changeOrigin: true,
      },
      // —— 订单服务 ——
      '/api/order': {
        target: 'http://localhost:8083',
        changeOrigin: true,
      },
      // —— AI 服务 ——
      '/api/ai': {
        target: 'http://localhost:8084',
        changeOrigin: true,
      },
      // —— 平台服务（auth / goods / system / dashboard / monitor / shop / profile）——
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
      },
      // 后端统一返回 /upload/...，静态资源实际在 context-path /api 下
      // 线上 Nginx 会做同等转发；本地开发需 rewrite，否则 404
      '/upload': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        rewrite: (p) => `/api${p}`,
      },
    },
  },
});
