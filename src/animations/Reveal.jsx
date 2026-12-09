import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from './variants'
import { useReducedMotion } from './useReducedMotion'

/** Scroll-triggered fade/rise. Wrap any block. */
export default function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const reduced = useReducedMotion()
  const Tag = motion[as] || motion.div
  if (reduced) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }
  return (
    <Tag
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </Tag>
  )
}
