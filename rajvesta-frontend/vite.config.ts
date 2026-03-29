import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Ensures Vite dev server also handles SPA routing correctly
  preview: {
    port: 4173,
  },
})
