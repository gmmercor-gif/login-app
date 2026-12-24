import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
   
  base: '/login-app/',
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
