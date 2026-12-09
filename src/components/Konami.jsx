import { useEffect, useMemo, useState } from 'react'

const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
const BITS = ['✏️', '{ }', '</>', '✦', '🖍️', ';', '=>', '✎']

/** Easter egg: ↑↑↓↓←→←→BA rains pencils and code. */
export default function Konami() {
  const [on, setOn] = useState(false)
  const bits = useMemo(
    () => Array.from({ length: 44 }, (_, i) => ({
      i, left: Math.random() * 100, delay: Math.random() * 2.2, dur: 2.6 + Math.random() * 2.4,
      size: 18 + Math.random() * 26, glyph: BITS[i % BITS.length],
    })),
    [],
  )

  useEffect(() => {
    let pos = 0
    let timer
    const onKey = (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      pos = k === CODE[pos] ? pos + 1 : k === CODE[0] ? 1 : 0
      if (pos === CODE.length) {
        pos = 0
        setOn(true)
        clearTimeout(timer)
        timer = setTimeout(() => setOn(false), 6000)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(timer)
    }
  }, [])

  if (!on) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[140] overflow-hidden">
      {bits.map((b) => (
        <span key={b.i} className="absolute top-0 font-mono font-bold text-a"
          style={{ left: `${b.left}%`, fontSize: b.size, animation: `rain ${b.dur}s ${b.delay}s linear both` }}>{b.glyph}</span>
      ))}
      <p className="hand absolute inset-x-0 top-1/3 text-center text-5xl text-b md:text-7xl">you found it ✎ have a pencil</p>
    </div>
  )
}
