import { motion } from 'framer-motion'
import { aiChat, aiPoints } from '../data/story'
import { useReducedMotion } from '../animations/useReducedMotion'

/** A tiny scripted pair-programming chat + the list of how AI is used. Honest, not hype. */
export default function AIPair() {
  const reduced = useReducedMotion()
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-16">
      <motion.ol initial="hidden" whileInView="show" viewport={{ once: true, margin: '-15% 0px' }} className="space-y-3" aria-label="Example pairing session">
        {aiChat.map((m, i) => (
          <motion.li key={i} custom={i} variants={{ hidden: { opacity: 0, y: 16, scale: 0.96 }, show: (c) => ({ opacity: 1, y: 0, scale: 1, transition: { delay: reduced ? 0 : c * 0.75, type: 'spring', stiffness: 220, damping: 20 } }) }}
            className={`max-w-[85%] ${m.who === 'me' ? 'ml-auto' : ''}`}>
            <p className="label mb-1">{m.who === 'me' ? 'Vishal' : 'AI'}</p>
            <p className={`px-4 py-3 text-sm md:text-base ${m.who === 'me' ? 'rounded-2xl rounded-br-sm bg-a font-medium text-bg' : 'rounded-2xl rounded-bl-sm border-2 border-dashed border-fg/50 font-mono text-[13px]'}`}>{m.text}</p>
          </motion.li>
        ))}
      </motion.ol>
      <ul>
        {aiPoints.map((p, i) => (
          <motion.li key={p} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="flex items-baseline gap-4 border-b border-dashed hair py-3">
            <span className="label tabular-nums">0{i + 1}</span>
            <span className="display text-2xl font-bold md:text-3xl">{p}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
