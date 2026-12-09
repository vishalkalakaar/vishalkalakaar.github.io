import { useEffect } from 'react'

const BASE = 'Vishal Shakya — Software Developer & Artist'

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    const [k, v] = selector.replace(/^meta\[|\]$/g, '').split('=')
    el.setAttribute(k, v.replace(/"/g, ''))
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

/** Per-page title + description + Open Graph. */
export function useSEO({ title, description }) {
  useEffect(() => {
    const full = title ? `${title} — Vishal Shakya` : BASE
    document.title = full
    window.__baseTitle = full
    if (description) {
      setMeta('meta[name="description"]', 'content', description)
      setMeta('meta[property="og:description"]', 'content', description)
    }
    setMeta('meta[property="og:title"]', 'content', full)
  }, [title, description])
}
