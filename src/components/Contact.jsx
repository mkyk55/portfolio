import { useState } from 'react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { socialLinks } from '../data/socialLinks'
import { profile } from '../data/profile'
import { Socials } from './Navigation'

export default function Contact() {
  const [state, setState] = useState('idle')
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const values = Object.fromEntries([...new FormData(form)].map(([k,v]) => [k,v.trim()]))
    if (Object.values(values).some(v => !v)) { setState('invalid'); return }
    if (!endpoint) {
      location.href = `mailto:${socialLinks.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`)}`
      setState('draft'); return
    }
    setState('sending')
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
      if (!response.ok) throw new Error('Message rejected')
      form.reset(); setState('sent')
    } catch { setState('error') }
  }
  const notices = { draft: 'Continue in your email app to send. If it did not open, use the email or phone details alongside the form.', error: 'Submission failed. Please try again or contact me by email or phone.', sent: 'Your message was accepted. Thank you for getting in touch.', invalid: 'Please enter more than whitespace in each field.' }
  return <section className="section contact-section" id="contact"><div className="wrap contact-grid"><div>
    <div className="eyeline"><span className="light-dot"/> CONTACT</div><h2>Get in touch<i>.</i></h2><p>For conversations about backend engineering, AI applications, or working together.</p>
    <a className="email" href={`mailto:${socialLinks.email}`}><Mail size={18}/>{socialLinks.email}</a>
    {socialLinks.phone && <a className="phone" href={`tel:${socialLinks.phone}`}><Phone size={18}/>{socialLinks.phone}</a>}
    <Socials/>
    <img className="contact-banner" loading="lazy" src={profile.banner} alt={`${profile.name}'s engineering banner`}/>
  </div><form className="contact-form" onSubmit={submit}><div className="field-row"><label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label></div><label>Subject<input name="subject" required maxLength={150}/></label><label>Message<textarea name="message" rows={4} required maxLength={2400}/></label>
    <button className="primary-btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : endpoint ? 'Send message' : 'Compose email'} <ArrowUpRight size={17}/></button>
    <p role="status">{notices[state] || (!endpoint && 'Opens your email app with a draft. Nothing is sent automatically.')}</p></form></div></section>
}
