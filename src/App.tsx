import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Cursor } from './components/Cursor'
import { Loader } from './components/Loader'
import { BackToTop } from './components/BackToTop'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Contact } from './sections/Contact'
import { Backdrop } from './components/Backdrop'
import { useSpotlight } from './hooks/useSpotlight'
import { profile } from './data/profile'

export default function App() {
  useSpotlight()
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-crimson focus:px-4 focus:py-2">Skip to content</a>
      <Backdrop />
      <Loader />
      <Cursor />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t border-white/5 py-8 text-sm text-muted">
        <div className="wrap flex flex-wrap justify-between gap-3 pr-20">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.location}</p>
        </div>
      </footer>
      <BackToTop />
    </MotionConfig>
  )
}
