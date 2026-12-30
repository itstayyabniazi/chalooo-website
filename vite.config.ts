import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base ensures assets resolve cleanly on GitHub Pages (project subpath),
// custom domains, and Vercel without modifying build config.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
