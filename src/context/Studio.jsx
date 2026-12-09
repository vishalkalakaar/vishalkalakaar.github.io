import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

/**
 * "Studio" = the global toys: DEV(blueprint) <-> ART(paper) mode, wobble filter,
 * doodle mode, terminal. Mode flips with an expanding ink circle (View Transitions).
 */
const StudioContext = createContext(null)

export const INKS = ['b', 'a', 'c', 'd', 'e']
export const routeMode = (p) => (p === '/' || p.startsWith('/work') ? 'dev' : 'art')
export const originOf = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

export function StudioProvider({ children }) {
  const [mode, setModeState] = useState(() => document.documentElement.dataset.mode || 'dev')
  const [manual, setManual] = useState(false)
  const [wobble, setWobble] = useState(false)
  const [doodle, setDoodle] = useState(false)
  const [ink, setInk] = useState('b')
  const [terminal, setTerminal] = useState(false)
  const [clearTick, setClearTick] = useState(0)
  const modeRef = useRef(mode)

  useEffect(() => {
    document.documentElement.classList.toggle('wobble-on', wobble)
  }, [wobble])

  const setMode = useCallback((next, origin) => {
    if (modeRef.current === next) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const apply = () => {
      modeRef.current = next
      document.documentElement.dataset.mode = next
      setModeState(next)
    }
    if (!document.startViewTransition || reduced || !origin) {
      apply()
      return
    }
    const { x, y } = origin
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const t = document.startViewTransition(() => {
      flushSync(apply)
    })
    t.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 750, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
      .catch(() => {})
  }, [])

  const toggleMode = useCallback(
    (origin) => {
      setManual(true)
      setMode(modeRef.current === 'dev' ? 'art' : 'dev', origin)
    },
    [setMode],
  )
  const chooseMode = useCallback(
    (next, origin) => {
      setManual(true)
      setMode(next, origin)
    },
    [setMode],
  )

  const value = useMemo(
    () => ({
      mode, manual, setMode, toggleMode, chooseMode,
      wobble, setWobble, doodle, setDoodle, ink, setInk,
      terminal, setTerminal, clearTick, clearDoodles: () => setClearTick((n) => n + 1),
    }),
    [mode, manual, setMode, toggleMode, chooseMode, wobble, doodle, ink, terminal, clearTick],
  )
  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export const useStudio = () => useContext(StudioContext)
