// Writes every page as static HTML (dist/<route>/index.html), plus 404.html and sitemap.xml.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { pages, render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')))
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const fill = (page, extraHead = '') =>
  template
    .replace('<!--head-->', page.head + extraHead)
    .replace('<!--body-class-->', page.bodyClass)
    .replace('<!--app-->', render(page))

for (const p of pages) {
  const file = path.join(dist, p.path, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, fill(p))
}
const home = pages.find((p) => p.slug === 'home')
fs.writeFileSync(path.join(dist, '404.html'), fill({ ...home, head: home.head.replace(/<link rel="canonical"[^>]*>/, '').replace(/<meta name=["']robots["'][^>]*>/, '<meta name="robots" content="noindex" />') }))
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>https://kspa.ae${p.path}</loc></url>`).join('\n')}\n</urlset>\n`,
)
fs.rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${pages.length} pages`)
