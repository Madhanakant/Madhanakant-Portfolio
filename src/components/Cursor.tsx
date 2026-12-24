import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMedia } from '../hooks/useMedia'

/** A trailing ring for mouse users. The native cursor stays for accessibility. */
export function Cursor() {
  const enabled = useMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [hover, setHover] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHover(!!(e.target as Element).closest('a,button,input,textarea'))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[60]" style={{ x: sx, y: sy }}>
      <div className={`-translate-x-1/2 -translate-y-1/2 rounded-full border border-accent transition-[width,height,background-color] ${hover ? 'h-11 w-11 bg-crimson/15' : 'h-6 w-6'}`} />
    </motion.div>
  )
}
