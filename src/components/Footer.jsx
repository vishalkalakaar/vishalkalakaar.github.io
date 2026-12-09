import { Link } from 'react-router-dom'
import { nav, site, socials } from '../data/site'

export default function Footer() {
  const links = Object.values(socials).filter((s) => s.url)
  return (
    <footer className="relative border-t-2 border-dashed hair">
      <div className="mx-auto max-w-[1500px] px-5 pb-8 pt-14 md:px-10">
        <Link to="/contact" data-cursor-label="Let’s talk →" className="display block text-[16vw] font-black italic leading-[0.9] text-b md:text-[11vw]">
          Let’s talk.
        </Link>
        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="font-mono text-sm font-bold uppercase">{site.name} <span className="opacity-60">· software developer × artist</span></p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="label u-link !opacity-80">{n.label}</Link></li>)}
            {links.map((s) => (
              <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer noopener" className="label u-link !opacity-80">{s.label}</a></li>
            ))}
          </ul>
        </div>
        <p className="label mt-8">
          © {new Date().getFullYear()} · {/* tiny developer comment */}
          <span className="opacity-70">// built with React, a 2B pencil and too many ideas · press / for terminal</span>
        </p>
      </div>
    </footer>
  )
}
