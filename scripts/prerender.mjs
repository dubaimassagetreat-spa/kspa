// Renders every route to static HTML (dist/<route>/index.html) and writes sitemap.xml.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render, routes, metaFor, SITE, getPage } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')))
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const assets = fs.readdirSync(path.join(dist, 'assets'))
const fonts = assets.filter((f) => /^poppins-latin-(400|700)-normal-.*\.woff2$/.test(f))
template = template.replace('<!--head-->', fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`).join('\n    ') + '\n    <!--head-->')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')

const business = {
  '@context': 'https://schema.org', '@type': 'DaySpa', name: 'KSPA', url: SITE.url + '/',
  telephone: SITE.phone, email: SITE.email, image: SITE.url + '/img/spa-in-dubai-kspa.webp', logo: SITE.url + '/img/kspa-logo.png',
  address: { '@type': 'PostalAddress', streetAddress: 'Mövenpick Hotel & Apartments, 19th Street, Oud Metha Rd', addressLocality: 'Dubai', addressCountry: 'AE' },
  geo: { '@type': 'GeoCoordinates', latitude: 25.2339, longitude: 55.3091 },
  openingHours: 'Mo-Su 10:00-03:00', sameAs: [SITE.facebook, SITE.instagram], priceRange: 'AED 450 – 3,300',
}

const page = (url) => {
  const m = metaFor(url)
  const canonical = SITE.url + (m.path || url)
  const image = SITE.url + '/img/' + (m.image || 'spa-in-dubai-kspa') + '.webp'
  const faq = m.slug && getPage(m.slug)?.faq
  const chunk = m.slug && assets.find((f) => f.startsWith(m.slug + '-') && f.endsWith('.js'))
  const head = [
    `<title>${esc(m.title)}</title>`,
    m.description && `<meta name="description" content="${esc(m.description)}" />`,
    m.notFound ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:site_name" content="KSPA" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    m.description && `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    chunk && `<link rel="modulepreload" href="/assets/${chunk}" />`,
    m.slug === 'home' && '<link rel="preload" as="image" href="/img/bg-video-fallback-spa-dubai.webp" fetchpriority="high" />',
    m.slug === 'home' && ld(business),
    faq?.length && ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })) }),
  ].filter(Boolean).join('\n    ')
  return template.replace('<!--head-->', head).replace('<!--app-->', render(url))
}

for (const r of routes) {
  const file = path.join(dist, r.path, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(r.path))
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404/'))
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${SITE.url}${r.path}</loc></url>`).join('\n')}\n</urlset>\n`,
)
fs.rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${routes.length} pages`)
