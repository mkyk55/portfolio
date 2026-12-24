import { useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation, useParams } from 'react-router-dom'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import { ArrowLeft, Link2 } from 'lucide-react'
import { loadArticle, publishedPosts } from 'virtual:published-blog'
import { BlogCard, BlogDate } from './BlogPage'

const element = (tagName, properties, children) => ({ type: 'element', tagName, properties, children })
const textNode = value => ({ type: 'text', value })
const plainText = node => node.value ?? node.properties?.alt ?? (node.children || []).map(plainText).join('')

// Build the TOC and its targets from the same parsed headings, not a second Markdown parser.
function articleOutline() {
  return tree => {
    const entries = [], ids = new Set()
    function walk(node) {
      if (/^h[1-6]$/.test(node.tagName)) {
        const title = plainText(node).trim() || 'Section'
        const stem = title.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-') || 'section'
        let id = stem, n = 1
        while (ids.has(id)) id = `${stem}-${++n}`
        ids.add(id)
        Object.assign(node.properties, { id, tabIndex: -1 })
        entries.push(element('li', { className: [`bl-level-${node.tagName.slice(1)}`] }, [element('a', { href: `#${id}` }, [textNode(title)])]))
      } else node.children?.forEach(walk)
    }
    walk(tree)
    const body = element('div', { className: ['bl-prose'] }, tree.children)
    tree.children = entries.length ? [element('nav', { className: ['bl-toc'], ariaLabel: 'Table of contents' }, [
      element('strong', {}, [textNode('On this page')]), element('ol', {}, entries),
    ]), body] : [body]
  }
}
const rehypePlugins = [rehypeHighlight, articleOutline]

function Article({ post }) {
  const [state, setState] = useState({}), [attempt, setAttempt] = useState(0)
  const [shareMessage, setShareMessage] = useState('')
  const body = useRef(null)
  const { hash, pathname } = useLocation()
  const site = import.meta.env.VITE_SITE_URL || new URL(import.meta.env.BASE_URL, window.location.origin).href
  const url = new URL(pathname.replace(/^\//, ''), site.endsWith('/') ? site : `${site}/`).href
  useEffect(() => {
    let active = true
    Promise.resolve().then(() => loadArticle[post.slug]()).then(
      markdown => { if (active) setState({ markdown }) },
      () => { if (active) setState({ error: true }) },
    )
    return () => { active = false }
  }, [post.slug, attempt])
  useEffect(() => {
    if (!hash || !body.current) return
    let id
    try { id = decodeURIComponent(hash.slice(1)) } catch { return }
    const heading = document.getElementById(id)
    if (body.current.contains(heading) && heading) {
      heading.focus({ preventScroll: true })
      heading.scrollIntoView()
    }
  }, [hash, state.markdown])
  async function copyLink() {
    try { await navigator.clipboard.writeText(url); setShareMessage('Article link copied.') }
    catch { setShareMessage(`Copy this article link: ${url}`) }
  }
  const related = publishedPosts.filter(item => item.slug !== post.slug)
    .map(item => ({ item, score: Number(item.category === post.category) * 2 + item.tags.filter(tag => post.tags.includes(tag)).length }))
    .sort((a, b) => b.score - a.score).slice(0, 2)
  return <article className="section bl bl-detail"><div className="wrap">
    <Helmet><title>{post.title} | {post.author}</title><meta name="description" content={post.excerpt}/><meta name="author" content={post.author}/>
      <meta property="og:title" content={post.title}/><meta property="og:description" content={post.excerpt}/><meta property="og:type" content="article"/>
      <meta property="og:image" content={new URL(post.coverImage, url).href}/><meta property="og:url" content={url}/>
      <meta property="article:published_time" content={post.publishedAt}/><meta property="article:modified_time" content={post.updatedAt}/>
    </Helmet>
    <Link className="bl-back" to="/blog"><ArrowLeft size={16}/> All articles</Link>
    <header className="bl-story-head"><div className="bl-flags"><span>{post.category}</span>{post.demo && <small>Sample article</small>}</div>
      <h1>{post.title}</h1><p className="bl-deck">{post.subtitle}</p>
      <div className="bl-meta"><b>{post.author}</b><span>Published <BlogDate value={post.publishedAt}/></span>
        {post.updatedAt !== post.publishedAt && <span>Updated <BlogDate value={post.updatedAt}/></span>}<span>{post.readingTime} read</span></div>
      <div className="bl-tags">{post.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </header>
    <img src={post.coverImage} className="bl-banner" alt=""/>
    {state.error ? <div className="bl-empty"><p role="alert">The article could not be loaded.</p><button className="bl-action" onClick={() => { setState({}); setAttempt(n => n + 1) }}>Try again</button></div>
      : state.markdown == null ? <p role="status">Loading article…</p>
      : <div className="bl-reading" ref={body}><Markdown remarkPlugins={[remarkGfm]} rehypePlugins={rehypePlugins}>{state.markdown}</Markdown></div>}
    <div className="bl-share"><strong>Share article</strong><button className="bl-action" onClick={copyLink}><Link2 size={16}/> Copy link</button>
      <a className="bl-action" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a className="bl-action" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer">X / Twitter</a>
      <span role="status">{shareMessage}</span></div>
    {related.length > 0 && <section><h2 className="bl-subhead">Related articles</h2><div className="bl-grid">{related.map(({item}) => <BlogCard key={item.slug} post={item}/>)}</div></section>}
  </div></article>
}
export default function BlogDetailPage() {
  const { slug } = useParams()
  const post = publishedPosts.find(item => item.slug === slug)
  if (!post) return <section className="section bl"><div className="wrap"><Helmet><title>Article not found | Engineering blog</title><meta name="robots" content="noindex"/></Helmet><h1>Article not found.</h1><p>This article is not available.</p><Link className="bl-action" to="/blog">Browse articles <ArrowLeft size={16}/></Link></div></section>
  return <Article key={post.slug} post={post}/>
}
