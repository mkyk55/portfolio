import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'
import { socialLinks } from '../data/socialLinks'

const items = [['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'], ['Projects', 'projects'], ['Education', 'education'], ['Blogs', 'blog'], ['Contact', 'contact']]
const target = id => `/#${id}`
const themeKey = 'portfolio-theme'
const initialTheme = () => {
  if (typeof window === 'undefined') return 'light'
  return localStorage.getItem(themeKey) === 'dark' ? 'dark' : 'light'
}

function Brand() {
  return <Link to="/#home" className="brand"><span className="monogram">{profile.initials}</span><span>{profile.name}<b>.</b></span></Link>
}
export function Navbar() {
  const location = useLocation()
  const [open, toggle] = useState(false)
  const [active, setActive] = useState('home')
  const [theme, setTheme] = useState(initialTheme)
  useEffect(() => {
    toggle(false)
    if (location.pathname !== '/') { setActive(location.pathname.startsWith('/blog') ? 'blog' : ''); return }
    const track = () => {
      const current = items.filter(([, id]) => {
        const el = document.getElementById(id)
        return el && (el.closest('details') || el).getBoundingClientRect().top <= window.innerHeight * .35
      }).at(-1)
      setActive(current?.[1] ?? 'home')
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [location])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',
      getComputedStyle(document.documentElement).getPropertyValue('--color-ink').trim())
    localStorage.setItem(themeKey, theme)
  }, [theme])
  return <header className="topbar"><div className="wrap nav-inner"><Brand/>
    <nav id="primary-nav" aria-label="Main navigation" className={open ? 'nav-links open' : 'nav-links'} onKeyDown={e => { if (e.key === 'Escape') { toggle(false); document.getElementById('menu-toggle')?.focus() } }}>
      {items.map(([label, id]) => <Link key={id} className={active === id ? 'current' : ''} aria-current={active === id ? 'location' : undefined} to={target(id)} onClick={() => toggle(false)}>{label}</Link>)}
    </nav>
    <div className="nav-actions"><button type="button" className="theme-toggle"
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {theme === 'dark' ? <Sun size={15}/> : <Moon size={15}/>}<span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>{profile.resume ? <a className="nav-cta" href={profile.resume} download aria-label="Download resume"><Download size={15}/><span>Resume</span></a> : <Link className="nav-cta" to="/#contact">Let's talk <ArrowUpRight size={15}/></Link>}
    <button id="menu-toggle" type="button" className="menu-toggle" aria-controls="primary-nav" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => toggle(!open)}>{open ? <X/> : <Menu/>}</button></div>
  </div></header>
}
export function Socials() {
  return <div className="socials">{socialLinks.linkedin && <a href={socialLinks.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer"><Linkedin size={17}/></a>}
    {socialLinks.github && <a href={socialLinks.github} aria-label="GitHub profile" target="_blank" rel="noreferrer"><Github size={17}/></a>}
    {socialLinks.phone && <a href={`tel:${socialLinks.phone}`} aria-label={`Call ${profile.name}`}><Phone size={17}/></a>}
    <a href={`mailto:${socialLinks.email}`} aria-label={`Email ${profile.name}`}><Mail size={18}/></a></div>
}
export function Footer() {
  return <footer><div className="wrap foot"><div><Brand/><p>{profile.role} &middot; &copy; {new Date().getFullYear()}</p></div><nav aria-label="Footer"><Link to="/#projects">Projects</Link><Link to="/blog">Blog</Link><Link to="/#contact">Contact</Link></nav><Socials/><a href="#top" aria-label="Back to top"><ArrowUp size={20}/></a></div></footer>
}
