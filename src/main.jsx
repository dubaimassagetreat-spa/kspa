import React from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { loadPage } from './content.js'
import { slugFor } from './site.js'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import './styles.css'
import './blocks.css'

const root = document.getElementById('root')
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
// The prerendered HTML already contains the page text, so load it before hydrating.
const slug = slugFor(window.location.pathname)
const ready = slug ? loadPage(slug) : Promise.resolve()
ready.finally(() => {
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
})
