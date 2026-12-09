import { Suspense, lazy, useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Transition from './components/Transition'
import PencilCursor from './components/PencilCursor'
import DoodleLayer from './components/DoodleLayer'
import Toolbox from './components/Toolbox'
import Terminal from './components/Terminal'
import Konami from './components/Konami'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { routeMode, useStudio } from './context/Studio'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Work = lazy(() => import('./pages/Work'))
const ProjectPage = lazy(() => import('./pages/ProjectPage'))
const Art = lazy(() => import('./pages/Art'))
const Contact = lazy(() => import('./pages/Contact'))
const Admin = lazy(() => import('./pages/Admin'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** SVG displacement filter for the "wobble" toy. The seed flickers like a boiling-line cartoon. */
function WobbleFilter() {
  const { wobble } = useStudio()
  const ref = useRef(null)
  useEffect(() => {
    if (!wobble || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let n = 1
    const id = setInterval(() => {
      n = (n % 5) + 1
      ref.current?.setAttribute('seed', String(n))
    }, 140)
    return () => clearInterval(id)
  }, [wobble])
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence ref={ref} type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="1" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
      </filter>
    </svg>
  )
}

/** Auto palette per route until the visitor picks one themselves. */
function useRouteMode(pathname) {
  const { manual, setMode } = useStudio()
  const first = useRef(true)
  useEffect(() => {
    if (manual) return undefined
    const t = setTimeout(() => setMode(routeMode(pathname)), first.current ? 0 : 380)
    first.current = false
    return () => clearTimeout(t)
  }, [pathname, manual, setMode])
}

/** Tab-title tease when the visitor switches tabs. */
function useTitleTease() {
  useEffect(() => {
    const on = () => {
      if (document.hidden) {
        window.__baseTitle = document.title
        document.title = '✎ come back — still sketching…'
      } else if (window.__baseTitle) document.title = window.__baseTitle
    }
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])
}

export default function App() {
  const location = useLocation()
  useSmoothScroll()
  useRouteMode(location.pathname)
  useTitleTease()

  return (
    <div className="relative min-h-screen">
      <WobbleFilter />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-fg focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
      <Nav />
      <main id="main">
        <Suspense fallback={<div className="min-h-screen" />}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={location.pathname} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }} exit={{ opacity: 0.999, transition: { duration: 0.38 } }}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/work" element={<Work />} />
                <Route path="/work/:id" element={<ProjectPage />} />
                <Route path="/art" element={<Art />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <DoodleLayer />
      <Transition />
      <PencilCursor />
      <Toolbox />
      <Terminal />
      <Konami />
    </div>
  )
}
