import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev: mount the same protected admin API as the production server.
function adminPlugin() {
  return { name: 'admin-api', configureServer(server) { server.middlewares.use((req, res, next) => import('./server/adminApi.js').then((m) => m.default(req, res, next))) } }
}

export default defineConfig({
  base: '/vishalkalakaar.github.io/',
  plugins: [react(), adminPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'
          if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) return 'vendor'
          return undefined
        },
      },
    },
  },
})
