import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/Minimal_Example_React_JS/',
  plugins: [react()],
})
