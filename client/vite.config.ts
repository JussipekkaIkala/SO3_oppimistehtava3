import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({ // Vite's helper function for defining configuration settings. It helps TypeScript recognize the structure of the configuration options.
  plugins: [react()],
  server: {
    port: 3000, // The development server runs on port 3000.
    proxy: {    // The proxy forwards requests from the client starting with /api to the Express server running on port 3009.
      "/api": "http://localhost:3009"
 }
  }
})



//Vite reads the vite.config.ts file on startup and uses its settings to develop and build the client application.