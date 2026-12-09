import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useMotionValueEvent } from 'framer-motion'
import { Stamp } from './Marks'

/**
 * mybond playground: drag the bond ticket along the rail (or use the buttons).
 * Conceptual only — it illustrates the lifecycle, not the real product screens.
 * Past "Invest" the integrations light up; at the end a CONFIRMED stamp slams down.
 */
const TOKEN = 92

export default function BondRun({ steps, details, integrations }) {
  const rail = useRef(null)
  const [w, setW] = useState(0)
  const [stage, setStage] = useState(0)
  const x = useMotionValue(0)
  const n = steps.length
  const span = Math.max(1, w - TOKEN)
  const at = (i) => (i * span) / (n - 1)

  useEffect(() => {
    const el = rail.current
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    setW(el.clientWidth)
    return () => ro.disconnect()
  }, [])
  useMotionValueEvent(x, 'change', (v) => setStage(Math.min(n - 1, Math.max(0, Math.round((v / span) * (n - 1))))))
  const go = (i) => animate(x, at(Math.max(0, Math.min(n - 1, i))), { type: 'spring', stiffness: 260, damping: 24 })

  const lit = stage >= 3
  return (
    <div className="rounded-2xl border-2 border-fg p-5 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="label !opacity-100">Play: send a bond through the system (conceptual)</p>
        <span className="flex gap-2">
          <button type="button" onClick={() => go(stage - 1)} disabled={stage === 0} className="rounded-full border-2 border-fg/40 px-3 py-1 font-mono text-xs uppercase disabled:opacity-30">◀ Back</button>
          <button type="button" onClick={() => go(stage + 1)} disabled={stage === n - 1} className="rounded-full border-2 border-fg bg-fg px-3 py-1 font-mono text-xs uppercase text-bg disabled:opacity-30">Next ▶</button>
        </span>
      </div>

      <div ref={rail} className="relative h-28" aria-label="Bond lifecycle rail">
        <div className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 border-t-[3px] border-dashed border-fg/40" />
        {steps.map((s, i) => (
          <div key={s} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: at(i) + TOKEN / 2 }}>
            <span className={`block h-4 w-4 rounded-full border-2 border-fg ${stage >= i ? 'bg-a' : 'bg-bg'}`} />
            <span className={`absolute left-1/2 top-7 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-wider md:block ${stage === i ? 'font-bold opacity-100' : 'opacity-50'}`}>{s}</span>
          </div>
        ))}
        <motion.div drag="x" dragConstraints={{ left: 0, right: span }} dragElastic={0} dragMomentum={false} style={{ x, width: TOKEN }}
          onDragEnd={() => go(Math.round((x.get() / span) * (n - 1)))} data-cursor-label="drag me"
          className="absolute left-0 top-1/2 z-10 -mt-9 flex h-[72px] cursor-grab flex-col justify-between rounded-lg border-[3px] border-[#1b1b1f] bg-a p-2 text-[#1b1b1f] shadow-lg active:cursor-grabbing"
          whileDrag={{ scale: 1.08, rotate: -3 }}>
          <span className="font-mono text-[0.6rem] font-extrabold uppercase">Bond</span>
          <span className="h-2 w-full rounded bg-[#1b1b1f]/40" />
        </motion.div>
      </div>

      <p className="mt-2 font-mono text-sm font-bold uppercase md:hidden">{steps[stage]}</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2" aria-live="polite">
        <div>
          <p className="label">Stage 0{stage + 1}</p>
          <p className="display text-4xl font-black italic md:text-5xl">{steps[stage]}</p>
          <p className="mt-2 opacity-80">{details[stage]}</p>
        </div>
        <div>
          <p className="label">Integrations I worked on {lit ? '— lit up' : '— waiting'}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {integrations.map((s, i) => (
              <motion.li key={s} animate={{ scale: lit ? [1, 1.15, 1] : 1, opacity: lit ? 1 : 0.35 }} transition={{ delay: lit ? i * 0.12 : 0 }}
                className={`rounded-md border-2 px-3 py-1 font-mono text-sm font-bold ${lit ? 'border-d bg-d/30' : 'border-fg/40'}`}>{lit ? '✓ ' : ''}{s}</motion.li>
            ))}
          </ul>
          <div className="mt-6 h-16">
            {stage === n - 1 && (
              <motion.div key="stamp" initial={{ scale: 2.6, opacity: 0, rotate: -22 }} animate={{ scale: 1, opacity: 1, rotate: -8 }} transition={{ type: 'spring', stiffness: 380, damping: 16 }}>
                <Stamp className="!text-2xl">Confirmed</Stamp>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
