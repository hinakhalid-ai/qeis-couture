import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel-ready Vite config
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/qeis-couture/", // fallback relative path
})
