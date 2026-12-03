import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

const all = import.meta.glob('./pages/*.json', { eager: true, import: 'default' })
export const pages = Object.values(all).map((p) => ({ ...p, path: p.slug === 'home' ? '/' : `/${p.slug}/` }))
export const render = (page) => renderToString(<App html={page.html} />)
