// Runs after `react-scripts build`. Writes real HTML for every page, plus
// per-page SEO tags, sitemap.xml and robots.txt.
// Put your live address in src/data/site.json ("siteUrl").
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const bundle = path.join(root, "node_modules/.cache/prerender.js");

esbuild.buildSync({
  entryPoints: [path.join(root, "src/prerender.js")],
  bundle: true,
  platform: "node",
  outfile: bundle,
  jsx: "automatic",
  loader: { ".js": "jsx", ".css": "empty" },
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
});

const { render, PAGES, ERPS, B2C, SITE_CONFIG } = require(bundle);
const SITE = SITE_CONFIG.siteUrl.trim().replace(/\/+$/, "");
if (SITE && !/^https:\/\//.test(SITE)) throw new Error('siteUrl in site.json must start with "https://"');

const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const abs = (p) => SITE + p;

const organization = {
  "@type": "Organization",
  ...(SITE && { "@id": abs("/#org"), url: abs("/"), logo: abs("/logo512.png") }),
  name: "Vision Reality",
  alternateName: "VisionReality",
  founder: { "@type": "Person", name: "Ranganath P" },
  foundingDate: "2025-03",
  telephone: "+917483388536",
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  areaServed: ["Bengaluru", "Karnataka"],
  sameAs: [
    "https://www.instagram.com/vision_reality_4_u/",
    "https://www.linkedin.com/company/108477525/",
    "https://www.facebook.com/profile.php?id=61579933083269",
  ],
};

function schema(route) {
  const graph = [organization];
  if (route === "/" && SITE) graph.push({ "@type": "WebSite", name: "Vision Reality", url: abs("/") });
  const erp = ERPS.find((e) => `/${e.slug}` === route);
  const app = erp || B2C.find((p) => `/products/${p.slug}` === route);
  if (app) {
    graph.push({
      "@type": "SoftwareApplication",
      name: app.name,
      description: app.description,
      applicationCategory: erp ? "BusinessApplication" : "WebApplication",
      operatingSystem: "Web",
      featureList: erp ? erp.groups.flatMap(([, list]) => list) : app.features,
      publisher: { "@type": "Organization", name: "Vision Reality" },
    });
  }
  if (SITE && route !== "/") {
    const parts = route.split("/").slice(1).map((_, i, all) => "/" + all.slice(0, i + 1).join("/"));
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: ["/", ...parts].map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r === "/" ? "Home" : PAGES[r].title.split(/[:|]/)[0].trim(), item: abs(r) })),
    });
  }
  if (app && app.faqs) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: app.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function page(route, { title, description, keywords }) {
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}"/>`,
    `<meta name="keywords" content="${esc(keywords.join(", "))}"/>`,
    SITE_CONFIG.googleVerification && `<meta name="google-site-verification" content="${esc(SITE_CONFIG.googleVerification)}"/>`,
    SITE && `<link rel="canonical" href="${abs(route)}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="Vision Reality"/>`,
    `<meta property="og:title" content="${esc(title)}"/>`,
    `<meta property="og:description" content="${esc(description)}"/>`,
    SITE && `<meta property="og:url" content="${abs(route)}"/>`,
    SITE && `<meta property="og:image" content="${abs("/visionreality-preview.png")}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<script type="application/ld+json">${schema(route)}</script>`,
  ].filter(Boolean).join("");

  // Animated blocks start invisible; keep the text visible in the static HTML.
  const body = render(route).replace(/opacity:0(?![.\d])/g, "opacity:1").replace(/transform:translate[XY]\([^)]*\)/g, "transform:none");

  return template
    .replace(/<title>.*?<\/title>/s, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace("</head>", () => `${tags}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

for (const [route, meta] of Object.entries(PAGES)) {
  const dir = path.join(build, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(route, meta));
}

let robots = "User-agent: *\nAllow: /\n";
if (SITE) {
  const urls = Object.keys(PAGES).map((r) => `  <url><loc>${abs(r)}</loc></url>`).join("\n");
  fs.writeFileSync(path.join(build, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots += `Sitemap: ${abs("/sitemap.xml")}\n`;
} else {
  console.warn('WARNING: "siteUrl" is empty in src/data/site.json, so sitemap.xml was not created.');
}
fs.writeFileSync(path.join(build, "robots.txt"), robots);

const rows = Object.entries(PAGES).map(([r, m]) => `| \`${r}\` | ${m.title.replace(/\|/g, "-")} | ${m.keywords.join(", ")} |`);
fs.writeFileSync(path.join(root, "KEYWORDS.md"), `# SEO keywords by page\n\n| Page | Google title | Keywords |\n|---|---|---|\n${rows.join("\n")}\n`);
console.log(`Prerendered ${rows.length} pages.`);
