import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

/** Brief intro overlay. The page renders underneath, so it never blocks loading. */
export function Loader() {
  const reduced = useReducedMotion()
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 700)
    return () => clearTimeout(t)
  }, [])
  if (reduced) return null
  return (
    <AnimatePresence>
      {show && (
        <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-ink" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <div className="h-px w-48 overflow-hidden bg-white/10">
            <motion.div className="h-full bg-accent" initial={{ x: '-100%' }} animate={{ x: 0 }} transition={{ duration: 0.65 }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
