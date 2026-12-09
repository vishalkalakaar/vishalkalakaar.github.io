import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, site, socials } from '../data/site'
import { ease } from '../animations/variants'

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
      {/* swap this stamp for a real logo later */}
      <span className="display flex h-10 w-10 -rotate-6 items-center justify-center rounded-full border-2 border-current text-lg font-black italic">{site.monogram}</span>
      <span className="hidden font-mono text-xs font-bold uppercase tracking-tight sm:inline">{site.name}</span>
    </Link>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [open])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${scrolled ? 'border-b border-dashed hair bg-bg/80 py-2 backdrop-blur-md' : 'py-5'}`}>
        <nav aria-label="Primary" className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10">
          <Brand />
          <ul className="hidden items-center gap-9 md:flex">
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className="relative font-mono text-xs font-bold uppercase tracking-[0.14em]">
                  {({ isActive }) => (
                    <span className="relative inline-block pb-1">
                      <span className={isActive ? '' : 'opacity-70 hover:opacity-100'}>{n.label}</span>
                      {isActive && (
                        <motion.svg layoutId="nav-squiggle" viewBox="0 0 60 8" className="absolute -bottom-1 left-0 h-2 w-full text-b" fill="none" preserveAspectRatio="none">
                          <path d="M1 4 C 8 0, 12 8, 20 4 S 34 0, 40 4 S 52 8, 59 3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                        </motion.svg>
                      )}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <span className="label hidden items-center gap-2 lg:flex">terminal <span className="kbd">/</span></span>
            <button type="button" className="p-1 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col justify-between px-6 pb-10 pt-28"
            style={{ background: 'rgb(var(--bg))', backgroundImage: 'repeating-linear-gradient(transparent 0 47px, rgb(var(--line) / .15) 47px 48px)' }}
            initial={{ clipPath: 'circle(0px at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }} exit={{ clipPath: 'circle(0px at 92% 4%)' }}
            transition={{ duration: 0.6, ease }}>
            <ul>
              {[{ to: '/', label: 'Home' }, ...nav].map((n, i) => (
                <motion.li key={n.to} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.07, ease }}>
                  <NavLink to={n.to} className="display block text-[17vw] font-black italic leading-[1.05]">
                    <span className="label mr-3 align-top not-italic">0{i + 1}</span>{n.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="flex items-end justify-between">
              <p className="label">{socials.instagram.handle}</p>
              <p className="hand text-3xl text-b">logic + pencil</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
