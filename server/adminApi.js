// Password-protected image API, shared by `npm run dev` (Vite plugin) and `npm start` (server/index.js).
// Uploads are written to  uploads/<key>  (served live)  AND  src/assets/<key>  (baked into the next build).
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const KEY_RE = /^(art|profile|hero|projects\/(mybond|rrfinance|rrbuddy))\/[\w-]+\.jpg$/
const MAX = 15 * 1024 * 1024
const sessions = new Map() // token -> expiry
const fails = new Map() // ip -> {n, until}

function envPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD
  try {
    const m = fs.readFileSync(path.join(ROOT, '.env'), 'utf8').match(/^ADMIN_PASSWORD=(.*)$/m)
    return m ? m[1].trim() : ''
  } catch { return '' }
}
const same = (a, b) => { const x = crypto.createHash('sha256').update(a).digest(), y = crypto.createHash('sha256').update(b).digest(); return crypto.timingSafeEqual(x, y) }
const json = (res, code, obj) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(obj)) }
const cookieToken = (req) => /(?:^|;\s*)vs_admin=([a-f0-9]+)/.exec(req.headers.cookie || '')?.[1]
const authed = (req) => { const t = cookieToken(req); const e = t && sessions.get(t); if (e && e > Date.now()) return true; if (t) sessions.delete(t); return false }
const readBody = (req, limit) => new Promise((res, rej) => { const c = []; let n = 0; req.on('data', (d) => { n += d.length; if (n > limit) { rej(new Error('too large')); req.destroy() } else c.push(d) }); req.on('end', () => res(Buffer.concat(c))); req.on('error', rej) })
const safe = (base, key) => { const f = path.resolve(base, key); return f.startsWith(path.resolve(base) + path.sep) ? f : null }

function manifest() {
  const out = {}
  const walk = (dir, pre) => { if (!fs.existsSync(dir)) return; for (const n of fs.readdirSync(dir, { withFileTypes: true })) { const k = pre + n.name; if (n.isDirectory()) walk(path.join(dir, n.name), k + '/'); else if (KEY_RE.test(k)) out[k] = Math.round(fs.statSync(path.join(dir, n.name)).mtimeMs) } }
  walk(path.join(ROOT, 'uploads'), '')
  return out
}

/** Connect-style middleware. Calls next() for anything that is not ours. */
export default async function adminApi(req, res, next) {
  const url = new URL(req.url, 'http://x')
  const p = url.pathname

  if (p === '/uploads/manifest.json') return json(res, 200, manifest())
  if (p.startsWith('/uploads/') && req.method === 'GET') {
    const key = decodeURIComponent(p.slice(9))
    const f = KEY_RE.test(key) && safe(path.join(ROOT, 'uploads'), key)
    if (!f || !fs.existsSync(f)) { res.statusCode = 404; return res.end() }
    res.setHeader('Content-Type', 'image/jpeg'); res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    return fs.createReadStream(f).pipe(res)
  }
  if (!p.startsWith('/api/admin/')) return next()

  try {
    if (p === '/api/admin/session') return json(res, 200, { ok: authed(req) })

    if (p === '/api/admin/login' && req.method === 'POST') {
      const ip = req.socket.remoteAddress || 'x', f = fails.get(ip)
      if (f && f.n >= 5 && f.until > Date.now()) return json(res, 429, { error: 'Too many attempts. Try again in a few minutes.' })
      const pw = envPassword()
      if (!pw) return json(res, 500, { error: 'ADMIN_PASSWORD is not set in .env on the server.' })
      let body = {}; try { body = JSON.parse((await readBody(req, 4096)).toString() || '{}') } catch {}
      if (typeof body.password === 'string' && same(body.password, pw)) {
        fails.delete(ip)
        const t = crypto.randomBytes(24).toString('hex'); sessions.set(t, Date.now() + 12 * 3600e3)
        res.setHeader('Set-Cookie', `vs_admin=${t}; HttpOnly; SameSite=Strict; Path=/; Max-Age=43200`)
        return json(res, 200, { ok: true })
      }
      fails.set(ip, { n: (f && f.until > Date.now() ? f.n : 0) + 1, until: Date.now() + 10 * 60e3 })
      return json(res, 401, { error: 'Wrong password' })
    }

    if (p === '/api/admin/logout') { const t = cookieToken(req); if (t) sessions.delete(t); res.setHeader('Set-Cookie', 'vs_admin=; Path=/; Max-Age=0'); return json(res, 200, { ok: true }) }

    if (p === '/api/admin/upload' && req.method === 'POST') {
      if (!authed(req) || req.headers['x-requested-with'] !== 'admin-panel') return json(res, 401, { error: 'Not signed in' })
      const key = url.searchParams.get('key') || ''
      if (!KEY_RE.test(key)) return json(res, 400, { error: 'Unknown image slot' })
      const buf = await readBody(req, MAX)
      if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return json(res, 400, { error: 'Not a JPEG' })
      for (const base of ['uploads', 'src/assets']) { const f = safe(path.join(ROOT, base), key); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, buf) }
      return json(res, 200, { ok: true, manifest: manifest() })
    }
  } catch (e) { return json(res, 500, { error: e.message || 'Server error' }) }
  return json(res, 404, { error: 'Not found' })
}
