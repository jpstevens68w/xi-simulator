import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works on GitHub Pages (/xi-simulator/) and any other static host.
export default defineConfig({
  base: './',
  plugins: [react()],
})
