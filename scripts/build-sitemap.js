import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { articleMetadata, articlePath, serializeSchema } from '../src/blogs/articleMetadata.js'
import { homeTitle, homeDescription, profileSchema } from '../src/data/seo.js'

const site = process.env.VITE_SITE_URL || loadEnv('production', process.cwd()).VITE_SITE_URL
const siteBase = process.env.SITE_BASE || '/'
if (!site) {
  console.info('Skipping sitemap: set VITE_SITE_URL to the public origin for deployment.')
} else {
  const origin = new URL(site)
  if (!['https:', 'http:'].includes(origin.protocol) || origin.href !== `${origin.origin}/`) {
    throw new Error('VITE_SITE_URL must be an HTTP(S) origin without a path, credentials or query.')
  }
  const base = normalizeBase(siteBase)
  const withBase = path => base === '/' ? path : (path === '/' ? base : `${base.slice(0, -1)}${path}`)
  const publishedPosts = JSON.parse(await readFile('dist/published-blog.json', 'utf8'))
  const pages = [
    { path: '/', title: homeTitle, description: homeDescription },
    { path: '/blog/', title: 'Engineering Blog | Mayank Kumar', description: 'Engineering notes on Python, retrieval, and agent workflows.' },
    ...publishedPosts.map(post => ({ path: articlePath(post.slug), title: `${post.title} | ${post.author}`, description: post.excerpt, post })),
  ]
  const template = await readFile('dist/index.html', 'utf8')
  await writeFile('dist/404.html', template.replace(/<main>.*?<\/main>/s, '<main><h1>Page not found</h1></main>').replace('</head>', '<meta name="robots" content="noindex"></head>'))
  for (const page of pages) {
    const url = new URL(withBase(page.path), origin).href
    const home = page.path === '/'
    const article = page.post && articleMetadata(page.post, url, new URL(withBase('/' + page.post.coverImage), origin).href)
    const schema = home ? profileSchema(url) : article?.schema
    const schemaTag = schema ? `<script data-rh="true" type="application/ld+json">${serializeSchema(schema)}</script>` : ''
    const socialTags = article?.meta.map(([attr, key, value]) => `<meta data-rh="true" ${attr}="${key}" content="${escapeHtml(value)}">`).join('') || ''
    const links = home ? [pages[1]] : page.path === '/blog/' ? pages.slice(2) : [pages[1]]
    const nav = links.map(link => `<a href="${escapeHtml(withBase(link.path))}">${escapeHtml(link.title)}</a>`).join(' · ')
    const html = template.replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(page.title)}</title>`)
      .replace(/(<meta data-rh="true" name="description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(page.description))
      .replace('</head>', () => `<link data-rh="true" rel="canonical" href="${escapeHtml(url)}">${socialTags}${schemaTag}</head>`)
      .replace(/<main>.*?<\/main>/s, main => home ? main.replace('</main>', () => `<nav>${nav}</nav></main>`) : `<main><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.description)}</p><nav>${nav}</nav></main>`)
    const directory = `dist${page.path}`
    await mkdir(directory, { recursive: true })
    await writeFile(`${directory}index.html`, html)
  }
  const paths = pages.map(page => withBase(page.path))
  const entries = paths.map(path => `<url><loc>${new URL(path, origin).href.replaceAll('&', '&amp;')}</loc></url>`)
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`)
  await appendFile('dist/robots.txt', `\nSitemap: ${new URL(withBase('/sitemap.xml'), origin).href}\n`)
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function normalizeBase(value) {
  const text = String(value || '/').trim()
  if (!text || text === '/') return '/'
  return `/${text.replace(/^\/+|\/+$/g, '')}/`
}
