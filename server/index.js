// Production server: serves ./dist plus the protected admin API.  Run: npm run build && npm start
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import adminApi from './adminApi.js'

const DIST = path.resolve('dist'), PORT = process.env.PORT || 3000
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.ico': 'image/x-icon', '.txt': 'text/plain' }

http.createServer((req, res) => adminApi(req, res, () => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  let f = path.resolve(DIST, '.' + p)
  if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, 'index.html') // SPA fallback
  const ext = path.extname(f)
  res.setHeader('Content-Type', TYPES[ext] || 'application/octet-stream')
  if (f.includes(`${path.sep}assets${path.sep}`)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  fs.createReadStream(f).pipe(res)
})).listen(PORT, () => console.log(`Site + admin on http://localhost:${PORT}  (admin: /admin)`))
