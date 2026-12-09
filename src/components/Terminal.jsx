import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useStudio } from '../context/Studio'

/**
 * Hidden terminal — press "/" anywhere. Try `help`.
 * Command handling lives in run(); add your own jokes there.
 */
const ROUTES = {
  home: '/', work: '/work', about: '/about', art: '/art', contact: '/contact',
  mybond: '/work/mybond', rrfinance: '/work/rrfinance', rrbuddy: '/work/rrbuddy',
}
const HELP = [
  'commands:',
  '  work · about · art · contact     jump to a page',
  '  mybond · rrfinance · rrbuddy    open a case study',
  '  stack                           what I build with',
  '  mode dev|art                    flip blueprint ↔ paper',
  '  wobble · doodle                 toggle hand-drawn toys',
  '  coffee · whoami · sudo hire vishal · konami',
  '  clear · exit',
]

export default function Terminal() {
  const { terminal, setTerminal, chooseMode, setWobble, wobble, setDoodle, doodle } = useStudio()
  const navigate = useNavigate()
  const [lines, setLines] = useState([{ k: 'out', t: 'vishal@desk — type "help". (esc to close)' }])
  const [val, setVal] = useState('')
  const inputRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        setTerminal(true)
      }
      if (e.key === 'Escape') setTerminal(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setTerminal])

  useEffect(() => {
    if (terminal) setTimeout(() => inputRef.current?.focus(), 50)
  }, [terminal])
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [lines])

  const go = (path) => setTimeout(() => navigate(path), 350)

  const run = (raw) => {
    const cmd = raw.trim()
    if (!cmd) return []
    const [c, ...args] = cmd.toLowerCase().split(/\s+/)
    if (ROUTES[c]) { go(ROUTES[c]); return [`→ opening ${c}…`] }
    switch (c) {
      case 'help': case '?': return HELP
      case 'ls': return ['work/  art/  about/  contact/  secrets/ (nice try)']
      case 'cd': case 'open': case 'goto':
        if (ROUTES[args[0]]) { go(ROUTES[args[0]]); return [`→ ${args[0]}`] }
        return [`no such place: ${args[0] || ''}`]
      case 'whoami': return ['vishal — developer by day, pencil-wielder when the screen goes quiet.']
      case 'stack': return ['.NET · ASP.NET · C# · Laravel', 'HTML · CSS · Bootstrap · Tailwind · JavaScript · jQuery · React', 'REST · API consumption · API development · NSE · NSDL · CDSL · Digio', 'WordPress · modern AI tools']
      case 'mode': {
        const m = args[0] === 'art' || args[0] === 'paper' ? 'art' : args[0] === 'dev' || args[0] === 'blueprint' ? 'dev' : null
        if (!m) return ['usage: mode dev|art']
        chooseMode(m, { x: window.innerWidth / 2, y: window.innerHeight - 60 })
        return [`mode → ${m}`]
      }
      case 'wobble': setWobble(!wobble); return [`wobble ${!wobble ? 'on — everything is hand-drawn now' : 'off'}`]
      case 'doodle': case 'draw': setDoodle(!doodle); setTerminal(false); return []
      case 'coffee': return ['☕ brewing… error 418: I’m a teapot. Sharpened a pencil instead. ✎']
      case 'pencil': return ['✎ sharpened. 2B or not 2B?']
      case 'konami': return ['↑ ↑ ↓ ↓ ← → ← → B A  (on the page, not here)']
      case 'date': return [new Date().toString()]
      case 'echo': return [args.join(' ')]
      case 'rm': return ['nice try. this site has backups and an eraser.']
      case 'sudo':
        if (args.join(' ').includes('hire')) { go('/contact'); return ['[sudo] password for recruiter: ********', 'permission granted ✔ opening contact…'] }
        return ['sudo: you are not in the sudoers file. this incident will be sketched.']
      case 'clear': setLines([]); return null
      case 'exit': case 'close': setTerminal(false); return []
      default: return [`command not found: ${c} — try "help"`]
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const out = run(val)
    if (out === null) { setVal(''); return }
    setLines((l) => [...l, { k: 'in', t: val }, ...out.map((t) => ({ k: 'out', t }))])
    setVal('')
  }

  return (
    <AnimatePresence>
      {terminal && (
        <motion.div role="dialog" aria-label="Terminal" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 left-1/2 z-[110] w-[min(94vw,42rem)] -translate-x-1/2 overflow-hidden rounded-lg border-2 border-[#f3ede0]/30 bg-[#0d1226] font-mono text-[13px] text-[#f3ede0] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/15 px-3 py-2">
            <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" /><i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" /></span>
            <span className="opacity-60">vishal@desk:~$</span>
            <button type="button" onClick={() => setTerminal(false)} className="opacity-60 hover:opacity-100" aria-label="Close terminal">esc</button>
          </div>
          <div ref={listRef} className="max-h-56 overflow-y-auto px-4 py-3" data-native>
            {lines.map((l, i) => (
              <p key={i} className={l.k === 'in' ? 'text-[#ffd23f]' : 'whitespace-pre-wrap opacity-85'}>{l.k === 'in' ? `$ ${l.t}` : l.t}</p>
            ))}
          </div>
          <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/15 px-4 py-2">
            <span className="text-[#ffd23f]">$</span>
            <input ref={inputRef} value={val} onChange={(e) => setVal(e.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck="false"
              className="flex-1 bg-transparent outline-none placeholder:opacity-40" placeholder="type a command…" />
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
