import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight, BookOpen, Braces, CheckCheck, Clock, Cloud, Code2, Compass,
  Database, FileText, FolderCode, Layout, MessageCircle, Network, Search,
  Server, Sparkles, Users, Workflow, X,
} from 'lucide-react'
import { about, approach } from '../data/approach'
import { skillCategories, skills } from '../data/skills'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import engineeringBanner from '../assets/images/banner.jpg'
import { projectCategories, projects } from '../data/projects'
import { education } from '../data/education'
import './portfolio-sections.css'

const icons = {
  code: Code2, clock: Clock, database: Database, server: Server, layout: Layout,
  network: Network, cloud: Cloud, workflow: Workflow, compass: Compass, search: Search,
  people: Users, message: MessageCircle, book: BookOpen, check: CheckCheck,
}

function Glyph({ name, size = 22 }) {
  const Icon = icons[name] || Braces
  return <Icon size={size} strokeWidth={1.65} aria-hidden="true" />
}

function Frame({ id, label, title, intro, children }) {
  return <section className={`section pf-section pf-${id}`} id={id} aria-labelledby={`pf-${id}-title`}>
    <div className="wrap">
      <div className="pf-kicker">{label}</div>
      <h2 id={`pf-${id}-title`}>{title}</h2>
      {intro && <p className="pf-intro">{intro}</p>}
      {children}
    </div>
  </section>
}

function Filters({ labels, value, onChange, name }) {
  return <div className="pf-filters" role="group" aria-label={name}>
    {['All', ...labels].map(label => <button type="button" key={label} aria-pressed={label === value}
      onClick={() => onChange(label)}>{label}</button>)}
  </div>
}

function Tags({ items = [] }) {
  if (!items.length) return null
  return <ul className="pf-tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function About() {
  return <Frame id="about" label="About me" title={about.title}>
    <div className="pf-about-grid">
      <div className="pf-bio">{about.paragraphs.map(text => <p key={text}>{text}</p>)}
        <blockquote className="pf-panel">“I believe great software is built through clean architecture, thoughtful engineering, continuous learning and a strong understanding of real-world problems.”</blockquote></div>
      <div className="pf-about-highlights">
        <img src={engineeringBanner} width="2056" height="765" loading="lazy" decoding="async"
          alt="Mayank Kumar, Senior Software Engineer — building scalable solutions with Python, AI and cloud."/>
        <dl className="pf-facts">{about.highlights.map(item => <div key={item.label}>
        <Glyph name={item.icon} /><dt>{item.label}</dt><dd>{item.value}</dd>
        </div>)}</dl>
      </div>
    </div>
  </Frame>
}

export function Skills() {
  const [filter, setFilter] = useState('All')
  const visible = skills.filter(skill => skill.visible)
  const categories = skillCategories.filter(category => visible.some(skill => skill.category === category.id))
  return <Frame id="skills" label="Technical skills" title="The engineering toolkit."
    intro="The languages, platforms and tools I use across backend services, enterprise products and AI applications.">
    <Filters name="Filter skills by category" labels={categories.map(({ name }) => name)} value={filter} onChange={setFilter} />
    <div className="pf-skill-grid" aria-live="polite">
      {categories.filter(({ name }) => filter === 'All' || filter === name).map(category => {
        const entries = visible.filter(skill => skill.category === category.id)
        return <article key={category.id} className="pf-skill-card pf-panel">
          <div className="pf-card-top"><span className="pf-icon"><Glyph name={category.icon} /></span>
            <span className="pf-index">{String(entries.length).padStart(2, '0')} ITEMS</span></div>
          <h3>{category.name}</h3><ul className="pf-skill-tags">{entries.map(skill => <li key={skill.id}>
            <Glyph name={skill.icon} size={13} /><span>{skill.name}
              {skill.proficiency && <small> · {skill.proficiency}</small>}
              {skill.description && <small className="pf-skill-description">{skill.description}</small>}</span>
          </li>)}</ul>
        </article>
      })}
    </div>
  </Frame>
}

export function Experience() {
  return <Frame id="experience" label="Professional experience" title="Career timeline.">
    {experience.length ? <ol className="pf-timeline">{experience.map(role => <li key={role.id}>
      <article className="pf-panel">
        <div className="pf-role-line">{role.logo ? <img src={role.logo} alt="" width="42" height="42" /> :
          <span className="pf-role-logo" aria-hidden="true">{role.company?.slice(0, 1)}</span>}
          <div><p className="pf-index">{role.company}</p><h3>{role.title}</h3></div></div>
        <p className="pf-meta">{[role.period, role.location, role.employmentType].filter(Boolean).join(' · ')}</p>
        {[['Responsibilities', role.responsibilities], ['Contributions', role.contributions], ['Achievements', role.achievements]].map(([name, items]) =>
          items?.length > 0 && <div key={name}><h4>{name}</h4><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
        <Tags items={role.technologies} />
      </article>
    </li>)}</ol> : <div className="pf-panel"><p className="pf-index">Career overview</p><h3>{profile.experience} in software development</h3>
      <p>My professional focus is Python backend development: building APIs and connecting applications to the data they need.</p>
      <a className="pf-link" href="#contact">Contact me for my work history <ArrowUpRight size={16} /></a></div>}
  </Frame>
}

function ProjectArt({ project }) {
  if (project.thumbnail) return <img className="pf-thumbnail" loading="lazy" src={project.thumbnail} alt="" />
  if (project.illustration !== 'document') return <div className="pf-project-art" aria-hidden="true"><FolderCode size={66} /></div>
  return <div className="pf-project-art" aria-hidden="true">
    <span className="pf-art-label">SYSTEM FIG. 01</span><div className="pf-art-orbit" />
    <div className="pf-art-sheet pf-sheet-back" /><div className="pf-art-sheet pf-sheet-front">
      <div className="pf-sheet-head"><FileText size={19} /><span>PDF</span></div><i /><i /><i /><i /></div>
    <span className="pf-art-chip"><Sparkles size={14} /> RAG</span><span className="pf-art-caption">DOCUMENT INTELLIGENCE</span>
  </div>
}

function ProjectLinks({ project }) {
  return <>{project.githubUrl && <a className="pf-link" href={project.githubUrl}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>}
    {project.demoUrl && <a className="pf-link" href={project.demoUrl}>Live demo <ArrowUpRight size={15} aria-hidden="true" /></a>}</>
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className="pf-dialog" aria-labelledby="pf-dialog-title"
    onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="pf-dialog-inner">
      <div className="pf-card-top"><span className="pf-index">{project.type} / {project.category}</span>
        <button type="button" className="pf-close" aria-label="Close project details" onClick={onClose}><X size={20} /></button></div>
      <h2 id="pf-dialog-title">{project.title}</h2>
      <p>{project.description}</p><p>{project.detail}</p><Tags items={project.stack} />
      {project.status && <p>Status: {project.status}</p>}<ProjectLinks project={project} />
    </div>
  </dialog>
}

export function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const categories = [...new Set([...projectCategories, ...projects.map(project => project.category).filter(Boolean)])]
  const shown = projects.filter(project => filter === 'All' || project.category === filter)
  return <Frame id="projects" label="Project showcase" title="Selected work."
    intro="A selection of enterprise products, proofs of concept and independent builds.">
    <Filters name="Filter projects by category" labels={categories} value={filter} onChange={setFilter} />
    <div className="pf-project-grid" aria-live="polite">{shown.map(project =>
      <article className={`pf-project-card pf-panel${project.featured ? ' pf-featured' : ''}`} key={project.id}>
        <ProjectArt project={project} /><div className="pf-project-body">
          <div className="pf-project-meta">{project.featured && <span className="pf-featured-label">Featured</span>}
            <span>{project.type} · {project.category}</span></div>
          <h3>{project.title}</h3><p>{project.description}</p><Tags items={project.stack} />
          {project.status && <p className="pf-meta">Status: {project.status}</p>}
          <div className="pf-actions"><button type="button" aria-label={`View details for ${project.title}`}
            className="pf-link" onClick={() => setSelected(project)}>View details <ArrowUpRight size={16} aria-hidden="true" /></button>
            <ProjectLinks project={project} /></div>
        </div>
      </article>)}
      {!shown.length && <div className="pf-note">No published projects in this category yet.
        <button className="pf-link" type="button" onClick={() => setFilter('All')}>Show all projects</button></div>}
    </div>
    {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
  </Frame>
}

export function Education() {
  const groups = education.filter(group => group.items.length > 0)
  if (!groups.length) return null
  return <Frame id="education" label="Background" title="Education & credentials.">
    {groups.map(group => <section key={group.id} className="pf-edu-group"><h3>{group.title}</h3>
      <div className="pf-skill-grid">{group.items.map(item => <article className="pf-panel" key={item.id}>
        <h4>{item.title}</h4>
        {item.institution && <p className="pf-meta">{item.institution}</p>}
        {item.completionDate && <p className="pf-meta">{item.completionDate}</p>}
        {item.description && <p>{item.description}</p>}
        {item.credentialUrl && <a className="pf-link" href={item.credentialUrl}>View credential <ArrowUpRight size={15} aria-hidden="true" /></a>}
      </article>)}</div></section>)}
  </Frame>
}

export function Leadership() {
  return <Frame id="leadership" label="Leadership & CSR" title="Leadership & Community Impact">
    <div className="pf-approach-grid">{approach.map((item, index) => <article className="pf-principle" key={item.title}>
      <div className="pf-card-top"><Glyph name={item.icon} /><span className="pf-index">/{String(index + 1).padStart(2, '0')}</span></div>
      <h3>{item.title}</h3><p>{item.description}</p>
      {item.photo && <img loading="lazy" src={item.photo.src} alt={item.photo.alt} width={item.photo.width} height={item.photo.height}/>}
    </article>)}</div>
  </Frame>
}
