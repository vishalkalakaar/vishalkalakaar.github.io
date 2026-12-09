import { artWords, devWords } from '../data/story'

/** Two taped strips crossing like an X: code words one way, pencil words the other. */
function Strip({ items, className, reverse = false, mono = false }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee-wrap absolute left-[-6%] top-1/2 w-[112%] -translate-y-1/2 overflow-hidden py-3 shadow-lg ${className}`} aria-hidden="true">
      <div className={`animate-marquee flex w-max gap-10 whitespace-nowrap ${reverse ? '[animation-direction:reverse]' : ''}`}>
        {row.map((t, i) => (
          <span key={i} className={mono ? 'font-mono text-xl font-extrabold uppercase md:text-3xl' : 'hand text-3xl md:text-5xl'}>{t} <span className="opacity-60">✦</span></span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative my-6 h-48 overflow-hidden md:h-60" role="presentation">
      <Strip items={devWords} mono className="rotate-[-2.5deg] bg-a text-bg" />
      <Strip items={artWords} reverse className="rotate-[2deg] bg-b text-[#1b1b1f]" />
    </div>
  )
}
