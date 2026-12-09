import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'

/**
 * Route change = a sheet of sunflower paper slides up over the page, the page
 * swaps underneath, then the sheet peels away. ≈ 0.95s total, content swaps at ~0.4s.
 */
const names = { '/': 'Home', '/work': 'Work', '/about': 'About', '/art': 'Art', '/contact': 'Contact' }
const labelFor = (p) => names[p] || projects.find((x) => p === `/work/${x.id}`)?.title || 'Oops'
const EDGE = 'M0 40 Q 40 0 80 22 T 160 18 T 240 26 T 320 12 T 400 24 T 480 10 T 560 26 T 640 14 T 720 24 T 800 8 T 880 22 T 960 14 T 1040 26 T 1120 12 T 1200 22 L1200 40Z'

export default function Transition() {
  const { pathname } = useLocation()
  const prev = useRef(pathname)
  const [run, setRun] = useState(1) // 1 = the sheet also plays on first load
  const [label, setLabel] = useState(() => labelFor(pathname))

  useEffect(() => {
    if (prev.current === pathname) return // first load is handled by the initial state
    prev.current = pathname
    setLabel(labelFor(pathname))
    setRun((n) => n + 1)
  }, [pathname])

  if (!run) return null
  return (
    <motion.div key={run} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120] text-[#ffc400]"
      initial={{ y: '108%' }} animate={{ y: ['108%', '0%', '0%', '-108%'] }} onAnimationComplete={() => setRun(0)}
      transition={{ duration: 0.95, times: [0, 0.4, 0.55, 1], ease: [0.65, 0, 0.35, 1] }}>
      <svg className="absolute -top-[39px] left-0 h-10 w-full" viewBox="0 0 1200 40" preserveAspectRatio="none"><path d={EDGE} fill="currentColor" /></svg>
      <div className="flex h-full w-full items-center justify-center bg-[#ffc400]">
        <span className="display text-[16vw] font-black italic text-[#1b1b1f]">{label}</span>
      </div>
      <svg className="absolute -bottom-[39px] left-0 h-10 w-full rotate-180" viewBox="0 0 1200 40" preserveAspectRatio="none"><path d={EDGE} fill="currentColor" /></svg>
    </motion.div>
  )
}
