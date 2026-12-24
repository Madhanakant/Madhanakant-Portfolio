import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Section, Reveal } from '../components/Section'
import { internship } from '../data/profile'

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const items = [
    { title: internship.role, place: internship.company, meta: [internship.status, internship.dates].filter(Boolean).join(' · '), tag: 'Internship' },
    { title: 'B.Tech Information Technology', place: 'Hindusthan College of Engineering and Technology, Coimbatore', meta: '2024–2028 · Undergraduate', tag: 'Education' },
  ]
  return (
    <Section id="experience" title="Experience and education">
      <ol ref={ref} className="relative max-w-3xl pl-10">
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10" />
        <motion.span aria-hidden="true" style={{ scaleY: scrollYProgress }} className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent" />
        {items.map((it) => (
          <li key={it.title} className="group relative pb-14 last:pb-0">
            <span aria-hidden="true" className="pulse-ring absolute -left-10 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-ink transition group-hover:scale-150 group-hover:bg-accent" />
            <Reveal>
              <div className="spotlight -m-4 rounded-xl p-4 transition duration-300 group-hover:translate-x-2 group-hover:bg-surface">
              <p className="text-sm text-accent">{it.tag}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{it.title}</h3>
              <p className="mt-1 text-zinc-300">{it.place}</p>
              {it.meta && <p className="mt-1 text-sm text-muted">{it.meta}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
