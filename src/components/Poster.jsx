import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FanArt, NodesArt, RailArt } from './PosterArt'

/**
 * Each project is a poster with its own colour and composition. They stack like sheets of
 * paper as you scroll (sticky), and tilt on hover. Fixed colours: they pop in both modes.
 */
function Meta({ p, color }) {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-3 font-mono text-[0.7rem] uppercase tracking-[0.12em]" style={{ color }}>
      <div><dt className="opacity-60">Category</dt><dd className="font-bold">{p.category}</dd></div>
      <div><dt className="opacity-60">Chapter</dt><dd className="font-bold">{p.index} / 03</dd></div>
      {p.integrations.length > 0 && <div className="col-span-2"><dt className="opacity-60">Integrations</dt><dd className="font-bold">{p.integrations.join(' · ')}</dd></div>}
    </dl>
  )
}

const LAYOUT = {
  mybond: (p) => (
    <div className="grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <h3 className="display text-[15vw] font-black italic md:text-[8.5vw]">{p.title}</h3>
        <p className="mt-4 max-w-md text-lg">{p.tagline}</p>
      </div>
      <div className="space-y-8 md:col-span-5"><RailArt color={p.theme.fg} accent={p.theme.accent} /><Meta p={p} color={p.theme.fg} /></div>
    </div>
  ),
  rrfinance: (p) => (
    <div className="grid items-center gap-8 md:grid-cols-12">
      <div className="order-2 md:order-1 md:col-span-5"><FanArt /></div>
      <div className="order-1 md:order-2 md:col-span-7 md:text-right">
        <h3 className="display text-[13vw] font-black md:text-[7.5vw]">{p.title}</h3>
        <p className="mt-4 max-w-md text-lg md:ml-auto">{p.tagline}</p>
        <div className="mt-6 md:flex md:justify-end"><Meta p={p} color={p.theme.fg} /></div>
      </div>
    </div>
  ),
  rrbuddy: (p) => (
    <div className="grid items-center gap-8 md:grid-cols-12">
      <div className="md:col-span-5"><NodesArt color={p.theme.fg} /></div>
      <div className="md:col-span-7">
        <h3 className="display text-[14vw] font-black italic md:text-[8vw]">{p.title}</h3>
        <p className="mt-4 max-w-md text-lg">{p.tagline}</p>
        <div className="mt-6"><Meta p={p} color={p.theme.fg} /></div>
      </div>
    </div>
  ),
}

export default function Poster({ project, order }) {
  const t = project.theme
  const Body = LAYOUT[project.id]
  return (
    <div className="sticky" style={{ top: 64 + order * 14 }}>
      <motion.div whileHover={{ rotate: order % 2 ? 0.6 : -0.6, y: -4 }} className="group">
        <Link to={`/work/${project.id}`} data-cursor-label="View project →" aria-label={`View case study: ${project.title}`}
          className="relative block min-h-[70vh] overflow-hidden rounded-t-[2rem] border-2 border-[#1b1b1f] p-6 shadow-[0_-12px_30px_-12px_rgba(0,0,0,.45)] md:p-12"
          style={{ background: t.bg, color: t.fg }}>
          <div aria-hidden="true" className="halftone pointer-events-none absolute -right-10 -top-10 h-72 w-72 opacity-25" style={{ color: t.accent, WebkitMaskImage: 'radial-gradient(circle, #000, transparent 70%)', maskImage: 'radial-gradient(circle, #000, transparent 70%)' }} />
          <div className="relative mb-10 flex items-start justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-widest">{project.index} — {project.chapter}</span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 transition-transform duration-300 group-hover:rotate-45" style={{ borderColor: t.fg }}><ArrowUpRight /></span>
          </div>
          <div className="relative">{Body(project)}</div>
        </Link>
      </motion.div>
    </div>
  )
}
