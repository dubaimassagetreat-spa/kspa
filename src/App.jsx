import React, { useEffect, useRef } from 'react'
import { enhance } from './enhance.js'

// Renders one page of the former WordPress site. The markup and styles are the
// original ones (see src/pages/*.json and public/wp-css); enhance() adds the
// behaviour the old WordPress scripts provided: menu, animations, review slider.
export default function App({ html }) {
  const ref = useRef(null)
  useEffect(() => enhance(ref.current), [])
  return <div className="wp-root" ref={ref} dangerouslySetInnerHTML={{ __html: html }} />
}
