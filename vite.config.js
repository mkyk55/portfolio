import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import publicationPlugin from './src/blogs/publicationPlugin.js'

export default defineConfig(({ mode }) => {
  const code = loadEnv(mode, process.cwd()).VITE_GOATCOUNTER_CODE?.trim()
  return { plugins: [react(), tailwindcss(), publicationPlugin(), {
    name: 'portfolio-visit-counter',
    apply: 'build',
    transformIndexHtml() {
      if (!code) return []
      if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(code)) {
        throw new Error('VITE_GOATCOUNTER_CODE must be the site code, not a URL.')
      }
      return [{ tag: 'script', injectTo: 'body', attrs: {
        async: true, src: 'https://gc.zgo.at/count.js', 'data-goatcounter': `https://${code}.goatcounter.com/count`,
      } }]
    },
  }] }
})
