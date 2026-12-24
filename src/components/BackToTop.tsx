import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 700))
  return (
    <AnimatePresence>
      {show && (
        <motion.a href="#home" aria-label="Back to top" className="fixed bottom-5 right-5 z-30 grid h-11 w-11 place-items-center rounded-full bg-surface/90 ring-1 ring-white/10 backdrop-blur hover:bg-crimson" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}>
          <ArrowUp size={18} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
