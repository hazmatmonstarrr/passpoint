import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { crx } from '@crxjs/vite-plugin'
import manifest from './manifest.config.js'

export default defineConfig({
  plugins: [
    react(),
    crx({ manifest }),
  ],
  server: {
    port: 5173,
    strictPort: true,
    hmr: {
      port: 5173,
    },
    host: 'localhost', 
    // --- NEW VIP PASS CODE ---
    cors: true, 
    origin: 'http://localhost:5173', 
  },
  legacy: {
    skipWebSocketTokenCheck: true
  }
})