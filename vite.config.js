import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`        -> dist/          (upload this to your host)
// `npm run build:single` -> dist-single/   (one HTML file to share as a preview)
export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    plugins: [react(), single && viteSingleFile()],
    build: single
      ? { outDir: 'dist-single', assetsInlineLimit: 100_000_000 }
      : { outDir: 'dist' },
  }
})
