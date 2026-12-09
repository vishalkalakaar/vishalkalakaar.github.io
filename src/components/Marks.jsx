import { motion } from 'framer-motion'
import { useReducedMotion } from '../animations/useReducedMotion'

// Hand-drawn decorations. Paths draw themselves when scrolled into view.
const draw = (delay = 0, duration = 1) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, margin: '-10% 0px' },
  transition: { duration, delay, ease: [0.22, 1, 0.36, 1] },
})

/** Imperfect circle around a word (parent must be relative). */
export function ScribbleCircle({ color = 'b', delay = 0, className = '' }) {
  const reduced = useReducedMotion()
  return (
    <svg aria-hidden="true" viewBox="0 0 200 80" preserveAspectRatio="none" fill="none"
      className={`pointer-events-none absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] overflow-visible ${className}`}>
      <motion.path d="M20 40 C 18 10, 140 2, 182 22 C 205 36, 170 74, 90 72 C 30 70, 6 56, 24 28"
        stroke={`rgb(var(--${color}))`} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke"
        {...(reduced ? {} : draw(delay))} />
    </svg>
  )
}

/** Wavy hand-drawn underline. */
export function Squiggle({ color = 'b', delay = 0, className = '' }) {
  const reduced = useReducedMotion()
  return (
    <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" fill="none"
      className={`pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible ${className}`}>
      <motion.path d="M2 8 C 40 2, 70 12, 110 6 S 190 2, 230 8 S 280 10, 298 5"
        stroke={`rgb(var(--${color}))`} strokeWidth="3.5" strokeLinecap="round" vectorEffect="non-scaling-stroke"
        {...(reduced ? {} : draw(delay, 0.9))} />
    </svg>
  )
}

/** Curved hand-drawn arrow. */
export function Arrow({ color = 'fg', className = '', flip = false, delay = 0 }) {
  const reduced = useReducedMotion()
  return (
    <svg aria-hidden="true" viewBox="0 0 120 80" fill="none" className={`${flip ? '-scale-x-100' : ''} ${className}`}>
      <motion.path d="M6 10 C 40 0, 90 20, 100 60 M 86 50 L 100 62 L 110 46"
        stroke={`rgb(var(--${color}))`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        {...(reduced ? {} : draw(delay, 1.1))} />
    </svg>
  )
}

/** Handwritten margin note. */
export function Note({ children, className = '', rotate = -3, color = 'b' }) {
  return (
    <span className={`hand inline-block text-2xl md:text-3xl ${className}`} style={{ transform: `rotate(${rotate}deg)`, color: `rgb(var(--${color}))` }}>
      {children}
    </span>
  )
}

/** Rubber-stamp label. */
export function Stamp({ children, className = '', rotate = -8, color = '#ff4f79' }) {
  return (
    <span className={`inline-block border-[3px] px-4 py-1 font-mono text-lg font-extrabold uppercase tracking-widest ${className}`}
      style={{ color, borderColor: color, transform: `rotate(${rotate}deg)`, borderRadius: 6 }}>
      {children}
    </span>
  )
}

/** Spinning circular text badge. */
export function Badge({ text, className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={`animate-spin-slow ${className}`}>
      <defs><path id="badge-circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
      <text fontSize="9.5" fill="currentColor" className="font-mono" style={{ textTransform: 'uppercase' }}>
        <textPath href="#badge-circ" textLength="283" lengthAdjust="spacing">{text}</textPath>
      </text>
    </svg>
  )
}

export function Tape({ className = '' }) {
  return <span aria-hidden="true" className={`tape ${className}`} />
}
