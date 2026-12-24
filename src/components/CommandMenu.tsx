import { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { profile } from '../data/profile'

const sections = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

/** Quick navigation, opened with Ctrl+K / Cmd+K or the search button. */
export function CommandMenu() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [q, setQ] = useState('')
  const [copied, setCopied] = useState(false)

  const open = () => { setQ(''); setCopied(false); if (!dialog.current?.open) dialog.current?.showModal() }
  const close = () => dialog.current?.close()

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open() }
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])

  const actions = [
    ...sections.map((s) => ({ label: `Go to ${s}`, run: () => { close(); requestAnimationFrame(() => document.getElementById(s.toLowerCase())?.scrollIntoView()) } })),
    { label: 'Open GitHub', run: () => window.open(profile.github, '_blank', 'noreferrer') },
    { label: 'Open LinkedIn', run: () => window.open(profile.linkedin, '_blank', 'noreferrer') },
    { label: copied ? 'Email copied' : 'Copy email address', run: () => navigator.clipboard?.writeText(profile.email).then(() => setCopied(true), () => {}) },
  ].filter((a) => a.label.toLowerCase().includes(q.toLowerCase()))

  return (
    <>
      <button type="button" onClick={open} aria-label="Search and jump (Ctrl K)" title="Ctrl + K" className="icon-link"><Search size={18} /></button>
      <dialog ref={dialog} aria-label="Quick navigation" onClick={(e) => e.target === dialog.current && close()} className="m-auto mt-24 w-[min(28rem,92vw)] rounded-2xl bg-surface p-0 text-white ring-1 ring-white/10 backdrop:bg-black/70 backdrop:backdrop-blur-sm">
        <form onSubmit={(e) => { e.preventDefault(); actions[0]?.run() }} className="p-3">
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a page or action…" aria-label="Search actions" className="w-full rounded-lg bg-ink px-4 py-3 outline-none ring-1 ring-white/10 focus:ring-crimson" />
          <ul className="mt-2 max-h-80 overflow-auto">
            {actions.map((a) => (
              <li key={a.label}><button type="button" onClick={a.run} className="w-full rounded-lg px-4 py-2.5 text-left text-sm text-zinc-300 transition-all hover:bg-crimson/20 hover:pl-6 hover:text-white">{a.label}</button></li>
            ))}
            {!actions.length && <li className="px-4 py-3 text-sm text-muted">Nothing matches that.</li>}
          </ul>
        </form>
      </dialog>
    </>
  )
}
