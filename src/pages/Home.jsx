import { Link } from 'react-router-dom'
import Hero from '../sections/Hero'
import FlipSection from '../sections/FlipSection'
import { CTA, Heading, Philosophy, WhatIBuild } from '../sections/Blocks'
import Marquee from '../components/Marquee'
import SplitSlider from '../components/SplitSlider'
import Roadmap from '../components/Roadmap'
import Poster from '../components/Poster'
import ElementsTable from '../components/ElementsTable'
import AIPair from '../components/AIPair'
import Desk from '../components/Desk'
import Reveal from '../animations/Reveal'
import { artworks } from '../data/art'
import { projects } from '../data/projects'
import { useSEO } from '../hooks/useSEO'

/** Story: intro → who → journey → what I build → projects → stack → AI → flip to paper → art → philosophy → connect */
export default function Home() {
  useSEO({ description: 'I build digital systems. I draw human stories. Software developer (ASP.NET / .NET, FinTech) and pencil sketch artist.' })
  return (
    <>
      <Hero />
      <Marquee />

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <Heading kicker="Who is Vishal?">Two modes. One person.</Heading>
          <p className="mb-8 mt-4 max-w-xl opacity-80">I started with pixels. Then I learned what happens behind them. Drag the handle to switch sides.</p>
          <SplitSlider />
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <Heading kicker="The journey" className="mb-16">Follow the pencil.</Heading>
          <Roadmap />
        </div>
      </section>

      <WhatIBuild />

      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <Heading kicker="Selected work · 3 chapters" className="mb-12">Three chapters.</Heading>
          <div>
            {projects.map((p, i) => <Poster key={p.id} project={p} order={i} />)}
          </div>
          <p className="mt-6 text-center"><Link to="/work" className="label u-link !opacity-90">All work →</Link></p>
        </div>
      </section>
      <CTA question="Have a project in mind?" label="Start a conversation" to="/contact?type=web" />

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <Heading kicker="Technical world" className="mb-6">The stack, as a periodic table.</Heading>
          <Reveal className="mb-10 max-w-xl opacity-80"><p>Not skill bars. Pick a group, hover, click. Worked with complex third-party financial APIs and integrations as part of real-world products.</p></Reveal>
          <ElementsTable />
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <Heading kicker="Building with AI" className="mb-6">Developer + AI = more leverage.</Heading>
          <Reveal className="mb-12 max-w-xl opacity-80"><p>I actively use and explore modern AI tools as part of how I build. They don’t replace judgement — they give good judgement more room to work.</p></Reveal>
          <AIPair />
        </div>
      </section>

      <FlipSection />

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <Heading kicker="My art" className="mb-10">Faces, emotions, stories.</Heading>
        </div>
        <Desk works={artworks.slice(0, 4)} compact />
        <p className="mt-10 text-center"><Link to="/art" className="label u-link !opacity-90">Enter the full desk →</Link></p>
      </section>
      <CTA question="Want a sketch of your own?" label="Commission a sketch" to="/contact?type=sketch" />

      <Philosophy />
      <CTA question="Something on your mind?" label="Let’s talk" to="/contact" />
    </>
  )
}
