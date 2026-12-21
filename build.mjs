// Zero-dependency static build: src/ + public/ -> dist/
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "./src/facts.mjs";

const DIST = "dist";
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync("public", DIST, { recursive: true });

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const NAV = [
  ["/redact-pdf-mac-offline", "PDF Redaction"],
  ["/bates-stamping-software-mac", "Bates Stamping"],
  ["/guides", "Guides"],
  ["/privacy", "Privacy & Support"],
];

const pages = [];
for (const f of readdirSync("src/pages").filter((f) => f.endsWith(".mjs")).sort()) {
  const mod = await import("./" + join("src/pages", f));
  pages.push(mod.default);
}
const guides = pages.filter((p) => p.guide);

function layout(p, body, extraHead = "") {
  const canonical = SITE.url + (p.slug === "" ? "/" : "/" + p.slug);
  const nav = NAV.map(
    ([href, label]) =>
      `<a href="${href}"${"/" + p.slug === href ? ' aria-current="page"' : ""}>${esc(label)}</a>`
  ).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${canonical}">
<link rel="icon" type="image/png" href="/assets/appicon.png">
<link rel="stylesheet" href="/assets/site.css">
<meta property="og:type" content="website">
<meta property="og:site_name" content="VeriRedact">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/shot-audit.jpg">
<meta name="twitter:card" content="summary_large_image">
${extraHead}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head"><div class="wrap">
<a class="brand" href="/"><img src="/assets/appicon.png" alt="" width="28" height="28">VeriRedact</a>
<nav aria-label="Main">${nav}</nav>
</div></header>
<main id="main"><div class="wrap">
${body}
</div></main>
<footer class="site-foot"><div class="wrap">
<p>© 2026 Tianyi Ma · VeriRedact for macOS. VeriRedact is a software tool; it does not provide legal advice and holds no compliance certifications. Mac and App Store are trademarks of Apple Inc.</p>
<p><a href="/guides">Guides</a> · <a href="/privacy">Privacy &amp; Support</a> · <a href="${SITE.appStore}">Mac App Store</a></p>
</div></footer>
</body>
</html>
`;
}

const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

function renderPage(p) {
  const crumbs = p.guide
    ? `<p class="crumbs"><a href="/">Home</a> › <a href="/guides">Guides</a></p>`
    : "";
  const faq = p.faq?.length
    ? `<h2>FAQ</h2>` +
      p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join("")
    : "";
  const related = (p.related ?? [])
    .map((slug) => pages.find((x) => x.slug === slug))
    .filter(Boolean);
  const relatedHtml = related.length
    ? `<h2>Related guides</h2><ul class="related">${related
        .map((r) => `<li><a href="/${r.slug}">${esc(r.h1)}<span>${esc(r.blurb ?? "")}</span></a></li>`)
        .join("")}</ul>`
    : "";
  const cta = p.cta === false ? "" : `<div class="cta"><h2>Redact and Bates-number PDFs offline on your Mac</h2>
<p>VeriRedact runs entirely on your Mac with no network access. Free to download — scan, redact and preview everything, then export a watermarked sample to check the result. Pro is ${SITE.price} once, no subscription.</p>
<a class="btn" href="${SITE.appStore}">Get VeriRedact on the Mac App Store</a></div>`;
  const body = `${crumbs}<h1>${esc(p.h1)}</h1>
${p.lead ? `<p class="lead">${p.lead}</p>` : ""}
${p.guide ? `<p class="meta">Updated ${SITE.updated}</p>` : ""}
${p.body}
${faq}
${cta}
${relatedHtml}`;
  const ld = [];
  if (p.guide)
    ld.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.h1,
      description: p.description,
      dateModified: SITE.updatedIso,
      mainEntityOfPage: SITE.url + "/" + p.slug,
      publisher: { "@type": "Organization", name: "VeriRedact" },
    });
  if (p.faq?.length)
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") },
      })),
    });
  return layout(p, body, ld.map(jsonLd).join("\n"));
}

for (const p of pages) {
  writeFileSync(join(DIST, (p.slug || "index") + ".html"), renderPage(p));
}

// Guides hub
const hub = {
  slug: "guides",
  title: "PDF Redaction & Bates Numbering Guides for Mac | VeriRedact",
  description:
    "Practical guides on redacting PDFs properly, checking that a redaction worked, removing hidden PDF data, and Bates numbering formats.",
};
writeFileSync(
  join(DIST, "guides.html"),
  layout(
    hub,
    `<h1>Guides</h1><p class="lead">Plain-language guides to redacting PDFs properly and Bates-numbering document productions.</p>
<ul class="related">${guides
      .map((g) => `<li><a href="/${g.slug}">${esc(g.h1)}<span>${esc(g.blurb ?? "")}</span></a></li>`)
      .join("")}</ul>`
  )
);

// Home (hand-written page, nav injected)
const home = readFileSync("src/home.html", "utf8").replace(
  "<!--GUIDES-->",
  guides.map((g) => `<li><a href="/${g.slug}">${esc(g.h1)}<span>${esc(g.blurb ?? "")}</span></a></li>`).join("")
);
writeFileSync(join(DIST, "index.html"), home);

// 404
writeFileSync(
  join(DIST, "404.html"),
  layout(
    { slug: "404", title: "Page not found | VeriRedact", description: "Page not found." },
    `<h1>Page not found</h1><p>That page doesn’t exist. Try the <a href="/">home page</a> or the <a href="/guides">guides</a>.</p>`
  ).replace('<link rel="canonical" href="https://veriredact.app/404">', '<meta name="robots" content="noindex">')
);

// sitemap / robots / IndexNow key
const urls = ["", "guides", ...pages.map((p) => p.slug)];
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...new Set(urls)]
    .map((u) => `  <url><loc>${SITE.url}/${u}</loc><lastmod>${SITE.updatedIso}</lastmod></url>`)
    .join("\n")}
</urlset>
`
);
writeFileSync(join(DIST, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
writeFileSync(join(DIST, `${SITE.indexNowKey}.txt`), SITE.indexNowKey);
console.log(`built ${urls.length} urls -> ${DIST}/`);
