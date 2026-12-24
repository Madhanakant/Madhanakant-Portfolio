import { useEffect, useRef } from 'react'
import { useMedia } from '../hooks/useMedia'

/** Slow drifting dots behind the whole page. Plain 2D canvas, capped at about 30fps. */
export function Backdrop() {
  const moving = useMedia('(prefers-reduced-motion: no-preference)')
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas?.getContext('2d')
    if (!moving || !canvas || !g) return
    let w = 0, h = 0, raf = 0, last = 0
    let dots: { x: number; y: number; vx: number; vy: number }[] = []
    const mouse = { x: -999, y: -999 }

    const resize = () => {
      const grown = innerWidth !== w
      w = canvas.width = innerWidth
      h = canvas.height = innerHeight
      if (grown) dots = Array.from({ length: Math.min(70, Math.round((w * h) / 22000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5 }))
    }
    const line = (ax: number, ay: number, bx: number, by: number, max: number) => {
      const d = Math.hypot(ax - bx, ay - by)
      if (d > max) return
      g.strokeStyle = `rgba(240,71,77,${0.22 * (1 - d / max)})`
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke()
    }
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw)
      if (t - last < 32) return
      last = t
      g.clearRect(0, 0, w, h)
      g.fillStyle = 'rgba(240,71,77,.45)'
      dots.forEach((p, i) => {
        p.x = (p.x + p.vx + w) % w
        p.y = (p.y + p.vy + h) % h
        g.beginPath(); g.arc(p.x, p.y, 1.6, 0, 7); g.fill()
        for (let j = i + 1; j < dots.length; j++) line(p.x, p.y, dots[j].x, dots[j].y, 120)
        line(p.x, p.y, mouse.x, mouse.y, 180)
      })
    }
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    resize()
    raf = requestAnimationFrame(draw)
    addEventListener('resize', resize)
    addEventListener('pointermove', move, { passive: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move) }
  }, [moving])

  return moving ? <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" /> : null
}
