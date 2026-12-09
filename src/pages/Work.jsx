import Poster from '../components/Poster'
import SplitText from '../animations/SplitText'
import { CTA } from '../sections/Blocks'
import { projects } from '../data/projects'
import { useSEO } from '../hooks/useSEO'

export default function Work() {
  useSEO({ title: 'Work', description: 'Three chapters of FinTech product work: mybond.in, rrfinance.com and rrbuddy.com.' })
  return (
    <>
      <header className="grid-paper px-5 pb-16 pt-40 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <p className="label !opacity-100">Selected work · 03 chapters</p>
          <SplitText as="h1" text="Three chapters." inView={false} className="display riso mt-4 block text-[17vw] font-black italic text-a md:text-[12vw]" />
          <p className="mt-8 max-w-2xl text-lg opacity-85">From financial transactions, to a whole ecosystem of products, to the operations that keep partners running. Real products, built as part of real teams.</p>
        </div>
      </header>
      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-[1500px]">{projects.map((p, i) => <Poster key={p.id} project={p} order={i} />)}</div>
      </section>
      <CTA question="Have a project in mind?" label="Start a conversation" to="/contact?type=web" />
    </>
  )
}
