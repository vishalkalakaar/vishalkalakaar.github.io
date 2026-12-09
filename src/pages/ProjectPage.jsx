import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getProject, projects } from '../data/projects'
import BondRun from '../components/BondRun'
import DealStack from '../components/DealStack'
import PartnerWeb from '../components/PartnerWeb'
import Reveal from '../animations/Reveal'
import SplitText from '../animations/SplitText'
import { CTA } from '../sections/Blocks'
import { useSEO } from '../hooks/useSEO'
import { ov } from '../lib/overrides'
import shotMyBond from '../assets/projects/mybond/screenshot-01.jpg'
import shotRRFinance from '../assets/projects/rrfinance/screenshot-01.jpg'
import shotRRBuddy from '../assets/projects/rrbuddy/screenshot-01.jpg'

// Replace the files in src/assets/projects/<id>/ and add more imports/entries here.
const shots = { mybond: [ov('projects/mybond/screenshot-01.jpg', shotMyBond)], rrfinance: [ov('projects/rrfinance/screenshot-01.jpg', shotRRFinance)], rrbuddy: [ov('projects/rrbuddy/screenshot-01.jpg', shotRRBuddy)] }
const isEdit = (t) => t.startsWith('EDIT:')

export default function ProjectPage() {
  const { id } = useParams()
  const p = getProject(id)
  useSEO({ title: p?.title, description: p?.tagline })
  if (!p) return <Navigate to="/work" replace />
  const next = projects[(projects.findIndex((x) => x.id === id) + 1) % projects.length]
  const t = p.theme

  return (
    <>
      <header className="relative overflow-hidden px-5 pb-16 pt-36 md:px-10" style={{ background: t.bg, color: t.fg }}>
        <div aria-hidden="true" className="halftone pointer-events-none absolute -right-16 top-10 h-96 w-96 opacity-25" style={{ color: t.accent, WebkitMaskImage: 'radial-gradient(circle,#000,transparent 70%)', maskImage: 'radial-gradient(circle,#000,transparent 70%)' }} />
        <div className="relative mx-auto max-w-[1500px]">
          <Link to="/work" className="label u-link !opacity-90">← All work</Link>
          <p className="label mt-10 !opacity-100">{p.index} / 03 — {p.chapter}</p>
          <SplitText as="h1" text={p.title} inView={false} className="display mt-4 block text-[15vw] font-black italic md:text-[11vw]" />
          <p className="mt-6 max-w-2xl text-xl">{p.tagline}</p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 font-mono text-[0.7rem] uppercase tracking-[0.12em]">
            <div><dt className="opacity-60">Category</dt><dd className="font-bold">{p.category}</dd></div>
            {p.technologies.length > 0 && <div><dt className="opacity-60">Technology</dt><dd className="font-bold">{p.technologies.join(' · ')}</dd></div>}
            {p.integrations.length > 0 && <div><dt className="opacity-60">Integrations</dt><dd className="font-bold">{p.integrations.join(' · ')}</dd></div>}
          </dl>
          <a href={p.url} target="_blank" rel="noreferrer noopener" className="label u-link mt-8 inline-flex items-center gap-1 !opacity-100">Visit {p.title} <ArrowUpRight size={14} /></a>
        </div>
      </header>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1100px]">
          {id === 'mybond' && <BondRun steps={p.journey} details={p.journeyDetail} integrations={p.integrations} />}
          {id === 'rrfinance' && <DealStack products={p.products} />}
          {id === 'rrbuddy' && <PartnerWeb />}
          {id === 'mybond' && (
            <Reveal className="mt-10">
              <p className="label">Where I worked (conceptual, not the real architecture)</p>
              <ol className="mt-3 flex flex-wrap gap-2">{p.stack.map((s, i) => <li key={s} className="rounded-full border-2 border-fg/40 px-4 py-1 font-mono text-xs uppercase tracking-wider"><span className="opacity-50">0{i + 1}</span> {s}</li>)}</ol>
              <p className="mt-6 max-w-2xl opacity-85">Worked with complex third-party financial APIs and integrations as part of a real-world product — NSE, NSDL, CDSL and Digio among them.</p>
            </Reveal>
          )}
          {id === 'rrbuddy' && (
            <Reveal className="mt-10"><ol className="flex flex-wrap items-center gap-3">{p.flow.map((s, i) => <li key={s} className="display text-3xl font-bold">{s}{i < p.flow.length - 1 && <span className="ml-3 opacity-40">→</span>}</li>)}</ol></Reveal>
          )}
        </div>
      </section>

      <section className="border-t-2 border-dashed hair px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1100px]">
          {p.caseStudy.map(([label, text], i) => (
            <Reveal key={label} className="grid gap-3 border-b-2 border-dashed py-9 hair md:grid-cols-[14rem_1fr]">
              <h2 className="label tabular-nums !opacity-100">0{i + 1} — {label}</h2>
              <p className={`text-lg leading-relaxed ${isEdit(text) ? 'hand border-2 border-dashed border-fg/30 p-3 text-2xl opacity-60' : ''}`}>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20 md:px-10">
        <div className="mx-auto max-w-[1100px]">
          <p className="label mb-4 !opacity-100">Screenshots (placeholders)</p>
          <div className="grid gap-6 md:grid-cols-2">
            {shots[id].map((src, i) => <img key={i} src={src} alt={`${p.title} screenshot placeholder ${i + 1}`} loading="lazy" className="w-full -rotate-1 border-2 border-fg" />)}
          </div>
        </div>
      </section>

      <CTA question="Have a project in mind?" label="Start a conversation" to="/contact?type=web" />
      <Link to={`/work/${next.id}`} data-cursor-label="Next chapter →" className="block px-5 py-16 md:px-10 md:py-24" style={{ background: next.theme.bg, color: next.theme.fg }}>
        <div className="mx-auto max-w-[1500px]">
          <p className="label !opacity-100">Next chapter — {next.index}</p>
          <p className="display mt-3 text-[13vw] font-black italic md:text-[8vw]">{next.title}</p>
        </div>
      </Link>
    </>
  )
}
