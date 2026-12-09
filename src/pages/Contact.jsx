import { useState } from 'react'
import LeadForm from '../components/LeadForm'
import SplitText from '../animations/SplitText'
import { Arrow, Note } from '../components/Marks'
import { socials } from '../data/site'
import { useSEO } from '../hooks/useSEO'

export default function Contact() {
  useSEO({ title: 'Contact', description: 'Have an idea, a project, a sketch in mind — or just want to say hello?' })
  const [pencil, setPencil] = useState(false)
  return (
    <div className="px-5 pb-24 pt-40 md:px-10">
      <div className="mx-auto grid max-w-[1500px] gap-16 md:grid-cols-12">
        <header className="md:col-span-5">
          <p className="label !opacity-100">Contact</p>
          <SplitText as="h1" text="Let’s connect." inView={false} className="display riso-b mt-4 block text-[16vw] font-black italic text-b md:text-[7.5vw]" />
          <p className="mt-8 max-w-sm text-lg opacity-85">Have an idea, a project, a sketch in mind — or just want to say hello?</p>
          <ul className="mt-12 space-y-3">
            {Object.values(socials).map((s) => (
              <li key={s.label} className="flex items-baseline gap-4">
                <span className="label w-24">{s.label}</span>
                {s.url ? <a href={s.url} target="_blank" rel="noreferrer noopener" className="u-link font-display text-2xl font-bold">{s.handle || s.url}</a> : <span className="opacity-40">coming soon</span>}
              </li>
            ))}
          </ul>
          <div className="relative mt-12 hidden md:block"><Note rotate={-6}>there’s a drawing pad inside →</Note><Arrow className="absolute left-48 top-6 h-12 w-20" delay={0.5} /></div>
          <button type="button" onClick={() => setPencil((v) => !v)} aria-label="A small pencil" className="mt-10 text-3xl opacity-50 transition hover:opacity-100">✎</button>
          {pencil && <p className="hand mt-2 text-3xl text-b">psst — the best sketches start as a single line.</p>}
        </header>
        <div className="md:col-span-7"><LeadForm /></div>
      </div>
    </div>
  )
}
