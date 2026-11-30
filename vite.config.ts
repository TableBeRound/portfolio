import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://tableberound.github.io/portfolio/ until a custom domain exists.
// Switch base to '/' when the domain is set up.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
})
