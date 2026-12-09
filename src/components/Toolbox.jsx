import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Eraser, Pencil, PencilRuler, Terminal as TermIcon, Waves, X } from 'lucide-react'
import { INKS, originOf, useStudio } from '../context/Studio'

/** The "pencil case": every toy in one place. */
export default function Toolbox() {
  const [open, setOpen] = useState(false)
  const { mode, chooseMode, wobble, setWobble, doodle, setDoodle, ink, setInk, clearDoodles, setTerminal } = useStudio()

  const row = 'flex items-center justify-between gap-4 py-2'
  const pill = (active) =>
    `rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest transition-colors ${active ? 'border-fg bg-fg text-bg' : 'border-fg/30 hover:border-fg'}`

  return (
    <div className="fixed bottom-4 left-4 z-[90]">
      <AnimatePresence>
        {open && (
          <motion.div role="region" aria-label="Studio tools" initial={{ opacity: 0, y: 16, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: -1 }} exit={{ opacity: 0, y: 16 }}
            className="sheet-paper mb-3 w-[17.5rem] rounded-md p-4 text-[#1b1b1f]">
            <div className="mb-1 flex items-center justify-between">
              <p className="hand text-2xl">the pencil case</p>
              <button type="button" aria-label="Close tools" onClick={() => setOpen(false)}><X size={16} /></button>
            </div>
            <div className={row}>
              <span className="label !opacity-100">Page</span>
              <span className="flex gap-1">
                <button type="button" aria-pressed={mode === 'dev'} className={pill(mode === 'dev')} onClick={(e) => chooseMode('dev', originOf(e))}>Blueprint</button>
                <button type="button" aria-pressed={mode === 'art'} className={pill(mode === 'art')} onClick={(e) => chooseMode('art', originOf(e))}>Paper</button>
              </span>
            </div>
            <div className={row}>
              <span className="label !opacity-100 flex items-center gap-1"><Waves size={13} /> Wobble</span>
              <button type="button" role="switch" aria-checked={wobble} className={pill(wobble)} onClick={() => setWobble(!wobble)}>{wobble ? 'On' : 'Off'}</button>
            </div>
            <div className={row}>
              <span className="label !opacity-100 flex items-center gap-1"><Pencil size={13} /> Doodle</span>
              <button type="button" role="switch" aria-checked={doodle} className={pill(doodle)} onClick={() => setDoodle(!doodle)}>{doodle ? 'On' : 'Off'}</button>
            </div>
            {doodle && (
              <div className="flex items-center justify-between pb-2">
                <span className="flex gap-1.5">
                  {INKS.map((k) => (
                    <button key={k} type="button" aria-label={`Ink ${k}`} aria-pressed={ink === k} onClick={() => setInk(k)}
                      className={`h-6 w-6 rounded-full border-2 ${ink === k ? 'scale-110 border-black' : 'border-transparent'}`} style={{ background: `rgb(var(--${k}))` }} />
                  ))}
                </span>
                <button type="button" onClick={clearDoodles} className={`${pill(false)} flex items-center gap-1`}><Eraser size={12} /> Clear</button>
              </div>
            )}
            <button type="button" onClick={() => { setTerminal(true); setOpen(false) }} className={`${pill(false)} mt-1 flex w-full items-center justify-center gap-2`}>
              <TermIcon size={12} /> Terminal <span className="kbd !border-black/40">/</span>
            </button>
            <p className="hand mt-3 text-lg leading-tight opacity-70">psst… the Konami code does something here.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="sheet-paper flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[0.7rem] font-bold uppercase tracking-widest text-[#1b1b1f] transition-transform hover:-rotate-2 hover:scale-105">
        <PencilRuler size={16} /> Studio
      </button>
    </div>
  )
}
