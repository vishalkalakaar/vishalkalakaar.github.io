import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'

/**
 * rrfinance playground: a swipeable deck of "product" cards (placeholders — replace names in
 * data/projects.js). Fling the top card away or use the buttons.
 */
const TINTS = ['#2b4bff', '#ff4f79', '#00b3a4', '#8a5cff', '#1b1b1f']

function Card({ name, tint, depth, top, onSwipe, index }) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-220, 220], [-14, 14])
  useEffect(() => { if (!top) x.set(0) }, [top, x])
  const fling = (dir) => animate(x, dir * 560, { duration: 0.25 }).then(onSwipe)
  return (
    <motion.div className="absolute inset-0 rounded-2xl border-[3px] border-[#1b1b1f] p-5 text-[#f3ede0] shadow-xl"
      style={{ x, rotate: top ? rotate : 0, zIndex: 50 - depth, background: TINTS[index % TINTS.length] }}
      animate={{ y: depth * 16, scale: 1 - depth * 0.05 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      drag={top ? 'x' : false} dragMomentum={false} data-cursor-label={top ? 'swipe ⇄' : undefined}
      onDragEnd={(e, i) => (Math.abs(i.offset.x) > 110 || Math.abs(i.velocity.x) > 600 ? fling(Math.sign(i.offset.x) || 1) : animate(x, 0, { type: 'spring', stiffness: 300, damping: 22 }))}>
      <p className="font-mono text-[0.65rem] font-bold uppercase tracking-widest opacity-80">Financial product · {String(index + 1).padStart(2, '0')}</p>
      <p className="display mt-4 text-5xl font-black italic">{name}</p>
      <div className="mt-6 space-y-2">
        <div className="h-3 w-4/5 rounded-full bg-white/35" /><div className="h-3 w-3/5 rounded-full bg-white/25" /><div className="h-3 w-2/3 rounded-full bg-white/25" />
      </div>
      <p className="hand absolute bottom-4 left-5 text-xl opacity-80">EDIT: replace with a real product</p>
    </motion.div>
  )
}

export default function DealStack({ products }) {
  const [order, setOrder] = useState(products.map((p, i) => i))
  const rotate = () => setOrder((o) => [...o.slice(1), o[0]])
  return (
    <div className="rounded-2xl border-2 border-fg p-5 md:p-8">
      <p className="label !opacity-100">Play: swipe through the product shelf (conceptual)</p>
      <div className="relative mx-auto mt-8 h-72 w-[min(100%,20rem)]">
        {order.map((idx, depth) => (
          <Card key={idx} index={idx} name={products[idx]} tint={TINTS[idx]} depth={depth} top={depth === 0} onSwipe={rotate} />
        ))}
      </div>
      <div className="mt-12 flex items-center justify-center gap-4">
        <button type="button" onClick={rotate} className="rounded-full border-2 border-fg px-5 py-2 font-mono text-xs uppercase tracking-widest hover:bg-fg hover:text-bg">Next card ▶</button>
        <span className="label tabular-nums">{String(order[0] + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}</span>
      </div>
    </div>
  )
}
