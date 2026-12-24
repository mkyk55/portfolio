import { appendFile, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { publishedPosts } from '../src/data/blogs.js'

const site = process.env.VITE_SITE_URL || loadEnv('production', process.cwd()).VITE_SITE_URL
if (!site) {
  console.info('Skipping sitemap: set VITE_SITE_URL to the public site URL for deployment.')
} else {
  const base = new URL(site)
  if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password || base.search || base.hash || !base.pathname.endsWith('/')) {
    throw new Error('VITE_SITE_URL must be an HTTP(S) site URL ending in / without credentials, query or fragment.')
  }
  const paths = ['', 'blog', ...publishedPosts.map(post => `blog/${encodeURIComponent(post.slug)}`)]
  const entries = paths.map(path => `<url><loc>${new URL(path, base).href.replaceAll('&', '&amp;')}</loc></url>`)
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`)
  await appendFile('dist/robots.txt', `\nSitemap: ${new URL('sitemap.xml', base).href}\n`)
}
