import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base keeps assets working on GitHub Pages
// regardless of the repository name, and on a local preview.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 4721,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4722,
    strictPort: true,
  },
})
