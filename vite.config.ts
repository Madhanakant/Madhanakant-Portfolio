import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwind()],
  // The 3D chunk is lazy-loaded on capable desktops only.
  build: { chunkSizeWarningLimit: 1000 },
})
