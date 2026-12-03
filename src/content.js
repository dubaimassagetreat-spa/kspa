// Page texts live in src/content/<slug>.json. The browser loads only the page it shows;
// the prerender step loads all of them up front (see entry-server.jsx).
const lazy = import.meta.glob('./content/*.json', { import: 'default' })
const cache = {}

export const prime = (all) => Object.assign(cache, all)
export const getPage = (slug) => cache[slug]
export const loadPage = async (slug) => {
  if (!cache[slug]) {
    const load = lazy[`./content/${slug}.json`]
    if (load) cache[slug] = await load()
  }
  return cache[slug]
}
