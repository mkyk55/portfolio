export function articlePath(slug, base = '/') {
  return `${base.replace(/\/+$/, '')}/blog/${encodeURIComponent(slug)}/`
}

export function articleMetadata(post, url, image) {
  const meta = [
    ['property', 'og:type', 'article'], ['property', 'og:title', post.title],
    ['property', 'og:description', post.excerpt], ['property', 'og:url', url],
    ['property', 'og:image', image], ['property', 'article:published_time', post.publishedAt],
    ['property', 'article:modified_time', post.updatedAt], ['name', 'author', post.author],
    ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:title', post.title],
    ['name', 'twitter:description', post.excerpt], ['name', 'twitter:image', image],
  ]
  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: post.title, description: post.excerpt, url, mainEntityOfPage: url,
    author: { '@type': 'Person', name: post.author }, image,
    datePublished: post.publishedAt, dateModified: post.updatedAt,
    articleSection: post.category, keywords: post.tags,
  }
  return { meta, schema }
}

export const serializeSchema = schema => JSON.stringify(schema).replaceAll('<', '\\u003c')
