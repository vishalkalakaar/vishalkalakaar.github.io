import { useState } from 'react'
import { motion } from 'framer-motion'
import { elements, groups } from '../data/story'

/** The stack as a periodic table. Filter by group, hover to lift, click to inspect. */
export default function ElementsTable() {
  const [filter, setFilter] = useState(null)
  const [sel, setSel] = useState(elements[1])
  const g = groups[sel.group]

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter by group">
        <button type="button" onClick={() => setFilter(null)} aria-pressed={!filter}
          className={`rounded-full border-2 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-widest ${!filter ? 'border-fg bg-fg text-bg' : 'border-fg/30'}`}>All</button>
        {Object.entries(groups).map(([k, v]) => (
          <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(filter === k ? null : k)}
            className={`rounded-full border-2 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-widest transition-colors`}
            style={{ borderColor: `rgb(var(--${v.color}))`, background: filter === k ? `rgb(var(--${v.color}))` : 'transparent', color: filter === k ? '#1b1b1f' : 'inherit' }}>
            {v.label}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_18rem]">
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7">
          {elements.map((el) => {
            const c = groups[el.group].color
            const dim = filter && filter !== el.group
            return (
              <li key={el.n}>
                <motion.button type="button" onClick={() => setSel(el)} aria-label={`${el.name} — ${groups[el.group].label}`} aria-pressed={sel.n === el.n}
                  whileHover={{ y: -6, rotate: -2, scale: 1.07 }} animate={{ opacity: dim ? 0.2 : 1 }}
                  className="relative flex aspect-square w-full flex-col justify-between border-2 p-2 text-left"
                  style={{ borderColor: `rgb(var(--${c}))`, background: `rgb(var(--${c}) / ${sel.n === el.n ? 0.55 : 0.2})` }}>
                  <span className="font-mono text-[0.6rem] opacity-70">{el.n}</span>
                  <span className="display text-3xl font-black italic md:text-4xl">{el.sym}</span>
                  <span className="truncate font-mono text-[0.55rem] uppercase tracking-wider">{el.name}</span>
                </motion.button>
              </li>
            )
          })}
        </ul>

        <aside aria-live="polite" className="sheet-paper -rotate-1 self-start p-5">
          <p className="label !opacity-100">Element {sel.n}</p>
          <p className="display mt-1 text-7xl font-black italic" style={{ color: `rgb(${g.color === 'fg' ? '27 27 31' : `var(--${g.color})`})`, WebkitTextStroke: '1.5px #1b1b1f' }}>{sel.sym}</p>
          <p className="font-display text-2xl font-bold">{sel.name}</p>
          <p className="label mt-3 !opacity-100">{g.label}</p>
          <p className="mt-2 text-sm leading-snug">{g.line}</p>
          <p className="hand mt-3 text-xl opacity-70">atomic mass: ∞ (still learning)</p>
        </aside>
      </div>
    </div>
  )
}
