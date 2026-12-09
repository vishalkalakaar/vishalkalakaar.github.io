import { useEffect, useRef, useState } from 'react'
import { Pencil } from 'lucide-react'
import { useStudio } from '../context/Studio'

/**
 * Pencil cursor with a fading graphite/chalk trail (fine pointers only).
 * Any element can set data-cursor-label="View project →" to show a label bubble.
 * Click anywhere = a tiny pencil spark.
 */
const SPARKS = ['✦', '✎', '✶', '•', '✧']

export default function PencilCursor() {
  const [on, setOn] = useState(false)
  const canvasRef = useRef(null)
  const penRef = useRef(null)
  const labelRef = useRef(null)
  const { doodle } = useStudio()
  const doodleRef = useRef(doodle)
  doodleRef.current = doodle

  useEffect(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setOn(true)
  }, [])

  useEffect(() => {
    if (!on) return undefined
    document.body.classList.add('has-pencil')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const pen = penRef.current
    const label = labelRef.current
    let w = 0
    let h = 0
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const pts = []
    let raf = 0
    let lastX = 0
    let tilt = 0
    let trail = '40,40,46'
    const life = 750

    const frame = (now) => {
      raf = 0
      ctx.clearRect(0, 0, w, h)
      while (pts.length && now - pts[0].t > life) pts.shift()
      for (let i = 1; i < pts.length; i += 1) {
        const age = (now - pts[i].t) / life
        ctx.strokeStyle = `rgba(${trail},${(1 - age) * 0.6})`
        ctx.lineWidth = Math.max(0.6, 2.6 * (1 - age))
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(pts[i - 1].x, pts[i - 1].y)
        ctx.lineTo(pts[i].x, pts[i].y)
        ctx.stroke()
      }
      if (pts.length) raf = requestAnimationFrame(frame)
    }

    const move = (e) => {
      const { clientX: x, clientY: y } = e
      tilt += (Math.max(-30, Math.min(30, (x - lastX) * 1.2)) - tilt) * 0.3
      lastX = x
      pen.style.transform = `translate3d(${x}px,${y}px,0)`
      pen.firstChild.style.transform = `rotate(${tilt}deg)`
      const t = e.target
      const field = t.closest?.('input,textarea,select,[data-native]')
      pen.style.opacity = field ? '0' : '1'
      const hot = t.closest?.('a,button,[role="button"]')
      pen.firstChild.style.scale = hot ? '1.25' : '1'
      const lab = t.closest?.('[data-cursor-label]')?.dataset.cursorLabel || ''
      label.textContent = lab
      label.style.opacity = lab ? '1' : '0'
      if (!doodleRef.current && !reduced) {
        trail = getComputedStyle(document.documentElement).getPropertyValue('--trail').trim().split(/\s+/).join(',') || trail
        pts.push({ x, y, t: performance.now() })
        if (pts.length > 70) pts.shift()
        if (!raf) raf = requestAnimationFrame(frame)
      }
    }

    const click = (e) => {
      if (reduced) return
      const s = document.createElement('span')
      s.textContent = SPARKS[Math.floor(Math.random() * SPARKS.length)]
      Object.assign(s.style, {
        position: 'fixed', left: `${e.clientX}px`, top: `${e.clientY}px`, zIndex: 199, pointerEvents: 'none',
        fontSize: '20px', color: `rgb(var(--${['a', 'b', 'c', 'd', 'e'][Math.floor(Math.random() * 5)]}))`,
      })
      document.body.appendChild(s)
      const dx = (Math.random() - 0.5) * 50
      s.animate(
        [{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(calc(-50% + ${dx}px),-90px) scale(1.4) rotate(40deg)`, opacity: 0 }],
        { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' },
      ).onfinish = () => s.remove()
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('click', click)
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('click', click)
      document.body.classList.remove('has-pencil')
      cancelAnimationFrame(raf)
    }
  }, [on])

  if (!on) return null
  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[198]" />
      <div ref={penRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ transform: 'translate3d(-100px,-100px,0)' }}>
        <div style={{ transformOrigin: '2px 26px', marginLeft: -2, marginTop: -26, transition: 'scale .2s' }}>
          <Pencil size={28} strokeWidth={1.75} fill="rgb(var(--a))" className="text-fg drop-shadow" />
        </div>
        <span ref={labelRef} className="absolute left-5 top-3 whitespace-nowrap rounded-full bg-fg px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-bg opacity-0 transition-opacity" />
      </div>
    </>
  )
}
