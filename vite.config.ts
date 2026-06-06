import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath, URL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
      // 后端统一返回 /upload/...，静态资源实际在 context-path /api 下
      // 线上 Nginx 会做同等转发；本地开发需 rewrite，否则 404
      '/upload': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => `/api${path}`,
      },
    },
  },
});