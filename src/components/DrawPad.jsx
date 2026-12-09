import { useEffect, useRef, useState } from 'react'

/**
 * "Draw your idea" pad for the contact form. Sketch a portrait idea or a wireframe, press
 * Attach, and the drawing is added to the lead as a PNG reference file.
 */
const INKS = ['#1b1b1f', '#2b4bff', '#ff4f79', '#00b3a4', '#ffc400']

export default function DrawPad({ onAttach, attached }) {
  const ref = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)
  const [ink, setInk] = useState(INKS[1])
  const [dirty, setDirty] = useState(false)

  const clear = () => {
    const c = ref.current
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#fbf8f0'
    ctx.fillRect(0, 0, c.width, c.height)
    setDirty(false)
  }
  useEffect(clear, [])

  const pos = (e) => {
    const c = ref.current
    const r = c.getBoundingClientRect()
    return { x: ((e.clientX - r.left) * c.width) / r.width, y: ((e.clientY - r.top) * c.height) / r.height }
  }
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drawing.current = true
    last.current = pos(e)
  }
  const move = (e) => {
    if (!drawing.current) return
    const ctx = ref.current.getContext('2d')
    const p = pos(e)
    ctx.strokeStyle = ink
    ctx.lineWidth = 5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(last.current.x, last.current.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    last.current = p
    setDirty(true)
  }
  const up = () => { drawing.current = false }
  const attach = () => ref.current.toBlob((b) => b && onAttach(new File([b], 'my-idea-sketch.png', { type: 'image/png' })), 'image/png')

  return (
    <div className="sheet-paper -rotate-1 p-3">
      <canvas ref={ref} width={640} height={360} data-native onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        aria-label="Drawing pad" className="aspect-[16/9] w-full touch-none border border-dashed border-black/30" style={{ cursor: 'crosshair' }} />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[#1b1b1f]">
        <span className="flex gap-1.5">
          {INKS.map((c) => (
            <button key={c} type="button" aria-label={`Pen colour ${c}`} aria-pressed={ink === c} onClick={() => setInk(c)}
              className={`h-6 w-6 rounded-full border-2 ${ink === c ? 'scale-110 border-black' : 'border-transparent'}`} style={{ background: c }} />
          ))}
        </span>
        <span className="flex gap-2">
          <button type="button" onClick={clear} className="rounded-full border border-black/40 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest">Clear</button>
          <button type="button" onClick={attach} disabled={!dirty} className="rounded-full bg-[#1b1b1f] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-[#f3ede0] disabled:opacity-30">
            {attached ? '✓ Attached — replace' : 'Attach drawing'}
          </button>
        </span>
      </div>
    </div>
  )
}
