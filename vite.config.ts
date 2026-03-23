import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite 配置
 * - React 插件
 * - 路径别名 @/ 指向 src/
 * - base 设为 '/' 适配 Vercel 部署
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  base: '/',
})
