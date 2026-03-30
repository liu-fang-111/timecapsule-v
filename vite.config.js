import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'  // 添加这行

export default defineConfig({
  plugins: [vue()],
  base: '/timecapsule/',
  resolve: {  // 添加 resolve 配置
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})