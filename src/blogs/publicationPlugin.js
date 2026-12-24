import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Build an allowlist before Vite discovers any asset or Markdown imports.
export default function publicationPlugin() {
  const id = 'virtual:published-blog'
  let catalog
  return {
    name: 'published-blog',
    configResolved(config) { catalog = resolve(config.root, 'src/data/blogs.js') },
    resolveId(source) { if (source === id) return '\0' + id },
    async load(source) {
      if (source !== '\0' + id) return
      this.addWatchFile(catalog)
      const { publishedPosts } = await import(`${pathToFileURL(catalog).href}?revision=${Date.now()}`)
      const imports = [], loaders = [], posts = []
      for (const [index, post] of publishedPosts.entries()) {
        const { contentPath, coverImage, ...metadata } = post
        imports.push(`import cover${index} from ${JSON.stringify(coverImage + '?url&no-inline')};`)
        loaders.push(`${JSON.stringify(post.slug)}: () => import(${JSON.stringify(contentPath + '?raw')}).then(m => m.default)`)
        posts.push(`{...${JSON.stringify(metadata)}, coverImage: cover${index}}`)
      }
      return `${imports.join('\n')}\nexport const publishedPosts = [${posts}];\nexport const loadArticle = {${loaders}};`
    },
    handleHotUpdate({ file, server }) {
      if (resolve(file) !== catalog) return
      const mod = server.moduleGraph.getModuleById('\0' + id)
      if (mod) {
        server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
        return []
      }
    },
  }
}
