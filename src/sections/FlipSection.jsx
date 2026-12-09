import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useStudio } from '../context/Studio'
import { useReducedMotion } from '../animations/useReducedMotion'

/**
 * "The other side of my screen." While this section scrolls past the middle of the viewport the
 * whole site flips blueprint → paper (ink circle), and flips back when you scroll up again.
 * Auto-flip is skipped if the visitor has chosen a mode themselves via the Studio box.
 */
export default function FlipSection() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const { setMode, manual } = useStudio()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0.25, 0.55], [0.8, 1])
  const rot = useTransform(scrollYProgress, [0.25, 0.6], [-6, 0])

  useEffect(() => {
    if (manual) return undefined
    let raf = 0
    const check = () => {
      raf = 0
      if (!ref.current) return
      const r = ref.current.getBoundingClientRect()
      const past = r.top < window.innerHeight * 0.45
      setMode(past ? 'art' : 'dev', { x: window.innerWidth / 2, y: window.innerHeight / 2 })
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(check) }
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [manual, setMode])

  return (
    <section ref={ref} className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-5 py-24 text-center">
      <motion.div style={reduced ? undefined : { scale, rotate: rot }}>
        <p className="label !opacity-100">Chapter two</p>
        <h2 className="display mt-4 text-[14vw] font-black italic leading-[0.9] md:text-[10vw]">
          The other side<br /><span className="riso-b text-b">of my screen.</span>
        </h2>
        <p className="hand mt-8 text-4xl md:text-5xl">when the screen goes quiet, I draw.</p>
        <p className="label mt-6">↓ the whole page just changed. scroll back up to see it flip.</p>
      </motion.div>
    </section>
  )
}
