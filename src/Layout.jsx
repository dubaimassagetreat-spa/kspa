import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SITE, NAV, SERVICES, POLICIES } from './site.js'

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
  </svg>
)

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); setSub(false) }, [pathname])

  return (
    <>
      <header className="header">
        <div className="wrap header-in">
          <Link to="/" className="logo" aria-label="KSPA – home">
            <img src="/img/kspa-logo.png" alt="KSPA | Russian and European Massage Spa Center in Dubai" width="90" height="60" />
          </Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
          <nav className={'nav' + (open ? ' open' : '')} aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n.to} className={n.children ? 'has-sub' + (sub ? ' sub-open' : '') : undefined}>
                  <NavLink to={n.to} end>{n.label}</NavLink>
                  {n.children && (
                    <>
                      <button className="sub-toggle" aria-label="Show services" aria-expanded={sub} onClick={() => setSub(!sub)}>▾</button>
                      <ul className="sub">
                        {n.children.map((c) => (
                          <li key={c.slug}><NavLink to={c.path}>{c.name}</NavLink></li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}
            </ul>
            <div className="nav-cta">
              <a className="btn" href={`tel:${SITE.phone}`}>Call us</a>
              <a className="btn btn-wa" href={SITE.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp</a>
            </div>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Link to="/"><img src="/img/kspa-logo.png" alt="KSPA" width="90" height="60" loading="lazy" /></Link>
            <p className="muted">Russian and European massage spa center at Mövenpick Hotel, Oud Metha, Dubai.</p>
            <p className="social">
              <a href={SITE.facebook} target="_blank" rel="noopener">Facebook</a>
              <a href={SITE.instagram} target="_blank" rel="noopener">Instagram</a>
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services/">Our Services</Link></li>
              <li><Link to="/about-us/">About Us</Link></li>
              <li><Link to="/our-team/">Our Team</Link></li>
              <li><Link to="/contact-us/">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Our Services</h4>
            <ul className="two-col">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link to={s.path}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul>
              <li><a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={SITE.mapLink} target="_blank" rel="noopener">{SITE.address}</a></li>
              <li>{SITE.hours}, daily</li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>©2019-2026. All Rights Reserved. KSPA in Dubai</span>
          <span>
            {POLICIES.map((p) => (
              <Link key={p.to} to={p.to}>{p.label}</Link>
            ))}
          </span>
        </div>
      </footer>

      <div className="sticky-cta">
        <a href={`tel:${SITE.phone}`}>Call</a>
        <a className="wa" href={SITE.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp</a>
      </div>
    </>
  )
}
