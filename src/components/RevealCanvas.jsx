import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Rub-to-reveal: a pencil sketch sits on top; move the pointer (or finger) over it to
 * erase it and reveal the "system" underneath (children). A short auto-scribble hints at it.
 * Keyboard/AT users get "Peel all" and "Re-sketch" buttons.
 */
const COLS = 12
const ROWS = 15

export default function RevealCanvas({ src, alt, children, className = '' }) {
  const wrap = useRef(null)
  const cv = useRef(null)
  const img = useRef(null)
  const last = useRef(null)
  const cells = useRef(new Set())
  const touched = useRef(false)
  const dpr = useRef(1)
  const widthRef = useRef(0)
  const [pct, setPct] = useState(0)

  const paint = useCallback(() => {
    const c = cv.current
    const w = wrap.current
    const im = img.current
    if (!c || !w || !im) return
    dpr.current = Math.min(window.devicePixelRatio || 1, 2)
    const { width, height } = w.getBoundingClientRect()
    widthRef.current = width
    c.width = Math.round(width * dpr.current)
    c.height = Math.round(height * dpr.current)
    const ctx = c.getContext('2d')
    ctx.globalCompositeOperation = 'source-over'
    const r = Math.max(c.width / im.width, c.height / im.height)
    const iw = im.width * r
    const ih = im.height * r
    ctx.drawImage(im, (c.width - iw) / 2, (c.height - ih) / 2, iw, ih)
    cells.current.clear()
    setPct(0)
  }, [])

  const eraseTo = useCallback((x, y) => {
    const c = cv.current
    if (!c) return
    const ctx = c.getContext('2d')
    const d = dpr.current
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 64 * d
    const l = last.current
    ctx.beginPath()
    ctx.moveTo((l ? l.x : x) * d, (l ? l.y : y) * d)
    ctx.lineTo(x * d, y * d)
    ctx.stroke()
    last.current = { x, y }
    const { width, height } = wrap.current.getBoundingClientRect()
    const key = `${Math.floor((x / width) * COLS)}-${Math.floor((y / height) * ROWS)}`
    if (!cells.current.has(key)) {
      cells.current.add(key)
      setPct(Math.min(100, Math.round((cells.current.size / (COLS * ROWS)) * 170)))
    }
  }, [])

  useEffect(() => {
    const im = new Image()
    im.src = src
    let raf = 0
    let ro
    im.onload = () => {
      img.current = im
      paint()
      ro = new ResizeObserver(() => {
        if (Math.abs(wrap.current.getBoundingClientRect().width - widthRef.current) > 4) paint()
      })
      ro.observe(wrap.current)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const t0 = performance.now() + 900
      const step = (now) => {
        if (touched.current) return
        const t = (now - t0) / 1500
        if (t < 0) { raf = requestAnimationFrame(step); return }
        if (t > 1) { last.current = null; return }
        const { width, height } = wrap.current.getBoundingClientRect()
        const phase = t * 3
        const row = Math.floor(phase)
        const u = phase - row
        const x = (row % 2 === 0 ? u : 1 - u) * 0.7 + 0.15
        const y = 0.4 + row * 0.13 + Math.sin(u * 7) * 0.02
        eraseTo(x * width, y * height)
        raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    return () => { cancelAnimationFrame(raf); ro?.disconnect() }
  }, [src, paint, eraseTo])

  const onMove = (e) => {
    touched.current = true
    const r = wrap.current.getBoundingClientRect()
    eraseTo(e.clientX - r.left, e.clientY - r.top)
  }
  const peelAll = () => {
    touched.current = true
    cv.current.getContext('2d').clearRect(0, 0, cv.current.width, cv.current.height)
    setPct(100)
  }

  return (
    <div className={className}>
      <div ref={wrap} className="relative aspect-[4/5] touch-none overflow-hidden" onPointerMove={onMove} onPointerLeave={() => { last.current = null }}
        onPointerUp={() => { last.current = null }} data-cursor-label="rub me ✎">
        <div className="absolute inset-0">{children}</div>
        <canvas ref={cv} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <span className="sr-only">{alt}</span>
      </div>
      <div className="mt-2 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-widest opacity-70">
        <span>{pct}% peeled</span>
        <span className="flex gap-3">
          <button type="button" onClick={peelAll} className="underline underline-offset-2">Peel all</button>
          <button type="button" onClick={() => { touched.current = true; paint() }} className="underline underline-offset-2">Re-sketch</button>
        </span>
      </div>
    </div>
  )
}
