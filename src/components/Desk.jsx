import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import ArtViewer from './ArtViewer'
import { Tape } from './Marks'

/**
 * The art desk: sketches are loose sheets you can drag around.
 * "Tidy up" snaps them into rows, "Mess it up" throws them around again.
 * Click (without dragging) opens the viewer. Mobile gets a simple tilted grid.
 * Data comes only from src/data/art.js.
 */
const SCATTER = [
  { l: 3, t: 6, r: -6, w: 22 }, { l: 26, t: 1, r: 3, w: 20 }, { l: 49, t: 8, r: -3, w: 22 }, { l: 74, t: 3, r: 5, w: 21 },
  { l: 8, t: 47, r: 4, w: 21 }, { l: 31, t: 41, r: -5, w: 22 }, { l: 56, t: 49, r: 2, w: 20 }, { l: 77, t: 43, r: -4, w: 20 },
]

const scatterAt = (i) => (i < 8 ? SCATTER[i] : { ...SCATTER[4 + (i % 4)], t: SCATTER[4 + (i % 4)].t + 46 * (Math.floor(i / 4) - 1) })
const rnd = (s) => { const x = Math.sin(s * 9301 + 49297) * 233280; return x - Math.floor(x) }
const tidy = (i, cols) => ({ l: 2 + (i % cols) * (96 / cols), t: 4 + Math.floor(i / cols) * 48, r: 0, w: 96 / cols - 3 })
const messy = (i, seed, rows) => ({ l: 2 + rnd(seed + i) * 70, t: 2 + rnd(seed * 3 + i * 7) * (50 + 48 * Math.max(0, rows - 2)), r: (rnd(seed + i * 5) - 0.5) * 16, w: 19 + rnd(i + seed) * 4 })

function Sheet({ work, pos, index, box, front, onOpen }) {
  const l = useMotionValue(pos.l)
  const t = useMotionValue(pos.t)
  const r = useMotionValue(pos.r)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const z = useMotionValue(index + 1)
  useEffect(() => {
    const spring = { type: 'spring', stiffness: 110, damping: 15 }
    const c = [animate(l, pos.l, spring), animate(t, pos.t, spring), animate(r, pos.r, spring)]
    return () => c.forEach((a) => a.stop())
  }, [pos.l, pos.t, pos.r, l, t, r])
  const left = useMotionTemplate`${l}%`
  const top = useMotionTemplate`${t}%`

  return (
    <motion.div role="button" tabIndex={0} aria-label={`Open ${work.title}`} data-cursor-label="drag · click"
      className="absolute" style={{ left, top, rotate: r, x, y, zIndex: z, width: `${pos.w}%` }}
      drag dragMomentum={false} dragConstraints={box} dragElastic={0.08}
      whileHover={{ scale: 1.03 }} whileDrag={{ scale: 1.07 }}
      onDragStart={() => z.set(front())}
      onDragEnd={() => {
        const b = box.current.getBoundingClientRect()
        l.set(l.get() + (x.get() / b.width) * 100)
        t.set(t.get() + (y.get() / b.height) * 100)
        x.set(0)
        y.set(0)
      }}
      onTap={(e) => { z.set(front()); onOpen(index, { x: e.clientX, y: e.clientY }) }}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(index, null) } }}>
      <div className="sheet-paper relative p-[3.5%] pb-[13%]">
        <Tape className="-top-3 left-1/3" />
        <img src={work.image} alt={work.title} draggable={false} loading="lazy" className="w-full object-cover" style={{ aspectRatio: work.ratio }} />
        <p className="hand absolute bottom-[1.5%] left-[6%] text-[clamp(14px,1.5vw,24px)] leading-none text-black/75">{work.title}</p>
      </div>
    </motion.div>
  )
}

export default function Desk({ works, compact = false }) {
  const [layout, setLayout] = useState('scatter')
  const [seed, setSeed] = useState(0)
  const [view, setView] = useState({ index: null, origin: null })
  const box = useRef(null)
  const zc = useRef(20)
  const front = useCallback(() => { zc.current += 1; return zc.current }, [])
  const cols = Math.min(4, works.length)

  const rows = Math.ceil(works.length / cols)
const f = compact ? 1 : Math.max(1, rows / 2)
const positions = useMemo(
  () => works.map((_, i) => {
    const p = layout === 'tidy' ? tidy(i, cols) : seed ? messy(i, seed, rows) : scatterAt(i)
    return { ...p, t: p.t / f }
  }),
  [works, layout, seed, cols, rows, f],
)
  const open = (index, origin) => setView({ index, origin })

  return (
    <>
      <div className="mx-auto hidden max-w-[1500px] px-5 md:block md:px-10">
        <div className="mb-4 flex items-center justify-between">
          <p className="hand text-2xl opacity-80">drag the sheets around ↓</p>
          <span className="flex gap-2">
            <button type="button" aria-pressed={layout === 'tidy'} onClick={() => setLayout('tidy')}
              className={`rounded-full border-2 px-4 py-1 font-mono text-[0.68rem] uppercase tracking-widest ${layout === 'tidy' ? 'border-fg bg-fg text-bg' : 'border-fg/40'}`}>Tidy up</button>
            <button type="button" onClick={() => { setLayout('scatter'); setSeed((s) => s + 1) }}
              className="rounded-full border-2 border-fg/40 px-4 py-1 font-mono text-[0.68rem] uppercase tracking-widest hover:border-fg">Mess it up</button>
          </span>
        </div>
        <div ref={box} className="relative" style={{ aspectRatio: compact ? '16/7.5' : `13/${10 * f}` }}>
          {works.map((w, i) => (
            <Sheet key={w.id} work={w} pos={positions[i]} index={i} box={box} front={front} onOpen={open} />
          ))}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-4 px-5 md:hidden">
        {works.map((w, i) => (
          <li key={w.id} style={{ transform: `rotate(${[-2, 2, 1.5, -1.5][i % 4]}deg)`, marginTop: i % 2 ? 24 : 0 }}>
            <button type="button" onClick={() => open(i, null)} aria-label={`Open ${w.title}`} className="sheet-paper relative block w-full p-2 pb-8 text-left">
              <Tape className="-top-3 left-1/4 !w-14" />
              <img src={w.image} alt={w.title} loading="lazy" className="w-full object-cover" style={{ aspectRatio: w.ratio }} />
              <span className="hand absolute bottom-1 left-3 text-lg text-black/75">{w.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <ArtViewer works={works} index={view.index} origin={view.origin} onClose={() => setView({ index: null, origin: null })} onChange={(i) => setView((v) => ({ ...v, index: i }))} />
    </>
  )
}
