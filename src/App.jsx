import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Navbar, Footer } from './components/Navigation'
import Hero from './components/Hero'
import { About, Skills, Experience, Projects, Education, Leadership } from './components/PortfolioSections'
import Contact from './components/Contact'
import BlogPage, { BlogPreview } from './pages/BlogPage'
import { profile } from './data/profile'

const BlogDetail = lazy(() => import('./pages/BlogDetailPage'))
function Home() {
  return <><Hero/><About/><Skills/><Experience/><Projects/><Education/><Leadership/><BlogPreview/><Contact/></>
}
export default function App() {
  const {pathname, hash} = useLocation()
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) document.getElementById(decodeURIComponentSafe(hash.slice(1)))?.scrollIntoView()
      else window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
  const title = `${profile.name} | ${profile.role}`
  const site = import.meta.env.VITE_SITE_URL
  const canonicalPath = withBasePath(pathname, import.meta.env.BASE_URL)
  return <div id="top"><Helmet><title>{title}</title><meta property="og:title" content={title}/><meta property="og:description" content={profile.intro}/><meta property="og:type" content="website"/>{site && <link rel="canonical" href={new URL(canonicalPath, site).href}/>}</Helmet><a className="skip" href="#main">Skip to content</a><Navbar/><main id="main"><Suspense fallback={<p className="wrap section" role="status">Loading article...</p>}><Routes><Route path="/" element={<Home/>}/><Route path="/blog" element={<BlogPage/>}/><Route path="/blog/:slug" element={<BlogDetail/>}/><Route path="*" element={<div className="wrap section"><h1>Page not found</h1><Link to="/">Back to portfolio</Link></div>}/></Routes></Suspense></main><Footer/></div>
}
function decodeURIComponentSafe(value) {
  try { return decodeURIComponent(value) } catch { return value }
}
function withBasePath(pathname, baseUrl = '/') {
  const base = `/${String(baseUrl).replace(/^\/+|\/+$/g, '')}`
  if (base === '/') return pathname
  return pathname === '/' ? `${base}/` : `${base}${pathname}`
}
