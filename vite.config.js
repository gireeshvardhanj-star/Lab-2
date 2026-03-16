import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Lab-2/',   // must match your repo name exactly, including dash and case
  plugins: [react()],
})
