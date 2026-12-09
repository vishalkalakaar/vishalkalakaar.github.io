import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useStudio } from '../context/Studio'

/**
 * Doodle mode: draw anywhere on the page. Strokes live in page coordinates
 * (they scroll with the content) and are cleared on route change.
 * Mount inside a `relative` wrapper that spans the whole document height.
 */
function toPath(points) {
  if (points.length < 2) return `M ${points[0].x} ${points[0].y} l 0.1 0.1`
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length - 1; i += 1) {
    const mx = (points[i].x + points[i + 1].x) / 2
    const my = (points[i].y + points[i + 1].y) / 2
    d += ` Q ${points[i].x} ${points[i].y} ${mx} ${my}`
  }
  const l = points[points.length - 1]
  return `${d} L ${l.x} ${l.y}`
}

export default function DoodleLayer() {
  const { doodle, ink, clearTick } = useStudio()
  const { pathname } = useLocation()
  const svgRef = useRef(null)
  const [strokes, setStrokes] = useState([])
  const [live, setLive] = useState(null)

  useEffect(() => {
    setStrokes([])
    setLive(null)
  }, [pathname, clearTick])

  const pos = (e) => {
    const r = svgRef.current.getBoundingClientRect()
    return { x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top) }
  }
  const down = (e) => {
    if (!doodle) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setLive({ ink, pts: [pos(e)] })
  }
  const move = (e) => {
    if (!live) return
    setLive((s) => ({ ...s, pts: [...s.pts, pos(e)] }))
  }
  const up = () => {
    if (!live) return
    setStrokes((s) => [...s, live])
    setLive(null)
  }

  const all = live ? [...strokes, live] : strokes
  return (
    <svg ref={svgRef} aria-hidden="true" className="absolute left-0 top-0 z-[60] h-full w-full"
      style={{ pointerEvents: doodle ? 'auto' : 'none', touchAction: doodle ? 'none' : 'auto' }}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {all.map((s, i) => (
        <path key={i} d={toPath(s.pts)} fill="none" stroke={`rgb(var(--${s.ink}))`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  )
}
