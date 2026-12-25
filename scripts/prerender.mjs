// Writes real HTML for every route, plus the agent-readable files, from src/content/site.js.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'
import { person as me, projects } from '../src/content/site.js'
import { SITE, files, profile } from './agent-files.mjs'

const out = (p, s) => {
  const f = resolve('dist', p)
  mkdirSync(dirname(f), { recursive: true })
  writeFileSync(f, s)
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const tpl = readFileSync('dist/index.html', 'utf8')

const page = (url, title, desc, file) => {
  const head = `<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"/><link rel="canonical" href="${SITE}${url}"/><meta property="og:title" content="${esc(title)}"/><meta property="og:description" content="${esc(desc)}"/><meta property="og:type" content="website"/><meta property="og:url" content="${SITE}${url}"/><meta property="og:image" content="${SITE}/og.jpg"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta property="og:image:alt" content="${esc(`${me.name}, ${me.role}`)}"/><meta name="twitter:card" content="summary_large_image"/><script type="application/ld+json">${JSON.stringify(profile).replace(/</g, '\\u003c')}</script>`
  out(file, tpl.replace('<!--head-->', () => head).replace('<!--app-->', () => render(url)))
}
page('/', `${me.name} | ${me.role}`, `${me.intro} ${me.status}.`, 'index.html')
for (const p of projects) page(`/work/${p.slug}`, `${p.name}: ${p.line} | ${me.name}`, p.summary, `work/${p.slug}/index.html`)
page('/404', `Not found | ${me.name}`, 'Page not found.', '404.html')

for (const [file, text] of Object.entries(files)) out(file, text)
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...projects.map((p) => `/work/${p.slug}`)].map((u) => `<url><loc>${SITE}${u}</loc></url>`).join('')}</urlset>\n`)
rmSync('dist-ssr', { recursive: true, force: true })
