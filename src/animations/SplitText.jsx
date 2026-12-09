import { motion } from 'framer-motion'
import { ease } from './variants'
import { useReducedMotion } from './useReducedMotion'

/**
 * Kinetic headline: each word slides up out of a mask.
 * `as` controls the tag so headings stay semantic.
 */
export default function SplitText({ text, as: Tag = 'span', className = '', delay = 0, stagger = 0.06, inView = true }) {
  const reduced = useReducedMotion()
  const words = text.split(' ')
  const MotionTag = motion[Tag] || motion.span

  if (reduced) return <Tag className={className}>{text}</Tag>

  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
    : { initial: 'hidden', animate: 'show' }

  return (
    <MotionTag
      className={className}
      aria-label={text}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.8, ease } } }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
