import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, ArrowUpRight, Clock3, Search, Star } from 'lucide-react'
import { publishedPosts } from 'virtual:published-blog'
import { categories } from '../data/categories'
import './blog.css'

const categoryOptions = [...new Set([...categories, ...publishedPosts.map(post => post.category)])]
const dateFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
export function BlogDate({ value }) {
  return <time dateTime={value}>{dateFormat.format(new Date(value))}</time>
}

export function BlogCard({ post, feature = false }) {
  return <article className={`bl-card${feature ? ' bl-feature' : ''}`}>
    <img className="bl-cover" src={post.coverImage} alt="" loading={feature ? 'eager' : 'lazy'}/>
    <div className="bl-card-body">
      <div className="bl-flags"><span>{post.category}</span>{post.demo && <small>Sample article</small>}</div>
      <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
      <p>{post.excerpt}</p>
      <div className="bl-meta"><BlogDate value={post.publishedAt}/><span><Clock3 size={14} aria-hidden="true"/>{post.readingTime} read</span></div>
      <div className="bl-card-foot"><div className="bl-tags">{post.tags.map(tag => <span key={tag}>{tag}</span>)}</div><ArrowUpRight size={19} aria-hidden="true"/></div>
    </div>
  </article>
}

export function BlogPreview() {
  return <section className="section bl" id="blog" aria-labelledby="bl-preview-heading"><div className="wrap">
    <div className="bl-kicker">Field notes / Blog</div>
    <div className="bl-heading-row"><h2 id="bl-preview-heading">From the engineering notebook.</h2><Link className="bl-action" to="/blog">View all articles <ArrowRight size={16}/></Link></div>
    <div className="bl-grid">{publishedPosts.slice(0, 3).map(post => <BlogCard post={post} key={post.id}/>)}</div>
  </div></section>
}

export default function BlogPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const filtering = Boolean(terms.length || category)
  const visible = publishedPosts.filter(post => {
    const text = [post.title, post.category, post.excerpt, ...post.tags, ...post.keywords].join(' ').toLowerCase()
    return (!category || post.category === category) && terms.every(term => text.includes(term))
  })
  const featured = !filtering && visible.find(post => post.featured)
  const latest = visible.filter(post => post !== featured)
  function clear() { setQuery(''); setCategory('') }
  return <section className="section bl bl-index"><Helmet><title>Engineering Blog | Mayank Kumar</title><meta name="description" content="Engineering notes on Python, retrieval, and agent workflows."/></Helmet><div className="wrap">
    <div className="bl-kicker">Field notes / Index</div>
    <h1>Engineering blog<span className="bl-dot">.</span></h1>
    <p className="bl-deck">Notes on building software, from a first prototype to the decisions that make it reliable.</p>
    <div className="bl-controls">
      <label className="bl-search"><Search aria-hidden="true" size={19}/><input type="search" aria-label="Search articles" placeholder="Search by title, tag, or keyword…" value={query} onChange={e => setQuery(e.target.value)}/></label>
      <label className="bl-category">Category<select value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{categoryOptions.map(name => <option key={name}>{name}</option>)}</select></label>
      {(query || category) && <button type="button" onClick={clear} className="bl-action">Clear filters</button>}
    </div>
    {featured && <section><h2 className="bl-subhead"><Star size={20} aria-hidden="true"/> Featured article</h2><BlogCard post={featured} feature/></section>}
    <section><h2 className="bl-subhead" aria-live="polite">{filtering ? `${visible.length} ${visible.length === 1 ? 'article' : 'articles'} found` : 'Latest articles'}</h2>
      {latest.length > 0 ? <div className="bl-grid">{latest.map(post => <BlogCard key={post.id} post={post}/>)}</div> : <p className="bl-empty">{filtering ? 'No articles match these filters. Try another keyword or clear the filters.' : 'No more articles yet.'}</p>}
    </section>
  </div></section>
}
