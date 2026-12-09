import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, motionValue, useTransform } from 'framer-motion'

/**
 * rrbuddy playground: a jelly network. Drag any node — the connections stretch — let go and it
 * wobbles back. Layers: Technology (centre) → Operations → Partners → People. Conceptual only.
 */
const LAYERS = [
  { name: 'Technology', count: 1, r: 0, size: 56, color: 'a' },
  { name: 'Operations', count: 3, r: 20, size: 40, color: 'b' },
  { name: 'Partners', count: 6, r: 34, size: 30, color: 'c' },
  { name: 'People', count: 10, r: 46, size: 20, color: 'd' },
]
const ASPECT = 4 / 3

function build() {
  const nodes = []
  LAYERS.forEach((L, li) => {
    for (let i = 0; i < L.count; i += 1) {
      const a = (i / L.count) * Math.PI * 2 + li * 0.5 - Math.PI / 2
      const hx = 50 + (Math.cos(a) * L.r) / ASPECT
      const hy = 50 + Math.sin(a) * L.r
      const parent = li === 0 ? null : nodes.filter((n) => n.layer === li - 1)[i % LAYERS[li - 1].count]
      nodes.push({ id: `${li}-${i}`, layer: li, hx, hy, size: L.size, color: L.color, x: motionValue(0), y: motionValue(0), parent })
    }
  })
  return nodes
}

function Edge({ a, b, W, H }) {
  const x1 = useTransform(a.x, (v) => a.hx + (v / W) * 100)
  const y1 = useTransform(a.y, (v) => a.hy + (v / H) * 100)
  const x2 = useTransform(b.x, (v) => b.hx + (v / W) * 100)
  const y2 = useTransform(b.y, (v) => b.hy + (v / H) * 100)
  return <motion.line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgb(var(--fg))" strokeOpacity="0.55" strokeWidth="2" vectorEffect="non-scaling-stroke" />
}

export default function PartnerWeb() {
  const nodes = useMemo(build, [])
  const box = useRef(null)
  const [size, setSize] = useState({ W: 800, H: 600 })
  useEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(() => setSize({ W: el.clientWidth || 800, H: el.clientHeight || 600 }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const shake = () => nodes.forEach((n) => {
    animate(n.x, (Math.random() - 0.5) * 160, { type: 'spring', stiffness: 120, damping: 5 }).then(() => animate(n.x, 0, { type: 'spring', stiffness: 120, damping: 8 }))
    animate(n.y, (Math.random() - 0.5) * 120, { type: 'spring', stiffness: 120, damping: 5 }).then(() => animate(n.y, 0, { type: 'spring', stiffness: 120, damping: 8 }))
  })
  const release = (n) => {
    animate(n.x, 0, { type: 'spring', stiffness: 170, damping: 6 })
    animate(n.y, 0, { type: 'spring', stiffness: 170, damping: 6 })
  }

  return (
    <div className="rounded-2xl border-2 border-fg p-5 md:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="label !opacity-100">Play: grab a node, stretch the network (conceptual)</p>
        <button type="button" onClick={shake} className="rounded-full border-2 border-fg px-4 py-1 font-mono text-xs uppercase tracking-widest hover:bg-fg hover:text-bg">Shake it</button>
      </div>
      <div ref={box} className="relative w-full touch-none overflow-hidden" style={{ aspectRatio: `${ASPECT}` }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {nodes.filter((n) => n.parent).map((n) => <Edge key={n.id} a={n.parent} b={n} W={size.W} H={size.H} />)}
        </svg>
        {nodes.map((n) => (
          <motion.div key={n.id} drag dragMomentum={false} dragElastic={0.9} onDragEnd={() => release(n)} whileHover={{ scale: 1.15 }} whileDrag={{ scale: 1.3, zIndex: 20 }}
            data-cursor-label={n.layer < 2 ? LAYERS[n.layer].name : undefined}
            className="absolute flex cursor-grab items-center justify-center rounded-full border-[3px] border-[#1b1b1f] active:cursor-grabbing"
            style={{ left: `${n.hx}%`, top: `${n.hy}%`, width: n.size, height: n.size, marginLeft: -n.size / 2, marginTop: -n.size / 2, x: n.x, y: n.y, background: `rgb(var(--${n.color}))` }}>
            {n.layer === 0 && <span className="font-mono text-[0.6rem] font-extrabold text-[#1b1b1f]">TECH</span>}
          </motion.div>
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-4">
        {LAYERS.map((L) => (
          <li key={L.name} className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-widest">
            <span className="h-3 w-3 rounded-full border-2 border-fg" style={{ background: `rgb(var(--${L.color}))` }} />{L.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
