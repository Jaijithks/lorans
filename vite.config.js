import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: mode === 'production' ? 'https://lorans-cms.onrender.com' : 'http://localhost:5500',
        changeOrigin: true,
        secure: false,
      },
    },
  },
}))
