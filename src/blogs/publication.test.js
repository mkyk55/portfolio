import assert from 'node:assert/strict'
import test from 'node:test'
import { readArticle } from './frontMatter.js'
import { articleMetadata, articlePath, serializeSchema } from './articleMetadata.js'
import { publishedPosts } from '../data/blogs.js'

const [record] = publishedPosts

test('plain Markdown and legacy metadata remain intact', () => {
  const body = '## Intro\n\n---\n\nMore'
  assert.deepEqual(readArticle(record, body), { post: record, body })
})

test('front matter changes presentation but cannot change publication identity', () => {
  const body = '## Example\r\n'
  const source = ['\uFEFF---', 'title: "New: title"', 'description: >-', '  An example',
    '  description.', 'date: 2027-01-01', 'category: New topic', 'tags:', '  - Example',
    'featured: false', 'coverImage: /src/blogs/covers/python.svg', 'slug: other',
    'published: false', '---', body].join('\r\n')
  assert.deepEqual(readArticle(record, source), { body, post: { ...record,
    title: 'New: title', excerpt: 'An example description.', publishedAt: '2027-01-01',
    updatedAt: '2027-01-01', category: 'New topic', tags: ['Example'], featured: false,
    coverImage: '/src/blogs/covers/python.svg' } })
  assert.throws(() => readArticle(record, '---\ndate: 2026-02-30\n---\n'), /YYYY-MM-DD/)
})

test('canonical and social metadata agree under a production base', () => {
  const url = `https://example.org${articlePath('test-post', '/portfolio/')}`
  const { meta, schema } = articleMetadata({ ...record, title: '</script>' }, url, 'https://example.org/image.svg')
  assert.deepEqual(meta.find(([, key]) => key === 'og:url'), ['property', 'og:url', 'https://example.org/portfolio/blog/test-post/'])
  assert.equal(schema.mainEntityOfPage, url)
  assert.ok(!serializeSchema(schema).includes('</script>'))
})
