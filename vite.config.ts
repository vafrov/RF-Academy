import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  devtools: process.env.RF_ACADEMY_DEVTOOLS === '1' ? { apply: 'serve' } : false,
  plugins: [react()],
})
