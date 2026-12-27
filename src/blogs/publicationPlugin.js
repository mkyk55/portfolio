import { resolve } from 'node:path'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { readArticle } from './frontMatter.js'

// Build an allowlist before Vite discovers any asset or Markdown imports.
export default function publicationPlugin() {
  const id = 'virtual:published-blog'
  const bodyPrefix = `${id}/body/`
  let catalog, root, entries = []
  return {
    name: 'published-blog',
    configResolved(config) { root = config.root; catalog = resolve(root, 'src/data/blogs.js') },
    resolveId(source) { if (source === id || source.startsWith(bodyPrefix)) return '\0' + source },
    async load(source) {
      if (source.startsWith('\0' + bodyPrefix)) {
        const entry = entries.find(({ post }) => post.slug === source.slice(bodyPrefix.length + 1))
        if (!entry) this.error('Unknown published article')
        this.addWatchFile(entry.file)
        return `export default ${JSON.stringify(entry.body)};`
      }
      if (source !== '\0' + id) return
      this.addWatchFile(catalog)
      const { publishedPosts } = await import(`${pathToFileURL(catalog).href}?revision=${Date.now()}`)
      entries = (await Promise.all(publishedPosts.map(async record => {
        const file = resolve(root, '.' + record.contentPath)
        this.addWatchFile(file)
        try {
          return { ...readArticle(record, await readFile(file, 'utf8')), file }
        } catch (error) { this.error(`${record.contentPath}: ${error.message}`) }
      }))).sort((a, b) => b.post.publishedAt.localeCompare(a.post.publishedAt))
      const imports = [], loaders = [], posts = []
      for (const [index, { post }] of entries.entries()) {
        const { contentPath, coverImage, ...metadata } = post
        if (!/^\/src\/blogs\/covers\/[^/\\?#]+\.(?:svg|png|jpe?g|webp|avif)$/i.test(coverImage)) this.error(`${contentPath}: expected an image under /src/blogs/covers/`)
        imports.push(`import cover${index} from ${JSON.stringify(coverImage + '?url&no-inline')};`)
        loaders.push(`${JSON.stringify(post.slug)}: () => import(${JSON.stringify(bodyPrefix + post.slug)}).then(m => m.default)`)
        posts.push(`{...${JSON.stringify(metadata)}, coverImage: cover${index}}`)
      }
      return `${imports.join('\n')}\nexport const publishedPosts = [${posts}];\nexport const loadArticle = {${loaders}};`
    },
    generateBundle(_, bundle) {
      // Static sharing previews need the exact same metadata and emitted covers as the client.
      const posts = entries.map(({ post: { contentPath, coverImage, ...metadata } }) => {
        const asset = Object.values(bundle).find(item => item.type === 'asset' && item.originalFileNames?.includes(coverImage.slice(1)))
        if (!asset) this.error(`No emitted cover for ${contentPath}`)
        return { ...metadata, coverImage: asset.fileName }
      })
      this.emitFile({ type: 'asset', fileName: 'published-blog.json', source: JSON.stringify(posts) })
    },
    handleHotUpdate({ file, server }) {
      if (resolve(file) !== catalog && !entries.some(entry => entry.file === resolve(file))) return
      const mod = server.moduleGraph.getModuleById('\0' + id)
      if (mod) {
        server.moduleGraph.invalidateModule(mod)
        for (const { post } of entries) {
          const body = server.moduleGraph.getModuleById('\0' + bodyPrefix + post.slug)
          if (body) server.moduleGraph.invalidateModule(body)
        }
        server.ws.send({ type: 'full-reload' })
        return []
      }
    },
  }
}
