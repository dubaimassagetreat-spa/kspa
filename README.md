# kspa.ae

Static React site for KSPA (Mövenpick Hotel, Oud Metha, Dubai). Replaces the former WordPress site.

- `npm install`, `npm run dev` for local development
- `npm run build` builds to `dist/` and prerenders every route to static HTML

Cloudflare Pages: build command `npm run build`, output directory `dist`.

Contacts, menu and service list live in `src/site.js`. Page titles, descriptions and prices are in
`src/meta.json`; page texts are in `src/content/<page>.json` (one file per page, same addresses as
the old site). Images are in `public/img`. Third-party scripts are limited to the tags in
`public/tags.js` (Google tag, GTM, Facebook pixel); `public/_headers` allowlists only their hosts.
`public/_redirects` maps old WordPress addresses to the current pages.
