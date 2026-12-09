import Desk from '../components/Desk'
import Reveal from '../animations/Reveal'
import SplitText from '../animations/SplitText'
import { ScribbleCircle } from '../components/Marks'
import { CTA } from '../sections/Blocks'
import { artworks } from '../data/art'
import { socials } from '../data/site'
import { useSEO } from '../hooks/useSEO'

export default function Art() {
  useSEO({ title: 'Art', description: 'Pencil sketches and portraits by Vishal Shakya. When the screen goes quiet, I draw.' })
  return (
    <>
      <header className="px-5 pb-12 pt-40 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <p className="label !opacity-100">The other side of my screen</p>
          <h1 className="display mt-4 text-[17vw] font-black italic leading-[0.9] md:text-[11vw]">
            <SplitText text="Pencil," inView={false} />{' '}
            <span className="riso relative inline-block text-b"><SplitText text="paper," inView={false} delay={0.15} /><ScribbleCircle color="a" delay={1} /></span>{' '}
            <SplitText text="people." inView={false} delay={0.3} />
          </h1>
          <p className="mt-8 max-w-xl text-lg opacity-85">Turning blank paper into faces, emotions and stories. Pick up a sheet, move it, tidy the desk — or make a mess.</p>
        </div>
      </header>

      <Desk works={artworks} />

      <section className="mx-auto mt-24 flex max-w-[1500px] flex-col items-start justify-between gap-6 border-t-2 border-dashed px-5 py-14 hair md:flex-row md:items-center md:px-10">
        <Reveal>
          <p className="display text-5xl font-black italic md:text-7xl">More sketches live here.</p>
          <p className="label mt-3 !opacity-100">{socials.instagram.handle}</p>
        </Reveal>
        <a href={socials.instagram.url} target="_blank" rel="noreferrer noopener" className="rounded-full border-2 border-current bg-b px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1b1b1f] transition-transform hover:-rotate-2 hover:scale-105">Visit Instagram →</a>
      </section>
      <CTA question="Want a sketch of your own?" label="Commission a sketch" to="/contact?type=sketch" />
    </>
  )
}
