import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="hero hero-plain">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="muted">The page you are looking for does not exist or has moved.</p>
        <p className="cta"><Link className="btn" to="/">Back to home</Link><Link className="btn btn-wa" to="/services/">Our services</Link></p>
      </div>
    </section>
  )
}
