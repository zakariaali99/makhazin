import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Honour PORT so the harness/preview can assign a free port.
  server: { port: Number(process.env.PORT) || 5173 },
  build: {
    rollupOptions: {
      output: {
        // Keep the animation stack in its own chunk so it downloads alongside
        // the entry rather than inflating it. Matched by path, not by bare
        // specifier, so GSAP's plugin subpaths (ScrollTrigger, SplitText) land
        // here too instead of leaking into the entry chunk.
        manualChunks(id) {
          if (/node_modules\/(gsap|lenis)\//.test(id)) return 'motion'
        },
      },
    },
  },
})
