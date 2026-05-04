import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite 配置文件：https://cn.vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
});
