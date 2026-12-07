import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'leaflet-vendor',
              test: /node_modules[\\/]leaflet/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
