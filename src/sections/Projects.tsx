import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section } from '../components/Section'
import { ProjectCard } from '../components/ProjectCard'
import { GitHubLive } from '../components/GitHubLive'
import { featured, more } from '../data/projects'

const filters = ['All', 'Java', 'JavaScript', 'Python'] as const
const pop = { layout: true, initial: { opacity: 0, scale: 0.94 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.94 } }

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const match = (lang: string) => filter === 'All' || lang === filter

  return (
    <Section id="projects" title="Featured projects" lead="Described from the code in each repository." alt>
      <div role="group" aria-label="Filter projects by language" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className="hover-glow rounded-full bg-ink px-5 py-2 text-sm text-muted transition hover:text-white aria-pressed:bg-crimson aria-pressed:text-white">{f}</button>
        ))}
      </div>
      <div className="grid items-start gap-8 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {featured.filter((p) => match(p.lang)).map((p) => <motion.div key={p.title} {...pop}><ProjectCard p={p} /></motion.div>)}
        </AnimatePresence>
      </div>
      <h3 className="mb-6 mt-20 font-display text-2xl font-semibold">Practice repositories</h3>
      <div className="grid gap-8 md:grid-cols-2">
        {more.filter((p) => match(p.lang)).map((p) => <motion.div key={p.title} {...pop}><ProjectCard p={p} compact /></motion.div>)}
        {!more.some((p) => match(p.lang)) && <p className="text-muted">No {filter} practice repositories yet.</p>}
      </div>
      <GitHubLive />
    </Section>
  )
}
