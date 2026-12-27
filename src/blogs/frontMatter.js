import { parse } from 'yaml'

export function readArticle(post, source) {
  const text = source.replace(/^\uFEFF/, '')
  if (!/^---[ \t]*\r?\n/.test(text)) return { post, body: text }
  const match = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(text)
  if (!match) throw new Error('Missing closing --- for front matter')
  const fields = parse(match[1]) ?? {}
  if (typeof fields !== 'object' || Array.isArray(fields)) throw new Error('Expected a front matter mapping')
  const metadata = { ...post }
  for (const [key, target] of Object.entries({ title: 'title', description: 'excerpt', category: 'category', coverImage: 'coverImage' })) {
    if (!(key in fields)) continue
    if (typeof fields[key] !== 'string' || !fields[key].trim()) throw new Error(`Expected text for ${key}`)
    metadata[target] = fields[key].trim()
  }
  if ('tags' in fields) {
    if (!Array.isArray(fields.tags) || fields.tags.some(tag => typeof tag !== 'string' || !tag.trim())) throw new Error('Expected a list of non-empty tags')
    metadata.tags = [...new Set(fields.tags.map(tag => tag.trim()))]
  }
  if ('featured' in fields) {
    if (typeof fields.featured !== 'boolean') throw new Error('Expected true or false for featured')
    metadata.featured = fields.featured
  }
  if ('date' in fields) {
    const date = fields.date
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) throw new Error('Expected a valid YYYY-MM-DD date')
    metadata.publishedAt = date
    if (post.updatedAt === post.publishedAt || !(post.updatedAt >= date)) metadata.updatedAt = date
  }
  return { post: metadata, body: text.slice(match[0].length) }
}
