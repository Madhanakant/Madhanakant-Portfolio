import { useState, type FormEvent } from 'react'
import { Mail, Send, Copy, Check } from 'lucide-react'
import { Section, Reveal } from '../components/Section'
import { LocalTime } from '../components/LocalTime'
import { GitHub, LinkedIn } from '../components/Icons'
import { profile } from '../data/profile'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined

export function Contact() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [count, setCount] = useState(0)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (!endpoint) {
      const body = `${d.message}\n\nFrom: ${d.name} <${d.email}>`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`
      setStatus(`Your email app should open with the message ready to send. If nothing opens, write to ${profile.email}.`)
      return
    }
    setBusy(true)
    setStatus('Sending…')
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
      if (!res.ok) throw new Error()
      form.reset()
      setCount(0)
      setStatus('Message sent. Thank you.')
    } catch {
      setStatus(`The message wasn't sent. Please try again or email ${profile.email}.`)
    } finally {
      setBusy(false)
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setStatus(`Copy isn't available here. The address is ${profile.email}.`)
    }
  }

  const field = 'mt-2 w-full rounded-lg border border-white/10 bg-surface px-4 py-3 text-white outline-none transition focus:border-accent'
  const row = 'flex items-center gap-4 text-zinc-300 hover:text-accent'

  return (
    <Section id="contact" title="Let's talk" lead="Open to conversations about internships, Java backend work and projects worth learning from.">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-5">
          <div className="flex items-center gap-3">
            <a className={`${row} min-w-0 break-all`} href={`mailto:${profile.email}`}><Mail size={20} className="shrink-0" />{profile.email}</a>
            <button type="button" onClick={copy} className="icon-link shrink-0" aria-label={copied ? 'Email copied' : 'Copy email address'}>{copied ? <Check size={16} /> : <Copy size={16} />}</button>
          </div>
          <a className={row} href={profile.github} target="_blank" rel="noreferrer"><GitHub />github.com/Madhanakant</a>
          {profile.linkedin && <a className={row} href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedIn />LinkedIn</a>}
          <LocalTime />
          <p className="pt-8 font-display text-3xl font-semibold leading-tight">Good software starts with a good question. <span className="text-accent">Bring me yours.</span></p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm text-muted">Name<input name="name" required autoComplete="name" className={field} /></label>
            <label className="text-sm text-muted">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
            <label className="text-sm text-muted sm:col-span-2">Subject<input name="subject" required className={field} /></label>
            <label className="text-sm text-muted sm:col-span-2">Message<textarea name="message" required rows={5} maxLength={1500} onChange={(e) => setCount(e.target.value.length)} className={field} /><span aria-hidden="true" className="mt-1 block text-right text-xs">{count} / 1500</span></label>
            <div className="sm:col-span-2">
              <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">{endpoint ? 'Send message' : 'Open in email app'} <Send size={16} /></button>
              <p role="status" className="mt-4 text-sm text-muted">{status}</p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
