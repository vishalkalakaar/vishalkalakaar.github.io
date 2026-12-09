import { useEffect } from 'react'
import Lenis from 'lenis'
import { useLocation } from 'react-router-dom'

let lenisInstance = null
export const getLenis = () => lenisInstance

/** Lenis smooth scroll (skipped for reduced motion). Resets scroll after the page sheet covers the screen. */
export function useSmoothScroll() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    lenisInstance = lenis
    let raf
    const loop = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }, 380)
    return () => clearTimeout(t)
  }, [pathname])
}
