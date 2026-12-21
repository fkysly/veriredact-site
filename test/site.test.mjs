import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";

const html = readdirSync("dist").filter((f) => f.endsWith(".html"));
const read = (f) => readFileSync("dist/" + f, "utf8");

test("no compliance-certification or guarantee claims", () => {
  const bad = /(hipaa|gdpr|soc ?2|ccpa)[- ](certified|compliant|approved)|guarantee[sd]? (compliance|complian)|certified (secure|compliant)|air-gapped/i;
  for (const f of html) assert.ok(!bad.test(read(f)), f);
});

test("no ad code or publisher ids (footprint)", () => {
  for (const f of html) assert.ok(!/ca-pub-|adsbygoogle|googlesyndication/.test(read(f)), f);
  assert.ok(!existsSync("dist/ads.txt"));
});

test("product facts match Build 2 source (watermarked free sample, 6 Bates positions)", () => {
  for (const f of html) {
    const s = read(f);
    assert.ok(!/first 5 pages|5 pages free/i.test(s), f + " mentions a 5-page free limit");
    assert.ok(!/corner placement|four corners/i.test(s), f + " describes Bates placement as corners only");
    assert.ok(!/\$\d+(\.\d+)?/.test(s.replace(/\$59\.99|\$240/g, "")), f + " unexpected price");
  }
  const bates = read("bates-stamping-software-mac.html");
  assert.match(bates, /6 positions/);
  assert.match(bates, /[Ss]kip (the )?first page/);
  const redact = read("redact-pdf-mac-offline.html");
  assert.match(redact, /watermarked sample/i);
  assert.match(redact, /OCR/);
  assert.match(redact, /Compact Mode/);
});

test("every internal link resolves to a built page or asset", () => {
  for (const f of html) {
    for (const [, href] of read(f).matchAll(/href="(\/[^"#?]*)"/g)) {
      if (href === "/") continue;
      const p = href.replace(/^\//, "");
      assert.ok(existsSync("dist/" + p) || existsSync("dist/" + p + ".html"), `${f} -> ${href}`);
    }
  }
});

test("each page has unique title, description and canonical", () => {
  const titles = new Set();
  for (const f of html.filter((f) => f !== "404.html")) {
    const s = read(f);
    const t = s.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(t && !titles.has(t), f + " title");
    titles.add(t);
    assert.match(s, /<meta name="description" content=".{50,}"/, f);
    assert.match(s, /<link rel="canonical" href="https:\/\/veriredact\.app\//, f);
  }
});

test("sitemap lists every indexable page on the new domain", () => {
  const sm = readFileSync("dist/sitemap.xml", "utf8");
  const locs = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.every((l) => l.startsWith("https://veriredact.app/")));
  assert.equal(locs.length, html.length - 1); // all but 404
});
