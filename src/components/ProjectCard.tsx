import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { PointerEvent } from 'react'
import type { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'
import { GitHub } from './Icons'

export function ProjectCard({ p, compact }: { p: Project; compact?: boolean }) {
  const reduced = useReducedMotion()
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })

  const tilt = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 5)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 5)
  }

  return (
    <motion.article onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0) }} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }} className="spotlight group flex h-full flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-white/5 transition-shadow hover:shadow-[0_20px_60px_-20px_rgba(193,18,31,.45)] hover:ring-crimson/50">
      {!compact && (
        <div className="aspect-[16/10] overflow-hidden">
          <div className="h-full transition-transform duration-700 group-hover:scale-105">
            {p.image ? <img src={p.image} alt={`Screenshot of ${p.title}`} width={960} height={600} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" /> : p.visual && <ProjectVisual kind={p.visual} />}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-sm text-accent">{p.kind}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
        <p className="mt-3 text-muted">{p.description}</p>
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-zinc-300 transition hover:-translate-y-0.5 hover:bg-crimson/30 hover:text-white">{t}</li>)}
        </ul>
        {p.highlights && (
          <details className="group/d mt-5 text-sm">
            <summary className="cursor-pointer text-zinc-300 transition hover:text-accent">What's inside</summary>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-accent">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </details>
        )}
        <div className="mt-auto flex gap-6 pt-6 text-sm font-medium">
          <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent" aria-label={`${p.title} on GitHub`}><GitHub size={16} /> Code</a>
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">Live demo <ArrowUpRight size={16} /></a>}
        </div>
      </div>
    </motion.article>
  )
}
