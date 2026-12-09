// Images uploaded through /admin live in /uploads (served by the site server).
// The manifest maps slot key -> file mtime, used as a cache-buster.
const urls = {}
export async function loadOverrides() {
  try {
    const r = await fetch('/uploads/manifest.json', { cache: 'no-store' })
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return
    const m = await r.json()
    for (const k of Object.keys(urls)) delete urls[k]
    for (const [k, v] of Object.entries(m)) urls[k] = `/uploads/${k}?v=${v}`
  } catch { /* static host without the server: shipped images are used */ }
}
export const ov = (key, fallback) => urls[key] || fallback

/** Any image file → resized JPEG blob (max 2200px). */
export function toJpeg(file, max = 2200, q = 0.88) {
  return new Promise((res, rej) => {
    const img = new Image(); const u = URL.createObjectURL(file)
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(u); c.toBlob((b) => (b ? res(b) : rej(new Error('encode failed'))), 'image/jpeg', q)
    }
    img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('Not a readable image')) }
    img.src = u
  })
}
