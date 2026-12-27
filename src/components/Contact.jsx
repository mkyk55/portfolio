import { useState } from 'react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { socialLinks } from '../data/socialLinks'
import { profile } from '../data/profile'
import { Socials } from './Navigation'

export default function Contact() {
  const [state, setState] = useState('idle')
  const [draft, setDraft] = useState(null)
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const values = Object.fromEntries([...new FormData(form)].map(([k,v]) => [k,v.trim()]))
    if (Object.values(values).some(v => !v)) { setState('invalid'); return }
    if (!endpoint) {
      setDraft({ to: socialLinks.email, subject: values.subject, body: `${values.message}\n\n${values.name}\n${values.email}` })
      setState('draft'); return
    }
    setState('sending')
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
      if (!response.ok) throw new Error('Message rejected')
      form.reset(); setState('sent')
    } catch { setState('error') }
  }
  const notices = { draft: 'Choose where to open your draft. Nothing has been sent.', error: 'Submission failed. Please try again or contact me by email or phone.', sent: 'Your message was accepted. Thank you for getting in touch.', invalid: 'Please enter more than whitespace in each field.' }
  return <section className="section contact-section" id="contact"><div className="wrap contact-grid"><div>
    <div className="eyeline"><span className="light-dot"/> CONTACT</div><h2>Let's build something meaningful<i>.</i></h2><p>I'm interested in opportunities in full-stack engineering, scalable backend systems, cloud services and AI-powered applications.</p>
    <a className="email" href={`mailto:${socialLinks.email}`}><Mail size={18}/>{socialLinks.email}</a>
    {socialLinks.phone && <a className="phone" href={`tel:${socialLinks.phone}`}><Phone size={18}/>{socialLinks.phone}</a>}
    <Socials/>
    <p>{profile.location}</p><a className="pf-link" href={profile.resume} download>Download resume <ArrowUpRight size={16}/></a>
  </div><form className="contact-form" onSubmit={submit} onChange={() => { if (draft) { setDraft(null); setState('idle') } }}><div className="field-row"><label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label></div><label>Subject<input name="subject" required maxLength={150}/></label><label>Message<textarea name="message" rows={4} required maxLength={2400}/></label>
    <button className="primary-btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : endpoint ? 'Send message' : 'Compose email'} <ArrowUpRight size={17}/></button>
    <p role="status">{notices[state] || (!endpoint && 'Prepare a draft for webmail or your email app. Nothing is sent automatically.')}</p>
    {draft && <div className="hero-buttons" role="group" aria-label="Email draft options">
      <a className="secondary-btn" target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?${new URLSearchParams({ view: 'cm', fs: '1', to: draft.to, su: draft.subject, body: draft.body })}`}>Open Gmail</a>
      <a className="secondary-btn" target="_blank" rel="noreferrer" href={`https://outlook.live.com/mail/0/deeplink/compose?${new URLSearchParams(draft)}`}>Open Outlook</a>
      <a className="secondary-btn" href={`mailto:${draft.to}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Use my mail app</a>
    </div>}</form></div></section>
}
