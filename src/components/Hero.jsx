import { ArrowDownRight, ArrowUpRight, Braces, Code2, Database, Download, Layers3, MapPin, Terminal, Box, Cloud, Zap } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile as p } from '../data/profile'
import { Socials } from './Navigation'

const icons = [Braces, Layers3, Zap, Database, Box, Cloud]
export default function Hero() {
  const reduce = useReducedMotion()
  return <section className="hero" id="home"><div className="wrap">
    <img className="hero-banner" src={p.banner} width="2056" height="765" fetchpriority="high"
      alt={`${p.name} — building scalable solutions with Python, AI and cloud`}/>
    <div className="hero-grid">
      <div className="hero-atmosphere" aria-hidden="true"/>
      <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="hero-copy">
      <div className="eyeline"><span className="light-dot"/> ENGINEERING PORTFOLIO <span className="rule"/></div>
      <h1>{p.name}<i>.</i></h1>
      <h2>{p.role} <span>/</span><br/><em>{p.focus}</em></h2>
      <p className="intro">{p.intro} {p.mindset}</p>
      <div className="hero-buttons"><a href="#projects" className="primary-btn">Explore projects <ArrowDownRight size={18}/></a><a href="#contact" className="secondary-btn">Contact me <ArrowUpRight size={17}/></a>{p.resume && <a className="secondary-btn" href={p.resume} download><Download size={16}/> Resume</a>}</div>
      <div className="hero-meta"><span><MapPin size={15}/> {p.location}</span><i/><Socials/>{p.availability && <small>{p.availability}</small>}</div>
    </motion.div>
    <div className="visual">
      <span className="cross c1">+</span><span className="cross c2">+</span>
      <figure className="portrait"><img src={p.portrait} alt={`${p.name}, ${p.role}`}/><figcaption>FIG 01 &nbsp;/&nbsp; PROFILE</figcaption></figure>
      <div className="editor"><div className="editor-head"><span className="lights"><i/><i/><i/></span><span><Code2 size={12}/> developer.py</span><span>PY</span></div>
        <div className="editor-lines">{[
          <><b>class</b> <strong>Developer</strong>:</>,
          <>    role = <em>"{p.role}"</em></>,
          <>    experience = <em>"{p.experience}"</em></>,
          <>    focus = [<em>"Python"</em>, <em>"AI"</em>]</>,
        ].map((line, i) => <div key={i}><small>{i + 1}</small><code>{line}</code></div>)}</div>
      </div>
    </div></div>
    <div className="stack-strip"><span><Terminal size={15}/> TOOLKIT</span><div>{p.toolkit.map((tool,i) => { const Icon = icons[i] || Code2; return <span key={tool}><Icon size={17}/>{tool}</span> })}</div></div>
  </div></section>
}
