import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { 
    port: 5173,
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..'],
    },
    // Enable proper handling of Unicode filenames
    middlewareMode: false,
  },
  assetsInclude: ['**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.gif', '**/*.svg'],
  // Ensure proper encoding for static assets
  publicDir: 'public',
})