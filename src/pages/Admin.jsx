import { useEffect, useRef, useState } from 'react'
import { SLOTS } from '../lib/slots'
import { loadOverrides, ov, toJpeg } from '../lib/overrides'

// Shipped (placeholder) images, resolved by Vite so the panel can preview them.
const shipped = import.meta.glob('../assets/**/*.jpg', { eager: true, import: 'default' })
const shippedUrl = (key) => shipped[`../assets/${key}`]
const api = (path, opt = {}) => fetch(`/api/admin/${path}`, { credentials: 'same-origin', ...opt, headers: { 'X-Requested-With': 'admin-panel', ...(opt.headers || {}) } })

export default function Admin() {
  const [state, setState] = useState('checking') // checking | out | in | noserver
  const [, bump] = useState(0)
  const [msg, setMsg] = useState({})
  const [busy, setBusy] = useState(false)
  const bulk = useRef(null)

  useEffect(() => {
    document.title = 'Image panel — Vishal Shakya'
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.appendChild(m)
    api('session').then((r) => r.json()).then((j) => setState(j.ok ? 'in' : 'out')).catch(() => setState('noserver'))
    return () => m.remove()
  }, [])
  const say = (key, t) => setMsg((s) => ({ ...s, [key]: t }))

  async function put(key, file) {
    if (!file || !file.type.startsWith('image/')) return say(key, 'Please choose an image file')
    say(key, 'Uploading…')
    try {
      const blob = await toJpeg(file)
      const r = await api(`upload?key=${encodeURIComponent(key)}`, { method: 'POST', body: blob })
      if (r.status === 401) { setState('out'); return }
      const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Upload failed')
      await loadOverrides(); bump((n) => n + 1)
      say(key, 'Saved to the project folder ✓')
    } catch (e) { say(key, e.message || 'Failed') }
  }
  async function bulkArt(files) {
    const list = [...files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })).slice(0, 8)
    setBusy(true); for (let i = 0; i < list.length; i++) await put(`art/art-0${i + 1}.jpg`, list[i]); setBusy(false)
  }

  if (state === 'checking') return <div className="px-5 pt-40 md:px-10"><p className="label">Checking…</p></div>
  if (state === 'noserver') return (
    <div className="px-5 pb-24 pt-40 md:px-10"><div className="mx-auto max-w-xl">
      <h1 className="display text-5xl font-black italic">Admin needs the server.</h1>
      <p className="mt-5 opacity-85">The image panel can only save files when the site runs through its own server. Run <code>npm run build &amp;&amp; npm start</code> (or <code>npm run dev</code>) and open <code>/admin</code> there.</p>
    </div></div>
  )
  if (state === 'out') return <Login onDone={async () => { await loadOverrides(); setState('in') }} />

  const groups = [...new Set(SLOTS.map((s) => s.group))]
  return (
    <div className="px-5 pb-24 pt-36 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-start justify-between gap-4">
          <p className="label !opacity-100">Image panel</p>
          <button type="button" className="label u-link !opacity-100" onClick={async () => { await api('logout', { method: 'POST' }); setState('out') }}>Sign out</button>
        </div>
        <h1 className="display mt-3 text-5xl font-black italic md:text-7xl">Replace the placeholders.</h1>
        <p className="mt-5 max-w-2xl opacity-85">Pick any photo for each slot. It is resized, saved as a JPG, and written into the project’s <code>src/assets</code> folder (and <code>uploads/</code>, which the live site serves immediately). Reload the site to see it.</p>
        <div className="mt-8">
          <input ref={bulk} type="file" accept="image/*" multiple hidden onChange={(e) => { bulkArt(e.target.files); e.target.value = '' }} />
          <button type="button" disabled={busy} onClick={() => bulk.current.click()} className="rounded-full border-2 border-current bg-b px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1b1b1f]">Bulk: pick up to 8 sketches</button>
          <p className="label mt-2">Bulk fills Artwork 1–8 in filename order. Titles and years are edited in src/data/art.js.</p>
        </div>
        {groups.map((g) => (
          <section key={g} className="mt-14">
            <h2 className="label !opacity-100">{g}</h2>
            <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SLOTS.filter((s) => s.group === g).map((s) => <Slot key={s.key} slot={s} text={msg[s.key]} onFile={(f) => put(s.key, f)} />)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

function Login({ onDone }) {
  const [pw, setPw] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('')
    try {
      const r = await api('login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) })
      const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Login failed'); onDone()
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <div className="px-5 pb-24 pt-40 md:px-10">
      <form onSubmit={submit} className="mx-auto max-w-md">
        <p className="label !opacity-100">Admin</p>
        <h1 className="display mt-3 text-5xl font-black italic">Password, please.</h1>
        <label className="mt-8 block"><span className="label">Password</span>
          <input type="password" autoComplete="current-password" autoFocus value={pw} onChange={(e) => setPw(e.target.value)} className="mt-2 w-full border-2 border-fg bg-transparent px-4 py-3 outline-none focus:border-b" />
        </label>
        {err && <p role="alert" className="mt-3 text-sm text-b">{err}</p>}
        <button disabled={busy || !pw} className="mt-6 rounded-full border-2 border-current bg-b px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1b1b1f] disabled:opacity-50">{busy ? 'Checking…' : 'Enter'}</button>
      </form>
    </div>
  )
}

function Slot({ slot, text, onFile }) {
  const input = useRef(null)
  const [over, setOver] = useState(false)
  const src = ov(slot.key, shippedUrl(slot.key))
  return (
    <li onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); onFile(e.dataTransfer.files[0]) }}
      className={`border-2 border-dashed p-3 transition-colors ${over ? 'border-b bg-b/10' : 'border-fg/30'}`}>
      <button type="button" onClick={() => input.current.click()} className="block w-full" aria-label={`Upload ${slot.label}`}>
        <img src={src} alt={`${slot.label} current`} className="aspect-[4/3] w-full bg-fg/10 object-cover" />
      </button>
      <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { onFile(e.target.files[0]); e.target.value = '' }} />
      <p className="mt-2 font-bold">{slot.label}</p>
      <p className="text-xs opacity-60">{slot.hint}</p>
      <button type="button" onClick={() => input.current.click()} className="u-link mt-2 font-mono text-[0.68rem] uppercase tracking-wider">Upload</button>
      {text && <p role="status" className="mt-2 text-xs text-b">{text}</p>}
    </li>
  )
}
