import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './Layout.jsx'
import Page from './pages/Page.jsx'
import NotFound from './pages/NotFound.jsx'
import { metaFor, routes } from './site.js'

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = metaFor(pathname).title
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <Layout>
      <Routes>
        {routes.map((r) => (
          <Route key={r.slug} path={r.path} element={<Page key={r.slug} slug={r.slug} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
