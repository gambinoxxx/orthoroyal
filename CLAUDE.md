# Orthoroyal website

Marketing site for a prosthetics and orthotics clinic in Lagos. Live at https://www.orthoroyal.com.ng (Vercel). The goal of the site is enquiries: call, WhatsApp, or the contact form.

## Stack

Create React App 5, React 18, react-router 6, plain CSS. There is no backend. The contact form posts to the Growlinkz leads API (`src/leads.js`) and emails the clinic through EmailJS at the same time; visitors see an error only if both fail. The API only accepts enquiries from the live domain.

## Commands

- `npm start`: dev server (not pre-rendered)
- `npm run build`: CRA build, then `scripts/prerender.js`
- `npm run icons`: regenerate `src/icons.css`; run it after using a new `bi-*` icon

## Layout

- `src/site.js`: phone, WhatsApp, email, social links, and each page's title and description. Change contact details here only.
- `src/ui/`: pages (Home, About, Service, Contact). `src/components/`: sections. `src/layout/`: 404 and loader.
- `src/components/Models3D.js`: the 3D section on the home page. `ModelViewer.js` loads the three.js viewer in `src/viewer/` only when it is nearly on screen; keep it out of the main bundle.
- `public/3d/`: figures wearing each device (`person-*.json`), and the `.glb` / `.usdz` files for "View in your space" on phones. The figures are generated 3D people, not patients.
- `src/index.css`: nearly all styles, by section, with `ob-` prefixed classes. The hero's are in `src/components/Carousel.css` (`c-`).
- `public/index.html`: the shared `<head>`, including the Growlinkz tracking tag.
- `src/analytics.js`: GA4 and Meta Pixel, off unless `REACT_APP_GA_ID` / `REACT_APP_META_PIXEL_ID` are set at build time.
- `public/img/`: the optimised images the site uses. `src/img/` holds the large originals; do not import from it.

## How the build works

`scripts/prerender.js` bundles `src/entry-server.js`, renders every route in `PAGES` to `build/<route>/index.html`, writes `404.html` and `sitemap.xml`, and strips unused CSS.

- Vercel sets `CI=1`, so an ESLint warning fails the build. Check with `CI=true npm run build`.
- A new page needs a route in `src/App.js` and an entry in `PAGES`.
- Components render in Node at build time, so use `window` and `document` only in effects and event handlers.
- Import CSS in `src/index.js`, not in lazy-loaded pages, or the pre-rendered page flashes unstyled.
- CSS classes built from template strings need an `ob-` or `c-` prefix, or they are stripped.
- The first hero image is preloaded in `scripts/prerender.js`; keep it in step with `src/components/Carousel.js`.

## Conventions

Many source files use CRLF line endings. Preserve them.

## Not used by the site

`src/ui/Career.js`, `src/ui/contact-validation.js`, `src/components/Navbar.js`, `src/components/Email.js`, `src/reportWebVitals.js`, `public/assets/`, and the MUI, axios, aos, swiper, glightbox, tailwind and react-modal-video packages are leftovers from the original template.
