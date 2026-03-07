import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
server: {
  proxy: {
    '/judge0': {
      target: 'https://ce.judge0.com',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/judge0/, '')
    }
  }
}
})
