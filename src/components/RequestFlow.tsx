import { useEffect, useRef, useState } from 'react'
import { Database, Monitor, Server, Cog } from 'lucide-react'
import { useInView, useReducedMotion } from 'framer-motion'

const nodes = [
  { icon: Monitor, name: 'Client', text: 'sends a request' },
  { icon: Server, name: 'Controller', text: 'receives it' },
  { icon: Cog, name: 'Service', text: 'applies the logic' },
  { icon: Database, name: 'Database', text: 'stores the data' },
]
// Forward to the database, then back with the response.
const path = [0, 1, 2, 3, 2, 1]

export function RequestFlow() {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref)
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!visible || reduced) return
    const t = setInterval(() => setStep((s) => (s + 1) % path.length), 900)
    return () => clearInterval(t)
  }, [visible, reduced])

  return (
    <figure ref={ref} className="mt-16 rounded-2xl bg-ink/80 p-6 sm:p-8">
      <ol className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {nodes.map((n, i) => (
          <li key={n.name} onPointerEnter={() => setStep(i)} className={`spotlight rounded-xl p-5 text-center ring-1 transition duration-500 ${path[step] === i ? 'bg-crimson/20 ring-crimson' : 'bg-surface ring-white/5'}`}>
            <n.icon aria-hidden="true" className={`mx-auto transition duration-500 ${path[step] === i ? 'scale-125 text-accent' : 'text-muted'}`} />
            <p className="mt-3 font-semibold">{n.name}</p>
            <p className="text-sm text-muted">{n.text}</p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-center text-sm text-muted">How a backend request travels, and the path I'm learning to build well.</figcaption>
    </figure>
  )
}
