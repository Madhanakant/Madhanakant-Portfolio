import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, FileDown } from 'lucide-react'
import { HeroVisual } from '../three/HeroVisual'
import { GitHub, LinkedIn } from '../components/Icons'
import { profile } from '../data/profile'

export function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, reduced ? 0 : 90])


  return (
    <section id="home" aria-labelledby="hero-title" className="grid-bg relative flex min-h-svh items-center overflow-hidden pb-16 pt-24">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10">
          <p className="rise text-sm font-medium tracking-[0.35em] text-muted">HELLO, I'M</p>
          <h1 id="hero-title" style={{ animationDelay: '80ms' }} className="rise mt-4 font-display text-[clamp(2.1rem,11vw,5rem)] font-bold leading-[0.95] tracking-tight lg:text-[clamp(3.4rem,6vw,5.2rem)]">
            MADHANAKANT<br /><span className="text-accent">K K</span>
          </h1>
          <p style={{ animationDelay: '160ms' }} className="rise mt-6 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-accent sm:text-sm sm:tracking-[0.25em]">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />JAVA BACKEND DEVELOPER
          </p>
          <p style={{ animationDelay: '240ms' }} className="rise mt-6 max-w-lg text-lg text-muted">
            Information Technology undergraduate building practical applications with Java and databases, and learning how software works behind the scenes.
          </p>
          <div style={{ animationDelay: '320ms' }} className="rise mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">Explore My Work <ArrowDown size={16} /></a>
            <a href="#contact" className="btn-ghost">Contact Me</a>
            <div className="flex gap-1">
              <a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><GitHub /></a>
              {profile.linkedin && <a className="icon-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><LinkedIn /></a>}
              {profile.resumeUrl && <a className="icon-link" href={profile.resumeUrl} download aria-label="Download resume"><FileDown size={20} /></a>}
            </div>
          </div>
        </div>
        <motion.div style={{ y }}><HeroVisual /></motion.div>
      </div>
    </section>
  )
}
