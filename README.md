# kspa.ae

React site for KSPA (Mövenpick Hotel, Oud Metha, Dubai), replacing the former WordPress site
with the same look.

- `npm install`, `npm run dev`
- `npm run build` builds to `dist/` and prerenders every page to static HTML

Cloudflare Pages: build command `npm run build`, output directory `dist`.

## How it is built

The pages keep the WordPress site's own markup and styles, without PHP and without any
WordPress or plugin scripts:

- `src/pages/<page>.json` — each page's head tags (title, description, canonical, Open Graph,
  schema) and its body markup. Edit texts and prices here.
- `public/wp-content/` — the original stylesheets, fonts and images, at their original paths.
- `public/wp-css/` — the pages' inline style blocks as files, linked in the original order.
- `src/enhance.js` — the behaviour the WordPress scripts used to provide: mobile menu,
  entrance animations, background video, review slider.
- `public/tags.js` — Google tag, Google Tag Manager and Facebook pixel.
- `public/_headers`, `public/_redirects` — security headers and old-address redirects.
