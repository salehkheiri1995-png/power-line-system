import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    outDir: process.env.VITE_OUTDIR || 'dist',
  },
  server: {
    port: 5173,
    allowedHosts: 'all',
    proxy: {
      '/api': 'http://localhost:8000'
    }
  }
})
