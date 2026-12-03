import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
import { prime, getPage } from './content.js'

export { routes, metaFor, SITE } from './site.js'
export { getPage }

const all = import.meta.glob('./content/*.json', { eager: true, import: 'default' })
prime(Object.fromEntries(Object.entries(all).map(([k, v]) => [k.replace('./content/', '').replace('.json', ''), v])))

export const render = (url) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
