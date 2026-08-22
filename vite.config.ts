import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/lyzr': {
        target: 'https://agent-prod.studio.lyzr.ai',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/lyzr/, '')
      }
    }
  }
})