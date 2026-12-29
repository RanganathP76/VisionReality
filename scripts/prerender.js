// Runs after `react-scripts build`. Writes real HTML for every page so search
// engines can read it, plus per-page tags, sitemap.xml and robots.txt.
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const bundle = path.join(root, "node_modules/.cache/prerender.js");

// Your real address, e.g. https://www.example.com (no trailing slash).
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE = (process.env.SITE_URL || (vercel ? `https://${vercel}` : "")).replace(/\/$/, "");

esbuild.buildSync({
  entryPoints: [path.join(root, "src/prerender.js")],
  bundle: true,
  platform: "node",
  outfile: bundle,
  jsx: "automatic",
  loader: { ".js": "jsx" },
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.REACT_APP_CONTACT_EMAIL": JSON.stringify(process.env.REACT_APP_CONTACT_EMAIL || ""),
  },
  logLevel: "warning",
});

const { render, PAGES, ERPS, COMPANY } = require(bundle);
const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const abs = (p) => SITE + p;

const organization = {
  "@type": "Organization",
  ...(SITE && { "@id": abs("/#org"), url: abs("/"), logo: abs("/logo512.png") }),
  name: COMPANY.name,
  alternateName: "VisionReality",
  founder: { "@type": "Person", name: COMPANY.founder },
  foundingDate: COMPANY.founded,
  ...(COMPANY.email && { email: COMPANY.email }),
  telephone: COMPANY.phoneLink,
  address: { "@type": "PostalAddress", addressLocality: COMPANY.city, addressRegion: COMPANY.state, addressCountry: "IN" },
  areaServed: ["Bengaluru", "Karnataka"],
  sameAs: [COMPANY.instagram, COMPANY.linkedin, COMPANY.facebook],
};

function schema(route) {
  const graph = [organization];
  if (route === "/" && SITE) graph.push({ "@type": "WebSite", name: COMPANY.name, url: abs("/") });
  const erp = ERPS.find((e) => `/${e.slug}` === route);
  if (erp) {
    graph.push({
      "@type": "SoftwareApplication",
      name: `${COMPANY.name} ${erp.name}`,
      description: erp.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      featureList: erp.modules,
      publisher: { "@type": "Organization", name: COMPANY.name },
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: erp.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function page(route, { title, description }, noindex) {
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}"/>`,
    noindex && `<meta name="robots" content="noindex"/>`,
    !noindex && SITE && `<link rel="canonical" href="${abs(route)}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="Vision Reality"/>`,
    `<meta property="og:title" content="${esc(title)}"/>`,
    `<meta property="og:description" content="${esc(description)}"/>`,
    SITE && `<meta property="og:url" content="${abs(route)}"/>`,
    SITE && `<meta property="og:image" content="${abs("/visionreality-preview.png")}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    !noindex && `<script type="application/ld+json">${schema(route)}</script>`,
  ].filter(Boolean).join("");

  return template
    .replace(/<title>.*?<\/title>/s, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace("</head>", () => `${tags}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`);
}

for (const [route, meta] of Object.entries(PAGES)) {
  const dir = path.join(build, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(route, meta));
}
fs.writeFileSync(path.join(build, "404.html"), page("/404", { title: "Page not found | Vision Reality", description: "Page not found." }, true));

let robots = "User-agent: *\nAllow: /\n";
if (SITE) {
  const urls = Object.keys(PAGES).map((r) => `  <url><loc>${abs(r)}</loc></url>`).join("\n");
  fs.writeFileSync(path.join(build, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots += `Sitemap: ${abs("/sitemap.xml")}\n`;
} else {
  console.warn("SITE_URL is not set: sitemap.xml and canonical links were skipped.");
}
fs.writeFileSync(path.join(build, "robots.txt"), robots);
console.log(`Prerendered ${Object.keys(PAGES).length} pages.`);
