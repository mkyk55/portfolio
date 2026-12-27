import { ArrowDownRight, ArrowUpRight, Briefcase, Code2, Download, MapPin, Cloud, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile as p } from '../data/profile'
import { Socials } from './Navigation'

const highlights = [
  [Briefcase, '9+ Years', 'Professional experience'], [Code2, 'Full Stack', 'Enterprise application development'],
  [Cloud, 'AI & Cloud', 'Intelligent and scalable solutions'], [Users, 'Leadership', 'Product ownership & collaboration'],
]
export default function Hero() {
  return <section className="hero" id="home"><div className="wrap">
    <div className="hero-grid">
      <div className="hero-copy">
      <div className="eyeline"><span className="light-dot"/> ENGINEERING PORTFOLIO <span className="rule"/></div>
      <h1>{p.name}<i>.</i></h1>
      <h2>{p.role}</h2><p className="specialties">{p.focus}</p>
      <p className="intro">{p.intro}</p>
      <div className="hero-buttons"><Link to="/#projects" className="primary-btn">Explore projects <ArrowDownRight size={18}/></Link>{p.resume && <a className="secondary-btn" href={p.resume} download><Download size={16}/> Download resume</a>}<Link to="/#contact" className="secondary-btn">Contact me <ArrowUpRight size={17}/></Link></div>
      <div className="hero-meta"><span><MapPin size={15}/> {p.location}</span><i/><Socials/>{p.availability && <small>{p.availability}</small>}</div>
    </div>
    <div className="visual">
      <figure className="portrait"><img src={p.portrait} width="819" height="768" fetchpriority="high" alt={`${p.name}, ${p.role}`}/></figure>
      <div className="editor"><div className="editor-head"><span className="lights"><i/><i/><i/></span><span><Code2 size={12}/> developer.py</span><span>PY</span></div>
        <div className="editor-lines">{[
          <><b>class</b> <strong>Developer</strong>:</>,
          <>    name = <em>"{p.name}"</em></>,
          <>    role = <em>"{p.role}"</em></>,
          <>    experience = <em>"{p.experience}"</em></>,
          <>    expertise = [<em>"Python", "Full Stack", "GenAI", "Cloud"</em>]</>,
          <>    passion = <em>"Building impactful products"</em></>,
        ].map((line, i) => <div key={i}><small>{i + 1}</small><code>{line}</code></div>)}</div>
      </div>
    </div></div>
    <ul className="highlights" aria-label="Professional highlights">{highlights.map(([Icon,title,subtitle]) =>
      <li key={title}><Icon size={21} aria-hidden="true"/><div><strong>{title}</strong><small>{subtitle}</small></div></li>)}</ul>
  </div></section>
}
