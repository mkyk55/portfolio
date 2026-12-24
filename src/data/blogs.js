// Build-time catalog; the client receives only the published projection.
const posts = [
  {
    id: '001', slug: 'understanding-retrieval-augmented-generation',
    title: 'Understanding Retrieval-Augmented Generation (RAG)',
    subtitle: 'From a question to an answer grounded in evidence.',
    excerpt: 'Follow a question through an index, a retriever, and a language model to see where grounding helps and where it breaks down.',
    coverImage: '/src/blogs/covers/retrieval.svg', category: 'RAG & LLMs',
    tags: ['Retrieval', 'Embeddings', 'Evaluation'], keywords: ['vector search', 'chunking', 'citations'],
    publishedAt: '2026-05-14', updatedAt: '2026-05-17', readingTime: '3 min',
    author: 'Mayank Kumar', featured: true, published: true, demo: true,
    contentPath: '/src/blogs/understanding-rag.md',
  },
  {
    id: '002', slug: 'python-best-practices',
    title: 'Python Best Practices for Building Scalable Applications',
    subtitle: 'Design smaller interfaces before reaching for more workers.',
    excerpt: 'Use a simple import job to explore boundaries, streaming, and the measurements that reveal your actual bottleneck.',
    coverImage: '/src/blogs/covers/python.svg', category: 'Python Development',
    tags: ['Python', 'Architecture', 'Performance'], keywords: ['streaming', 'batching', 'testing'],
    publishedAt: '2026-04-22', updatedAt: '2026-04-22', readingTime: '3 min',
    author: 'Mayank Kumar', featured: false, published: true, demo: true,
    contentPath: '/src/blogs/python-best-practices.md',
  },
  {
    id: '003', slug: 'getting-started-with-ai-agents',
    title: 'Introduction to Agentic AI and AI Agents',
    subtitle: 'A practical guide to decisions, tools, and stopping rules.',
    excerpt: 'Compare a fixed workflow with a bounded agent, then design a read-only tool loop that knows when to stop.',
    coverImage: '/src/blogs/covers/agents.svg', category: 'Agentic AI',
    tags: ['Agents', 'Tools', 'Workflows'], keywords: ['orchestration', 'human review', 'state'],
    publishedAt: '2026-03-09', updatedAt: '2026-03-11', readingTime: '3 min',
    author: 'Mayank Kumar', featured: false, published: true, demo: true,
    contentPath: '/src/blogs/getting-started-with-ai-agents.md',
  },
]

export const publishedPosts = posts.filter(post => post.published === true)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
