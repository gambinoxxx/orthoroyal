# Orthoroyal website

Marketing site for a prosthetics and orthotics clinic in Lagos. Live at https://www.orthoroyal.com.ng (Vercel). The goal of the site is enquiries: call, WhatsApp, or the contact form.

## Stack

Create React App 5, React 18, react-router 6, plain CSS. There is no backend. The contact form (`src/sections/ContactSection.js`, sent by `src/enquiry.js`) opens WhatsApp with the visitor's details typed in, posts to the Growlinkz leads API (`src/leads.js`) and emails the clinic through EmailJS, all at the same time; visitors see an error only if the last two both fail. The API only accepts enquiries from the live domain.

## Commands

- `npm start`: dev server (not pre-rendered)
- `npm run build`: CRA build, then `scripts/prerender.js`

## Layout

- `src/site.js`: phone, WhatsApp, email, social links, and each page's title and description. Change contact details here only.
- `src/ui/`: pages (Home, About, Service, ServiceDetail, Contact). `src/sections/`: the sections they are built from. `src/layout/`: 404 and the loading screen.
- `src/sections/services.js`: text, picture and 3D model for the four services. Feeds the home page, `/services` and `/services/<slug>`.
- `src/index.css`: shared looks (`ob-` classes: buttons, headings, phone rules). Layout for one section is inline in that section's file.
- `src/sections/Founder.js`: set `PHOTO` to add the founder's portrait; the logo shows until then.
- `src/viewer/`: the three.js viewer. `models.js` builds the devices, `viewer.js` draws them. `src/sections/ModelViewer.js` loads it only when it is nearly on screen; keep it out of the main bundle.
- `public/3d/`: `person-*.json` (the figures wearing each device), `*.glb` / `*.usdz` ("View in your space" on Android / iPhone) and the logo printed on the devices. The figures are generated 3D people, not patients.
- `public/index.html`: the shared `<head>`, including the Growlinkz tracking tag.
- `src/analytics.js`: GA4 and Meta Pixel, off unless `REACT_APP_GA_ID` / `REACT_APP_META_PIXEL_ID` are set at build time.
- `public/img/`: the optimised images the site uses. `src/img/` holds the previous design's large originals; do not import from it.

## How the build works

`scripts/prerender.js` bundles `src/entry-server.js`, renders every route in `PAGES` to `build/<route>/index.html`, writes `404.html` and `sitemap.xml`, and strips unused CSS.

- Vercel sets `CI=1`, so an ESLint warning fails the build. Check with `CI=true npm run build`.
- A new page needs a route in `src/App.js` and an entry in `PAGES`.
- Components render in Node at build time, so use `window` and `document` only in effects and event handlers.
- Import CSS in `src/index.js`, not in lazy-loaded pages, or the pre-rendered page flashes unstyled.
- CSS classes built from template strings need an `ob-` prefix, or they are stripped.
- The first hero image is preloaded in `scripts/prerender.js`; keep it in step with `src/sections/Hero.js`.

## Conventions

Many source files use CRLF line endings. Preserve them.

## Not used by the site

`src/reportWebVitals.js`, `public/assets/`, `src/img/`, and the bootstrap, MUI, axios, aos, swiper, glightbox, tailwind, react-multi-carousel, react-scroll and react-modal-video packages are leftovers.
