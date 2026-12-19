# OPUS Embedded — website

Static, SEO-first site built with [Astro](https://astro.build). Output is plain HTML/CSS with ~2 KB of JS.

## Commands
| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Dev server at http://localhost:4321       |
| `npm run build`   | Production build to `dist/`               |
| `npm run preview` | Serve the production build locally        |

## Where to edit
- `src/data/site.ts` — company info, emails, address, nav, stats, **contact form endpoint**
- `src/data/products.ts` — product catalogue (feeds cards, product selector)
- `src/pages/` — one file per page (URLs match the old Wix site, so rankings carry over)
- `public/docs/` — downloadable PDFs
- `public/og/` — 1200×630 social share images

## Contact form
Set `formEndpoint` in `src/data/site.ts` (Formspree, Web3Forms, or your own API).
While it is empty the form opens the visitor's email client addressed to sales@.

## Deploy
Any static host (Netlify, Vercel, Cloudflare Pages, nginx). Build format is `file`
(`/contact` → `contact.html`); enable "clean URLs" / `try_files $uri $uri.html` on the host.
`public/_headers` sets security & cache headers on Netlify / Cloudflare Pages.
After going live: submit `https://www.opusembedded.com/sitemap-index.xml` in Google Search Console.
