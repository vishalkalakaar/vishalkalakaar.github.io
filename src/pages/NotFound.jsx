import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'

export default function NotFound() {
  useSEO({ title: 'Not found' })
  return (
    <section className="flex min-h-[80vh] flex-col justify-center px-5 md:px-10">
      <p className="label !opacity-100">404 — line not found</p>
      <h1 className="display riso mt-4 text-[18vw] font-black italic text-a md:text-[12vw]">Erased.</h1>
      <p className="mt-6 max-w-md text-lg opacity-80">That page got rubbed out. Try the terminal — press <span className="kbd">/</span> and type <span className="font-mono">help</span>.</p>
      <Link to="/" className="label u-link mt-10 !opacity-100">← Back home</Link>
    </section>
  )
}
