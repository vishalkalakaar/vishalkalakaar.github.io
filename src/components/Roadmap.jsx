import { useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll } from 'framer-motion'
import { Braces, Landmark, Layers, PenTool, Pencil, Plug, Rocket, Sparkles, Terminal } from 'lucide-react'
import { journey } from '../data/story'

/**
 * Scroll-driven roadmap: a pencil walks a winding road, drawing it as you scroll.
 * Desktop = winding SVG road with station cards. Mobile = a straight road down the side.
 */
const ICONS = { design: PenTool, laravel: Layers, software: Braces, dotnet: Terminal, apis: Plug, fintech: Landmark, products: Rocket, ai: Sparkles, art: Pencil }
const INKS = ['a', 'b', 'c', 'd', 'e']
const W = 900
const STEP = 250
const TOP = 150
const N = journey.length
const H = TOP + (N - 1) * STEP + 170
const pts = journey.map((_, i) => ({ x: i % 2 === 0 ? 240 : 660, y: TOP + i * STEP }))
const D = pts.reduce(
  (acc, p, i) => (i === 0 ? `${acc} C 450 90 ${p.x} ${p.y - 80} ${p.x} ${p.y}` : `${acc} C ${pts[i - 1].x} ${pts[i - 1].y + STEP / 2} ${p.x} ${p.y - STEP / 2} ${p.x} ${p.y}`),
  'M 450 30',
)

function Desktop() {
  const ref = useRef(null)
  const measure = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 55%'] })
  const px = useMotionValue((450 / W) * 100)
  const py = useMotionValue((30 / H) * 100)
  const rot = useMotionValue(0)
  const left = useMotionTemplate`${px}%`
  const top = useMotionTemplate`${py}%`
  const [active, setActive] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const m = measure.current
    if (!m) return
    const len = m.getTotalLength()
    const p = m.getPointAtLength(v * len)
    const q = m.getPointAtLength(Math.min(len, v * len + 3))
    px.set((p.x / W) * 100)
    py.set((p.y / H) * 100)
    rot.set((Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI - 135)
    const a = pts.filter((s) => s.y <= p.y + 20).length
    setActive((prev) => (prev === a ? prev : a))
  })

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[900px]" style={{ aspectRatio: `${W}/${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path ref={measure} d={D} stroke="none" />
        <path d={D} stroke="rgb(var(--fg) / .3)" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" />
        <motion.path d={D} stroke="rgb(var(--b))" strokeWidth="7" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
      </svg>

      {journey.map((j, i) => {
        const Icon = ICONS[j.key]
        const on = active > i
        const ink = INKS[i % INKS.length]
        const right = pts[i].x < W / 2
        return (
          <div key={j.key}>
            <div className="absolute z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-fg transition-colors duration-500"
              style={{ left: `${(pts[i].x / W) * 100}%`, top: `${(pts[i].y / H) * 100}%`, transform: 'translate(-50%,-50%)', background: on ? `rgb(var(--${ink}))` : 'rgb(var(--bg))', color: on ? '#1b1b1f' : 'rgb(var(--fg))' }}>
              <Icon size={22} />
            </div>
            <motion.div initial={{ opacity: 0, y: 24, rotate: right ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: right ? 1 : -1 }} viewport={{ once: true, margin: '-20% 0px' }}
              className="absolute w-[34%]"
              style={{ top: `${(pts[i].y / H) * 100}%`, transform: 'translateY(-50%)', ...(right ? { left: `calc(${(pts[i].x / W) * 100}% + 44px)` } : { right: `calc(${(1 - pts[i].x / W) * 100}% + 44px)`, textAlign: 'right' }) }}>
              <p className="label">Stop 0{i + 1}</p>
              <h3 className="display text-4xl font-black italic md:text-5xl" style={{ color: `rgb(var(--${ink}))` }}>{j.label}</h3>
              <p className="mt-2 text-sm leading-snug opacity-85 md:text-base">{j.text}</p>
            </motion.div>
          </div>
        )
      })}

      <motion.div aria-hidden="true" className="pointer-events-none absolute z-20" style={{ left, top, x: '-50%', y: '-50%', rotate: rot }}>
        <Pencil size={38} strokeWidth={1.7} fill="rgb(var(--a))" className="text-fg drop-shadow-lg" />
      </motion.div>
    </div>
  )
}

function Mobile() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const top = useMotionTemplate`${useMotionValue(0)}%`
  const pen = useMotionValue(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => pen.set(v * 100))
  const penTop = useMotionTemplate`${pen}%`
  void top
  return (
    <div ref={ref} className="relative pl-12">
      <div className="absolute bottom-0 left-4 top-0 w-[3px] bg-fg/20" />
      <motion.div className="absolute left-4 top-0 w-[3px] origin-top bg-b" style={{ height: '100%', scaleY: scrollYProgress }} />
      <motion.div aria-hidden="true" className="absolute left-[1.1rem] z-10 -translate-x-1/2" style={{ top: penTop }}>
        <Pencil size={30} fill="rgb(var(--a))" className="-rotate-[135deg] text-fg" />
      </motion.div>
      <ol className="space-y-10">
        {journey.map((j, i) => (
          <motion.li key={j.key} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-10% 0px' }}>
            <p className="label">Stop 0{i + 1}</p>
            <h3 className="display text-4xl font-black italic" style={{ color: `rgb(var(--${INKS[i % 5]}))` }}>{j.label}</h3>
            <p className="mt-1 opacity-85">{j.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

export default function Roadmap() {
  return (
    <>
      <div className="hidden md:block"><Desktop /></div>
      <div className="md:hidden"><Mobile /></div>
    </>
  )
}
