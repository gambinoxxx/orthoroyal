// Runs after `react-scripts build`. Turns the empty single-page shell into real
// HTML files so Google, WhatsApp and slow phones see the content straight away.
//  1. strips unused CSS   2. renders each page   3. writes 404.html + sitemap.xml
const fs = require("fs");
const os = require("os");
const path = require("path");
const esbuild = require("esbuild");
const { PurgeCSS } = require("purgecss");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

async function loadServerBundle() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "prerender-"));
  const outfile = path.join(dir, "server.js");
  await esbuild.build({
    entryPoints: [path.join(root, "src/entry-server.js")],
    outfile,
    bundle: true,
    platform: "node",
    jsx: "automatic",
    loader: { ".js": "jsx", ".css": "empty" },
    define: { "process.env.NODE_ENV": '"production"' },
    logLevel: "error",
  });
  const bundle = require(outfile);
  fs.rmSync(dir, { recursive: true });
  return bundle;
}

async function purgeCss(pages) {
  const dir = path.join(build, "static/css");
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".css"))) {
    const full = path.join(dir, file);
    const [{ css }] = await new PurgeCSS().purge({
      content: [path.join(build, "static/js/*.js"), ...pages.map((raw) => ({ raw, extension: "html" }))],
      css: [full],
      // Class names assembled at runtime, e.g. `ob-clients-track--${direction}`.
      safelist: { greedy: [/^ob-/, /^c-/, /react-multi/] },
    });
    fs.writeFileSync(full, css);
  }
}

const jsonLd = (s) => ({
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Orthoroyal Prosthetics",
  url: `${s.SITE_URL}/`,
  image: `${s.SITE_URL}/img/share.jpg`,
  telephone: s.PHONE_LINK.replace("tel:", ""),
  email: s.EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "9 Ibiteye Street, off Adeshiyan Street, Odi-Olowo",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  openingHours: ["Mo-Fr 08:00-17:00", "Sa 09:00-13:00"],
});

function fill(template, s, route, page, body) {
  const url = s.SITE_URL + route;
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    page === s.NOT_FOUND
      ? `<meta name="robots" content="noindex">`
      : `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    route === "/"
      ? `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="/img/hero-1-480.webp 480w, /img/hero-1-720.webp 720w" imagesizes="(max-width: 991px) 100vw, 50vw">`
      : "",
    `<script type="application/ld+json">${JSON.stringify(jsonLd(s)).replace(/</g, "\\u003c")}</script>`,
  ].join("");
  const replaceOnce = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in build/index.html`);
    return html.replace(pattern, () => value);
  };
  let html = replaceOnce(template, /<meta name="description"[^>]*>/, "");
  html = replaceOnce(html, /<title>.*?<\/title>/, head);
  return replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
}

(async () => {
  const s = await loadServerBundle();
  const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
  const bodies = [];

  for (const [route, page] of [...Object.entries(s.PAGES), ["/404", s.NOT_FOUND]]) {
    const body = await s.render(route);
    if (!body.includes("<h1") && route !== "/404") throw new Error(`prerender: ${route} rendered without content`);
    bodies.push(body);
    const file = route === "/404" ? "404.html" : path.join(route, "index.html");
    fs.mkdirSync(path.dirname(path.join(build, file)), { recursive: true });
    fs.writeFileSync(path.join(build, file), fill(template, s, route, page, body));
    console.log(`prerendered ${file}`);
  }

  await purgeCss(bodies);

  const urls = Object.keys(s.PAGES).map((r) => `  <url><loc>${s.SITE_URL}${r}</loc></url>`).join("\n");
  fs.writeFileSync(
    path.join(build, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
