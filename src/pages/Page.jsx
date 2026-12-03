import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getPage, loadPage } from '../content.js'
import { SITE, SERVICES, routes } from '../site.js'
import reviews from '../reviews.json'

const POLICY = ['privacy-policy', 'terms-of-use', 'cookie-policy']

function Services({ current }) {
  const list = SERVICES.filter((s) => s.slug !== current)
  return (
    <div className="services">
      {list.map((s) => (
        <Link key={s.slug} to={s.path} className="service">
          <img src={`/img/${s.image}-700.webp`} alt={s.name} width="700" height="467" loading="lazy" decoding="async" />
          <span className="service-name">{s.name}</span>
          {s.from && (
            <span className="service-from">
              from <span className="price-val">{s.from.replace(/\s*AED$/, '')}<span className="price-cur"> AED</span></span>
            </span>
          )}
        </Link>
      ))}
    </div>
  )
}

function Reviews() {
  return (
    <div className="reviews">
      {reviews.map((r) => (
        <figure key={r.name} className="review">
          <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>{r.text}</blockquote>
          <figcaption>{r.name} <span>· Google review</span></figcaption>
        </figure>
      ))}
    </div>
  )
}

function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <div dangerouslySetInnerHTML={{ __html: `<p>${f.a}</p>` }} />
        </details>
      ))}
    </div>
  )
}

const Map = () => (
  <div className="map">
    <iframe src={SITE.mapEmbed} title="KSPA on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
  </div>
)

export default function Page({ slug }) {
  const meta = routes.find((r) => r.slug === slug)
  const [page, setPage] = useState(() => getPage(slug))
  const navigate = useNavigate()
  useEffect(() => {
    let alive = true
    if (!page) loadPage(slug).then((p) => alive && setPage(p))
    return () => { alive = false }
  }, [slug])

  // Links inside the page text are plain <a> tags: route internal ones without a full reload.
  const onClick = (e) => {
    const a = e.target.closest?.('a[href^="/"]')
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return
    e.preventDefault()
    navigate(a.getAttribute('href'))
  }

  const isHome = slug === 'home'
  const isPolicy = POLICY.includes(slug)
  const hero = meta.image
  return (
    <article className={'page page-' + slug + (isPolicy ? ' page-policy' : '')} onClick={onClick}>
      <section className={'hero' + (hero || isHome ? '' : ' hero-plain')}>
        {isHome ? (
          <video className="hero-bg" autoPlay muted loop playsInline preload="none" poster="/img/bg-video-fallback-spa-dubai.webp">
            <source src="/img/hero.mp4" type="video/mp4" />
          </video>
        ) : hero ? (
          <img className="hero-bg" src={`/img/${hero}.webp`} srcSet={`/img/${hero}-700.webp 700w, /img/${hero}.webp 1400w`} sizes="100vw" alt="" fetchpriority="high" />
        ) : null}
        <div className="wrap">
          <h1>{meta.h1}</h1>
        </div>
      </section>
      <div className="wrap body">
        {(page?.parts || []).map((part, i) => {
          if (part === '[[services]]') return <Services key={i} current={slug} />
          if (part === '[[reviews]]') return <Reviews key={i} />
          if (part === '[[faq]]') return <Faq key={i} items={page.faq} />
          if (part === '[[map]]') return <Map key={i} />
          return <div key={i} className="prose" dangerouslySetInnerHTML={{ __html: part }} />
        })}
        {slug === 'contact-us' && page && (
          <>
            <p className="center"><a href={SITE.mapLink} target="_blank" rel="noopener">{SITE.address}</a></p>
            <Map />
          </>
        )}
      </div>
    </article>
  )
}
