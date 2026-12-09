import { Link } from 'react-router-dom'
import Reveal from '../animations/Reveal'
import SplitText from '../animations/SplitText'
import { Squiggle } from '../components/Marks'
import { originOf, useStudio } from '../context/Studio'
import { philosophy } from '../data/story'

export function Heading({ kicker, children, className = '' }) {
  return (
    <div className={className}>
      <p className="label !opacity-100">{kicker}</p>
      <SplitText as="h2" text={children} className="display mt-3 block text-[12vw] font-black italic leading-[0.95] md:text-[6.4vw]" />
    </div>
  )
}

export function WhatIBuild() {
  const rows = [
    ['FinTech platforms', 'Bonds, financial products, partner operations.'],
    ['APIs & integrations', 'Consuming complex third-party APIs. Building my own, including for Android apps.'],
    ['Web applications', 'Database-driven products, front to back.'],
  ]
  return (
    <section className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <Heading kicker="What I build">Systems that don’t fit in a simple box.</Heading>
        <ul className="mt-12 divide-y-2 divide-dashed divide-fg/20 border-y-2 border-dashed hair">
          {rows.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="group grid gap-2 py-7 transition-colors hover:bg-a/10 md:grid-cols-[4rem_1fr_1.3fr] md:items-baseline md:px-4">
              <span className="label tabular-nums">0{i + 1}</span>
              <span className="display text-3xl font-bold transition-transform duration-300 group-hover:translate-x-2 md:text-5xl">{t}</span>
              <span className="opacity-80">{d}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Philosophy + two big buttons that flip the page with the ink circle. */
export function Philosophy() {
  const { mode, chooseMode } = useStudio()
  return (
    <section className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <p className="label !opacity-100">Philosophy</p>
        <ul className="mt-8 space-y-4">
          {philosophy.map((l, i) => (
            <Reveal as="li" key={l} delay={i * 0.06}>
              <span className="display relative inline-block text-[8.5vw] font-bold leading-[1.02] md:text-[4.6vw]">{l}{i === 2 && <Squiggle delay={0.4} />}</span>
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-center gap-4">
          <span className="hand text-3xl text-b">pick your tool →</span>
          <button type="button" aria-pressed={mode === 'dev'} onClick={(e) => chooseMode('dev', originOf(e))} className={`rounded-full border-2 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] ${mode === 'dev' ? 'border-fg bg-fg text-bg' : 'border-fg/40'}`}>⌨ code</button>
          <button type="button" aria-pressed={mode === 'art'} onClick={(e) => chooseMode('art', originOf(e))} className={`rounded-full border-2 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] ${mode === 'art' ? 'border-fg bg-fg text-bg' : 'border-fg/40'}`}>✎ pencil</button>
        </div>
      </div>
    </section>
  )
}

export function CTA({ question, label, to = '/contact' }) {
  return (
    <Reveal className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-6 border-t-2 border-dashed hair px-5 py-14 md:flex-row md:items-center md:px-10">
      <p className="display text-4xl font-bold md:text-6xl">{question}</p>
      <Link to={to} className="rounded-full border-2 border-current px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-all hover:-rotate-2 hover:bg-b hover:text-[#1b1b1f]">{label} →</Link>
    </Reveal>
  )
}
