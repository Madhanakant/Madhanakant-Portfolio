import { skills } from '../data/skills'
import { Brand } from './Icons'

const logos = skills.flatMap((g) => g.items).filter((s) => s.brand)

/** Endless strip of technology logos; pauses on hover. Decorative duplicate of the list. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="marquee mt-14 overflow-hidden py-3">
      <div className="marquee-track flex w-max">
        {[...logos, ...logos].map((s, i) => (
          <span key={i} className="mr-12 flex items-center gap-3 whitespace-nowrap text-muted transition hover:scale-110 hover:text-accent">
            <Brand path={s.brand!.path} size={26} />{s.name}
          </span>
        ))}
      </div>
    </div>
  )
}
