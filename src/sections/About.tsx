import { Database, GraduationCap, Puzzle, Server } from 'lucide-react'
import { Section, Reveal } from '../components/Section'
import { RequestFlow } from '../components/RequestFlow'

const points = [
  { icon: Server, title: 'Backend with Java', text: 'My main focus. Spring Boot is what I am learning next.' },
  { icon: Database, title: 'Databases', text: 'Clear schemas and careful queries with MySQL.' },
  { icon: Puzzle, title: 'Problem solving', text: 'Start with a small example, make it work, then make it better.' },
  { icon: GraduationCap, title: 'B.Tech IT, 2028', text: 'Hindusthan College of Engineering and Technology, Coimbatore.' },
]

export function About() {
  return (
    <Section id="about" title="About me" alt>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          <p className="text-xl text-white md:text-2xl">I am a passionate and dedicated Information Technology student with a strong interest in <span className="text-accent">software development and problem-solving</span>.</p>
          <p>I enjoy building practical applications, exploring new technologies and continuously improving my technical skills.</p>
          <p>With a foundation in Java, Python, SQL and web technologies, I aim to develop efficient, reliable and user-friendly software while growing as a backend developer.</p>
        </Reveal>
        <ul className="grid gap-4">
          {points.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.08}>
                <div className="spotlight hover-lift flex gap-4 rounded-xl bg-ink/80 p-4">
                  <span className="hover-icon grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-surface text-accent"><p.icon size={20} aria-hidden="true" /></span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <Reveal><RequestFlow /></Reveal>
    </Section>
  )
}
