import meta from './meta.json'

export const SITE = {
  name: 'KSPA',
  url: 'https://kspa.ae',
  phone: '+971504944613',
  phoneLabel: '+971 50 494 4613',
  whatsapp: 'https://api.whatsapp.com/send?phone=971504944613',
  email: 'info@kspa.ae',
  address: 'Mövenpick Hotel & Apartments, 19th Street, Oud Metha Rd, Dubai',
  mapLink: 'https://maps.app.goo.gl/7HdnFSmjeuVopYxZ8',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7218.177114168184!2d55.309067676044926!3d25.233942077687413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f433fc1f692ed%3A0xf7dee0c5e13a0bd6!2sK-Spa%20-%20European%20Massage%20Center!5e0!3m2!1sen!2sae!4v1784447573600!5m2!1sen!2sae',
  hours: '10:00 AM – 03:00 AM',
  facebook: 'https://www.facebook.com/kspadubaiuae/',
  instagram: 'https://www.instagram.com/k_spa_dubai',
}

// Menu order and names as on the spa's current menu.
export const SERVICES = [
  { slug: 'special-combo-massage', name: 'Special Combo – Massage & Moroccan Bath', image: 'massage-dubai-moroccan-bath-1-1' },
  { slug: 'swedish-massage-dubai', name: 'Tension Relaxation Massage', image: 'tension-relaxation-massage-dubai-1' },
  { slug: 'hot-stone-massage-dubai', name: 'Hot Stone Massage', image: 'hot-stone-massage-dubai-1' },
  { slug: 'couples-massage-dubai', name: 'Couples Massage', image: 'couples-massage-dubai' },
  { slug: 'bamboo-massage-dubai', name: 'Bamboo Massage', image: 'bamboo-massage-dubai-kspa-new' },
  { slug: 'thai-massage-dubai', name: 'Traditional Thai Stretching', image: 'stretching-massage-dubai-new-1' },
  { slug: 'four-hands-massage-dubai', name: 'Double Relaxation (2 Therapists)', image: 'four-hands-massage-dubai-new' },
  { slug: 'six-hands-massage-dubai', name: 'Six Hands Massage', image: 'six-hands-massage-dubai' },
  { slug: 'deep-tissue-massage-dubai', name: 'Deep Tissue Massage', image: 'deep-tissue-massage-dubai-new-1' },
  { slug: 'aromatherapy-massage-dubai', name: 'Essential Oil Aroma Massage', image: 'aromatherapy-massage-kspa-dubai-1' },
  { slug: 'lomi-lomi-massage', name: 'Lomi Lomi Massage', image: 'lomi-lomi-massage-dubai-1' },
  { slug: 'moroccan-bath-dubai', name: 'Moroccan Bath Dubai', image: 'swedish-massage-dubai-new-1' },
].map((s) => ({ ...s, path: `/${s.slug}/`, from: meta[s.slug]?.prices?.[0]?.p || null }))

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services/', label: 'Our Services', children: SERVICES },
  { to: '/about-us/', label: 'About Us' },
  { to: '/our-team/', label: 'Our Team' },
  { to: '/contact-us/', label: 'Contact Us' },
]

export const POLICIES = [
  { to: '/privacy-policy/', label: 'Privacy Policy' },
  { to: '/terms-of-use/', label: 'Terms of Use' },
  { to: '/cookie-policy/', label: 'Cookie Policy' },
]

const ORDER = ['home', 'services', ...SERVICES.map((s) => s.slug), 'about-us', 'our-team', 'contact-us', 'privacy-policy', 'terms-of-use', 'cookie-policy']

export const routes = ORDER.map((slug) => ({ slug, path: slug === 'home' ? '/' : `/${slug}/`, ...meta[slug] }))

export const slugFor = (pathname) => {
  const p = pathname.replace(/\/+$/, '') || '/'
  const r = routes.find((x) => (x.path.replace(/\/+$/, '') || '/') === p)
  return r ? r.slug : null
}

export const metaFor = (pathname) => {
  const slug = slugFor(pathname)
  if (!slug) return { title: 'Page not found | KSPA', description: '', path: pathname, notFound: true }
  return routes.find((r) => r.slug === slug)
}
