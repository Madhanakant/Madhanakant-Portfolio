import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section, Reveal } from '../components/Section'
import { Marquee } from '../components/Marquee'
import { Brand } from '../components/Icons'
import { skills, type Skill } from '../data/skills'

const Glyph = ({ s, size }: { s: Skill; size: number }) =>
  s.brand ? <Brand path={s.brand.path} size={size} /> : s.icon ? <s.icon size={size} aria-hidden="true" /> : null

export function Skills() {
  const [current, setCurrent] = useState(skills[0].items[0])

  return (
    <Section id="skills" title="Technical skills" lead="Hover over or tap a skill to see more.">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <dl className="space-y-7">
          {skills.map((group) => (
            <Reveal key={group.category} className="grid gap-3 sm:grid-cols-[8rem_1fr]">
              <dt className="pt-2.5 text-sm text-muted">{group.category}</dt>
              <dd>
                <ul className="flex flex-wrap gap-3">
                  {group.items.map((s) => (
                    <li key={s.name}>
                      <button
                        type="button"
                        aria-pressed={s === current}
                        onClick={() => setCurrent(s)}
                        onFocus={() => setCurrent(s)}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && setCurrent(s)}
                        className="hover-glow flex items-center gap-2.5 rounded-lg bg-surface px-4 py-2.5 ring-1 ring-transparent transition hover:-translate-y-0.5 aria-pressed:bg-crimson/15 aria-pressed:ring-crimson"
                      >
                        <span className="hover-icon text-accent"><Glyph s={s} size={18} /></span>
                        {s.name}
                        {s.learning && <span className="rounded bg-crimson/30 px-1.5 py-0.5 text-xs">Learning</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>

        {/* On small screens it is a compact card pinned to the bottom, so it doesn't cover the list being read. */}
        <div className="sticky bottom-3 z-10 self-end lg:bottom-auto lg:top-28 lg:self-start">
          <div aria-live="polite" className="relative min-h-32 overflow-hidden rounded-2xl bg-surface p-4 ring-1 ring-white/10 pr-16 shadow-2xl shadow-black/60 lg:min-h-96 lg:p-8">
            <div aria-hidden="true" className="absolute -right-16 -top-16 hidden h-64 w-64 lg:block">
              <div className="orbit absolute inset-0 rounded-full border border-dashed border-white/10"><span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" /></div>
              <div className="orbit-rev absolute inset-10 rounded-full border border-white/10"><span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/60" /></div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={current.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="relative">
                <span className="hidden text-accent lg:block"><Glyph s={current} size={44} /></span>
                <h3 className="font-display text-xl font-semibold lg:mt-6 lg:text-2xl">{current.name}</h3>
                <p className="mt-1 text-sm text-muted lg:mt-3 lg:text-base">{current.note}</p>
                {current.usedIn && (
                  <>
                    <p className="mt-6 hidden text-sm text-white lg:block">Seen in</p>
                    <ul className="mt-2 flex flex-wrap gap-x-3 text-xs text-muted lg:block lg:space-y-1 lg:text-sm">{current.usedIn.map((u) => <li key={u}>{u}</li>)}</ul>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <Marquee />
    </Section>
  )
}
