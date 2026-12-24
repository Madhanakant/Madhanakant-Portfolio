import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Section({ id, title, lead, alt, children }: { id: string; title: string; lead?: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-16 py-24 md:py-36 ${alt ? 'bg-surface/80' : ''}`}>
      <div className="wrap">
        <Reveal className="mb-14 max-w-2xl">
          <span aria-hidden="true" className="mb-5 block h-0.5 w-12 bg-crimson" />
          <h2 id={`${id}-title`} className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
          {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
