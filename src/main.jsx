import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './app.css'

// The page HTML is prerendered into #root; hydrate with that same markup.
const root = document.getElementById('root')
const html = root.firstElementChild ? root.firstElementChild.innerHTML : ''
hydrateRoot(root, <App html={html} />)
