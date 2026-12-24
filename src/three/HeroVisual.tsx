import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useMedia } from '../hooks/useMedia'
import { code } from './code'

const Scene = lazy(() => import('./Scene'))

function Fallback() {
  return (
    <svg data-testid="hero-fallback" viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      <rect x="55" y="70" width="290" height="205" rx="12" fill="#0c0c0f" stroke="#6e6e78" strokeWidth="6" />
      <g fontFamily="monospace" fontSize="10.5" fill="#e4e4e7" xmlSpace="preserve">
        {code.split('\n').map((line, i) => (
          <text key={i} x="72" y={100 + i * 14.5} style={{ whiteSpace: 'pre' }} fill={line.includes('"') ? '#fca5a5' : '#e4e4e7'}>{line}</text>
        ))}
      </g>
      <path d="M30 283h340l-14 16a10 10 0 0 1-8 4H52a10 10 0 0 1-8-4Z" fill="#6e6e78" />
      <path d="M165 283h70a6 6 0 0 1-6 6h-58a6 6 0 0 1-6-6Z" fill="#2a2a30" />
      <path d="M60 305h280" stroke="#f0474d" strokeWidth="2" />
      {[[40, 90], [365, 60], [375, 230], [70, 345], [300, 355], [200, 38]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#e5383b" />
      ))}
    </svg>
  )
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children
  }
}

function webglAvailable() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

export function HeroVisual() {
  const roomy = useMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
  const [capable] = useState(() => {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
    const weak = (nav.deviceMemory ?? 8) < 4 || nav.connection?.saveData
    return !weak && webglAvailable()
  })
  const [lost, setLost] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Fetch three.js only once the text has painted.
    const t = setTimeout(() => setReady(true), 250)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (ref.current) io.observe(ref.current)
    return () => {
      clearTimeout(t)
      io.disconnect()
    }
  }, [])

  const use3d = roomy && capable && !lost && ready
  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-md lg:max-w-none" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-crimson/20 blur-[90px]" />
      <div className="relative h-full">
        {use3d ? (
          <Boundary>
            <Suspense fallback={<Fallback />}>
              <Scene active={visible} onLost={() => setLost(true)} />
            </Suspense>
          </Boundary>
        ) : (
          <Fallback />
        )}
      </div>
    </div>
  )
}
