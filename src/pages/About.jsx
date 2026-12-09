import { motion } from 'framer-motion'
import { profileImage } from '../data/site'
import { philosophy } from '../data/story'
import SplitText from '../animations/SplitText'
import Reveal from '../animations/Reveal'
import Roadmap from '../components/Roadmap'
import SplitSlider from '../components/SplitSlider'
import { Note, Tape } from '../components/Marks'
import { CTA, Heading } from '../sections/Blocks'
import { useSEO } from '../hooks/useSEO'

const layers = [
  ['Development', 'ASP.NET, .NET and C# are my main stack. I work across backend and frontend and build database-driven web applications.'],
  ['FinTech', 'A secondary-market bond platform, a multi-product finance platform and a sub-broker management platform.'],
  ['APIs', 'I consume APIs and build them, including for Android applications. In real products I have worked with integrations involving NSE, NSDL, CDSL and Digio.'],
  ['Frontend', 'HTML, CSS, Bootstrap, Tailwind CSS, JavaScript, jQuery and React — plus Laravel and WordPress from earlier chapters.'],
  ['AI', 'I actively use and explore modern AI tools to work faster, research better and experiment more.'],
  ['Sketching', 'Pencil sketches and portraits. I post them on Instagram at @vishal_kalakaar.'],
]

export default function About() {
  useSEO({ title: 'About', description: 'Software developer and sketch artist. From web designer to ASP.NET / .NET developer building FinTech products.' })
  return (
    <>
      <header className="px-5 pb-20 pt-40 md:px-10">
        <div className="mx-auto grid max-w-[1500px] items-end gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label !opacity-100">About</p>
            <SplitText as="h1" text="A developer who builds systems. An artist who sees beyond them." inView={false} className="display mt-4 block text-[11vw] font-black italic md:text-[5.4vw]" />
          </div>
          <motion.figure initial={{ opacity: 0, rotate: 6, y: 30 }} animate={{ opacity: 1, rotate: 3, y: 0 }} transition={{ delay: 0.3, type: 'spring', stiffness: 120, damping: 14 }} className="relative md:col-span-4 md:col-start-9">
            <Tape className="-top-3 left-1/3" />
            <div className="sheet-paper p-3 pb-14">
              {/* Replace src/assets/profile/profile.jpg with your photo */}
              <img src={profileImage} alt="Portrait of Vishal Shakya (placeholder)" className="aspect-[4/5] w-full object-cover" />
            </div>
            <figcaption className="absolute bottom-3 left-0 right-0 text-center"><Note color="fg" rotate={-2}>that’s me (soon)</Note></figcaption>
          </motion.figure>
        </div>
      </header>

      <section className="px-5 pb-24 md:px-10">
        <Reveal className="mx-auto max-w-[900px] space-y-6 text-xl leading-relaxed">
          <p>I started my career as a web designer. I was hired to design — and ended up taking responsibility for a complete Laravel project: frontend, backend, application development, database work, delivery.</p>
          <p>That’s when design stopped being only about how things look, and became about how whole products are built. I moved deeper into software, into ASP.NET and .NET, into APIs, and into financial technology.</p>
          <p className="hand text-4xl text-b">Through all of it, I kept drawing.</p>
        </Reveal>
      </section>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <Heading kicker="Two modes" className="mb-10">Both sides, one desk.</Heading>
          <SplitSlider />
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <Heading kicker="Career, as a journey" className="mb-16">Follow the pencil.</Heading>
          <Roadmap />
        </div>
      </section>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <p className="label !opacity-100">Layers</p>
          <ul className="mt-8 divide-y-2 divide-dashed divide-fg/20 border-y-2 border-dashed hair">
            {layers.map(([k, v], i) => (
              <Reveal as="li" key={k} delay={i * 0.04} className="grid gap-3 py-8 md:grid-cols-[4rem_14rem_1fr]">
                <span className="label tabular-nums">0{i + 1}</span>
                <span className="display text-3xl font-bold">{k}</span>
                <span className="max-w-2xl opacity-85">{v}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <ul className="mx-auto max-w-[1500px] space-y-4">
          {philosophy.map((l, i) => <Reveal as="li" key={l} delay={i * 0.06} className="display text-4xl font-bold md:text-6xl">{l}</Reveal>)}
        </ul>
      </section>
      <CTA question="Something on your mind?" label="Let’s talk" to="/contact" />
    </>
  )
}
