import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Keep the React runtime cacheable across content-only releases.
      output: { manualChunks: { react: ['react', 'react-dom', 'react-dom/client'] } },
    },
  },
})
