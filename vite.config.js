import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site lives at spikeelvis23.github.io/spike-studio/, so every file
// path starts with /spike-studio/. If you ever move to your own domain
// (like spikestudio.com), change this to '/'.
export default defineConfig({
  base: '/spike-studio/',
  plugins: [react()],
})
