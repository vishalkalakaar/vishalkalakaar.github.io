import { useRef, useState } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { artworks } from '../data/art'
import { Tape } from './Marks'

/**
 * Drag the handle: DEV (blueprint) on one side, ART (paper) on the other.
 * Each pane carries its own data-mode, so the palette changes inside the pane.
 */
const CODE = `var system = new Platform();
system.Connect(nse, nsdl, cdsl, digio);
return system.Ship();`

function Pane({ mode }) {
  const dev = mode === 'dev'
  return (
    <div data-mode={mode} className={`themed absolute inset-0 flex flex-col justify-between overflow-hidden p-5 md:p-12 ${dev ? 'grid-paper pr-[54%] md:pr-[52%]' : 'pl-[54%] md:pl-[52%]'}`}>
      <p className="label flex items-center gap-2 !opacity-100">{dev ? '</> Developer mode' : '✎ Artist mode'}</p>
      <p className={`display text-[6.4vw] font-black leading-[1] md:text-[3.6vw] ${dev ? 'text-a' : 'text-b italic'}`}>
        {dev ? 'Turning complex systems into usable products.' : 'Turning blank paper into faces, emotions and stories.'}
      </p>
      {dev ? (
        <pre className="whitespace-pre-wrap break-words font-mono text-[9px] leading-relaxed text-c md:text-sm">{CODE}</pre>
      ) : (
        <div className="relative flex flex-wrap gap-3 md:gap-4">
          {artworks.slice(0, 3).map((w, i) => (
            <div key={w.id} className="sheet-paper relative w-16 p-1 pb-4 md:w-32 md:p-1.5 md:pb-5" style={{ transform: `rotate(${[-4, 3, -2][i]}deg)` }}>
              <Tape className="-top-3 left-6 !w-12" />
              <img src={w.image} alt="" className="aspect-square w-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function SplitSlider() {
  const ref = useRef(null)
  const dragging = useRef(false)
  const [pos, setPos] = useState(50)
  const setFromX = (x) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)))
  }
  return (
    <div ref={ref} className="relative h-[28rem] touch-pan-y select-none overflow-hidden border-2 border-fg md:h-[34rem]" data-cursor-label="drag ⇄"
      onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); setFromX(e.clientX) }}
      onPointerMove={(e) => dragging.current && setFromX(e.clientX)}
      onPointerUp={() => { dragging.current = false }} onPointerCancel={() => { dragging.current = false }}>
      <Pane mode="art" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Pane mode="dev" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-[3px] bg-fg" style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-fg bg-a text-[#1b1b1f] shadow-lg">
          <ChevronsLeftRight size={22} />
        </span>
      </div>
      <input type="range" min="0" max="100" value={Math.round(pos)} onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Reveal developer side or artist side" className="sr-only focus:not-sr-only focus:absolute focus:bottom-3 focus:left-3 focus:z-10" />
    </div>
  )
}
