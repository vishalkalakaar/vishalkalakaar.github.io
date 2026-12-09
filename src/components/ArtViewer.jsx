import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/** Full-screen viewer. Opens as an expanding circle from where you clicked. ←/→/Esc work. */
export default function ArtViewer({ works, index, origin, onClose, onChange }) {
  const open = index !== null && index !== undefined
  const work = open ? works[index] : null
  const go = useCallback((d) => onChange((index + d + works.length) % works.length), [index, works.length, onChange])

  useEffect(() => {
    if (!open) return undefined
    const k = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [open, go, onClose])

  const ox = origin?.x ?? window.innerWidth / 2
  const oy = origin?.y ?? window.innerHeight / 2
  return (
    <AnimatePresence>
      {open && (
        <motion.div role="dialog" aria-modal="true" aria-label={`Artwork: ${work.title}`} className="fixed inset-0 z-[100] flex flex-col bg-[#14141a] text-[#f3ede0]"
          initial={{ clipPath: `circle(0px at ${ox}px ${oy}px)` }} animate={{ clipPath: `circle(160% at ${ox}px ${oy}px)` }} exit={{ clipPath: `circle(0px at ${ox}px ${oy}px)` }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
          <div className="flex items-center justify-between px-5 py-5 md:px-10">
            <p className="label tabular-nums">{String(index + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}</p>
            <button type="button" onClick={onClose} aria-label="Close viewer" className="p-2"><X size={26} /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <button type="button" onClick={() => go(-1)} aria-label="Previous artwork" className="absolute left-2 z-10 p-3 md:left-8"><ChevronLeft size={34} /></button>
            <motion.img key={work.id} initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.5 }}
              src={work.image} alt={`${work.title}${work.description ? ` — ${work.description}` : ''}`} className="max-h-full max-w-full border-[10px] border-[#f8f3e7] object-contain shadow-2xl" />
            <button type="button" onClick={() => go(1)} aria-label="Next artwork" className="absolute right-2 z-10 p-3 md:right-8"><ChevronRight size={34} /></button>
          </div>
          <motion.div key={`cap-${work.id}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="px-5 py-6 md:px-10">
            <h2 className="display text-4xl font-black italic md:text-6xl">{work.title}</h2>
            <p className="mt-2 flex flex-wrap gap-x-6 text-sm opacity-70">
              {work.year && <span className="font-mono">{work.year}</span>}
              {work.description && <span>{work.description}</span>}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
