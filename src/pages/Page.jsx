import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getPage, loadPage } from '../content.js'
import { SITE, SERVICES, routes } from '../site.js'
import reviews from '../reviews.json'
import meta from '../meta.json'

const POLICY = ['privacy-policy', 'terms-of-use', 'cookie-policy']

function Services({ current }) {
  const list = SERVICES.filter((s) => s.slug !== current)
  return (
    <div className="services">
      {list.map((s) => (
        <div key={s.slug} className="svc">
          <Link to={s.path} className="svc-thumb" tabIndex={-1} aria-hidden="true">
            <img src={`/img/${s.image}-700.webp`} alt="" width="700" height="467" loading="lazy" decoding="async" />
            <span className="svc-overlay" />
          </Link>
          <div className="svc-price">
            <div className="svc-table">
              {(meta[s.slug]?.prices || []).map((p) => (
                <div key={p.d} className="svc-col">
                  <div className="svc-time">{p.d}</div>
                  <div className="svc-amount">{p.p.replace(/,/g, '')}</div>
                </div>
              ))}
            </div>
            <div className="svc-buttons">
              <a className="svc-btn svc-call" href={`tel:${SITE.phone}`}>Book Now</a>
              <a className="svc-btn svc-wa" href={SITE.whatsapp} target="_blank" rel="noopener">Whats App</a>
            </div>
          </div>
          <h3 className="svc-title"><Link to={s.path}>{s.name}</Link></h3>
        </div>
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
