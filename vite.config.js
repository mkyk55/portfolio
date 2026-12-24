import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import publicationPlugin from './src/blogs/publicationPlugin.js'

export default defineConfig({ plugins: [react(), tailwindcss(), publicationPlugin()] })
