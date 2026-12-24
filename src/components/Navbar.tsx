import { useEffect, useState } from 'react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { CommandMenu } from './CommandMenu'

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const line = window.innerHeight * 0.4
      let current = 'home'
      for (const l of links) {
        const el = document.getElementById(l.toLowerCase())
        if (el && el.getBoundingClientRect().top <= line) current = l.toLowerCase()
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const item = (l: string) => (
    <li key={l}>
      <a
        href={`#${l.toLowerCase()}`}
        onClick={() => setOpen(false)}
        aria-current={active === l.toLowerCase() ? 'true' : undefined}
        className="nav-link block py-2 text-sm text-muted transition-colors hover:text-white aria-[current]:text-white"
      >
        {l}
      </a>
    </li>
  )

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors ${scrolled || open ? 'bg-ink/85 backdrop-blur-lg' : ''}`}>
      <motion.div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left bg-crimson" style={{ scaleX: scrollYProgress }} />
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="font-display text-lg font-bold tracking-wide">MK<span className="text-accent">.</span></a>
        <ul className="ml-auto mr-4 hidden gap-8 md:flex">{links.map(item)}</ul>
        <span className="ml-auto mr-1 md:ml-0 md:mr-0"><CommandMenu /></span>
        <button type="button" className="p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" className="wrap pb-5 md:hidden" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            {links.map(item)}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
