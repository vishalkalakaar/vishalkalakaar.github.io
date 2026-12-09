import SplitText from '../animations/SplitText'
import RevealCanvas from '../components/RevealCanvas'
import { Arrow, Badge, Note, ScribbleCircle, Tape } from '../components/Marks'
import { Link } from 'react-router-dom'
import { heroSketch, site } from '../data/site'

// the "system" hidden beneath the sketch
const CODE = [
  '// beneath every sketch, a system',
  'public class Vishal : IDeveloper, IArtist',
  '{',
  '    Stack        = ".NET · C# · React";',
  '    Integrations = { "NSE", "NSDL", "CDSL", "Digio" };',
  '    Fintech      = true;',
  '',
  '    public void WhenTheScreenGoesQuiet()',
  '    {',
  '        Pencil.Sharpen();',
  '        Paper.Unfold();',
  '        Draw(humanStories);',
  '    }',
  '}',
]
function Line({ text }) {
  const parts = text.split(/("[^"]*"|\/\/.*|\b(?:public|class|void|true)\b)/)
  return (
    <div className="whitespace-pre">
      {parts.map((s, i) => {
        if (s.startsWith('"')) return <span key={i} className="text-a">{s}</span>
        if (s.startsWith('//')) return <span key={i} className="text-d opacity-80">{s}</span>
        if (/^(public|class|void|true)$/.test(s)) return <span key={i} className="text-b">{s}</span>
        return <span key={i}>{s}</span>
      })}
    </div>
  )
}
function CodeLayer() {
  return (
    <div data-mode="dev" className="themed grid-paper absolute inset-0 overflow-hidden p-3 font-mono text-[9px] leading-[1.6] sm:text-[11px] md:p-4 md:text-[11.5px]">
      {CODE.map((l, i) => <Line key={i} text={l} />)}
      <span className="animate-blink mt-1 inline-block h-3 w-1.5 bg-a" />
    </div>
  )
}

export default function Hero() {
  return (
    <section className="grid-paper relative min-h-[100svh] overflow-hidden px-5 pb-16 pt-28 md:px-10">
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-12 md:min-h-[calc(100svh-9rem)] md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label flex items-center gap-2 !opacity-100"><span>Software developer × sketch artist</span><span className="animate-blink inline-block h-3 w-[2px] bg-current" /></p>
          <h1 className="mt-6">
            <span className="riso block font-mono text-[10.5vw] font-extrabold uppercase leading-[0.98] tracking-tighter text-a md:text-[4.9vw]">
              <SplitText as="span" text="I build digital systems." inView={false} delay={0.1} />
            </span>
            <span className="riso-b relative mt-3 inline-block font-display text-[15vw] font-black italic leading-[0.92] text-b md:text-[8vw]" style={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1" }}>
              <SplitText as="span" text="I draw human stories." inView={false} delay={0.5} />
              <ScribbleCircle color="a" delay={1.7} className="hidden md:block" />
            </span>
          </h1>
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-display text-3xl font-bold md:text-4xl">{site.name}</p>
              <p className="mt-2 max-w-md opacity-80">ASP.NET / .NET developer building FinTech products. Pencil sketch artist when the screen goes quiet.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/work" className="rounded-full border-2 border-current bg-a px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-bg transition-transform hover:-rotate-2 hover:scale-105">See the work</Link>
              <span className="label hidden items-center gap-2 lg:flex">or press <span className="kbd">/</span></span>
            </div>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="relative mx-auto w-[82%] max-w-[470px] rotate-[2.5deg] md:w-full">
            <Tape className="-top-3 left-6 -rotate-6" />
            <Tape className="-top-3 right-8 rotate-6" />
            <div className="sheet-paper p-3 pb-4">
              <RevealCanvas src={heroSketch} alt="A pencil sketch portrait. Rub it away to reveal the code beneath.">
                <CodeLayer />
              </RevealCanvas>
            </div>
            <Badge text="SOFTWARE DEVELOPER × SKETCH ARTIST · " className="absolute -bottom-10 -right-6 h-28 w-28 text-fg md:-right-10" />
          </div>
          <div className="pointer-events-none absolute -left-4 top-6 hidden xl:block">
            <Note rotate={-8}>rub the sketch!</Note>
            <Arrow color="b" className="ml-10 h-14 w-20 -rotate-12" delay={1.2} />
          </div>
        </div>
      </div>
    </section>
  )
}
