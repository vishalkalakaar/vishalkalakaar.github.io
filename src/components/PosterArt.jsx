import { motion } from 'framer-motion'
import { useReducedMotion } from '../animations/useReducedMotion'

/** Three original, conceptual visuals — one per project. Pure SVG/CSS, no screenshots needed. */

/** mybond: a rail of six stations with a token travelling along it. */
export function RailArt({ color = '#f3ede0', accent = '#ffc400' }) {
  const reduced = useReducedMotion()
  const xs = [40, 150, 260, 370, 480, 590]
  return (
    <svg viewBox="0 0 630 160" className="w-full" fill="none" aria-hidden="true">
      <line x1="40" y1="80" x2="590" y2="80" stroke={color} strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" />
      {xs.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="80" r="13" fill="none" stroke={color} strokeWidth="3" />
          <text x={x} y="125" textAnchor="middle" fill={color} fontSize="12" fontFamily="monospace">0{i + 1}</text>
        </g>
      ))}
      <motion.rect x="-18" y="62" width="36" height="36" rx="6" fill={accent} stroke="#1b1b1f" strokeWidth="3"
        animate={reduced ? { x: 40 - 18 } : { x: xs.map((x) => x - 18) }} transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }} />
    </svg>
  )
}

/** rrfinance: fanned product cards that spread on hover (parent needs className="group"). */
export function FanArt() {
  const tints = ['#2b4bff', '#ff4f79', '#00b3a4', '#f3ede0']
  return (
    <div className="relative mx-auto h-56 w-48" aria-hidden="true">
      {tints.map((c, i) => (
        <div key={c} className="absolute inset-0 rounded-xl border-[3px] border-[#1b1b1f] p-3 shadow-lg transition-transform duration-500 ease-out"
          style={{ background: c, transform: `rotate(${(i - 1.5) * 4}deg) translateX(${(i - 1.5) * 8}px)` }}>
          <div className="h-3 w-12 rounded-full bg-black/40" />
          <div className="mt-3 h-2 w-24 rounded-full bg-black/25" />
          <div className="mt-2 h-2 w-16 rounded-full bg-black/25" />
        </div>
      ))}
      <style>{`.group:hover [aria-hidden] > div:nth-child(1){transform:rotate(-22deg) translateX(-56px)!important}.group:hover [aria-hidden] > div:nth-child(2){transform:rotate(-8deg) translateX(-18px)!important}.group:hover [aria-hidden] > div:nth-child(3){transform:rotate(8deg) translateX(18px)!important}.group:hover [aria-hidden] > div:nth-child(4){transform:rotate(22deg) translateX(56px)!important}`}</style>
    </div>
  )
}

/** rrbuddy: a small relationship web with pulsing nodes. */
export function NodesArt({ color = '#1b1b1f' }) {
  const reduced = useReducedMotion()
  const hub = [150, 100]
  const leaves = [[40, 40], [60, 160], [150, 175], [250, 150], [265, 60], [170, 20], [80, 100]]
  return (
    <svg viewBox="0 0 300 200" className="w-full" fill="none" aria-hidden="true">
      {leaves.map(([x, y]) => <line key={`${x}${y}`} x1={hub[0]} y1={hub[1]} x2={x} y2={y} stroke={color} strokeWidth="2.5" />)}
      {leaves.map(([x, y], i) => (
        <motion.circle key={`c${x}${y}`} cx={x} cy={y} r="11" fill="#f3ede0" stroke={color} strokeWidth="3"
          animate={reduced ? {} : { scale: [1, 1.25, 1] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }} style={{ transformOrigin: `${x}px ${y}px` }} />
      ))}
      <circle cx={hub[0]} cy={hub[1]} r="22" fill={color} />
      <circle cx={hub[0]} cy={hub[1]} r="8" fill="#ffc400" />
    </svg>
  )
}
