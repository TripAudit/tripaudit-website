// Run after npm run build and npm start. Pass an optional local port as argument 1.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const origin = "https://www.touraudit.com";
const local = "http://127.0.0.1:" + (process.argv[2] || "3000");

async function read(path, status = 200) {
  const response = await fetch(local + path, { redirect: "manual" });
  assert.equal(response.status, status, path);
  return response.text();
}

function nodes(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]))
    .flatMap(data => data["@graph"] ?? [data]);
}

function one(graph, type) {
  const matches = graph.filter(n => n["@type"] === type);
  assert.equal(matches.length, 1, type);
  return matches[0];
}

const sitemap = await read("/sitemap.xml");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const guides = paths.filter(path => path.startsWith("/insights/"));
assert.ok(guides.length > 0);
// Without these dedicated routes Next falls back to [slug], masking missing markup.
const manifest = JSON.parse(readFileSync(".next/server/app-paths-manifest.json", "utf8"));
for (const slug of [
  "10-common-itinerary-problems",
  "how-to-review-a-travel-itinerary-before-sending",
  "why-correct-itineraries-can-be-impractical",
]) {
  const path = "/insights/" + slug;
  assert.ok(manifest[path + "/page"], "Missing dedicated route " + path);
  assert.ok(guides.includes(path), "Missing sitemap entry " + path);
}
for (const path of paths) {
  const html = await read(path);
  const graph = nodes(html);
  const publisher = one(graph, "Organization");
  const website = one(graph, "WebSite");
  assert.equal(website.publisher["@id"], publisher["@id"]);
  if (path === "/") {
    const app = one(graph, "SoftwareApplication");
    assert.equal(app.publisher["@id"], publisher["@id"]);
    assert.deepEqual(app.offers.map(o => [o.price, o.priceCurrency]), [[0, "USD"], [5, "USD"]]);
    assert.ok(!app.aggregateRating && !app.review);
  }
  if (path === "/faq") {
    const faq = one(graph, "FAQPage");
    assert.ok(faq.mainEntity.some(q => q.acceptedAnswer.text.includes("US$5")));
  }
  if (guides.includes(path)) {
    const article = one(graph, "Article");
    assert.equal(article.url, origin + path);
    assert.equal(article.mainEntityOfPage, article.url);
    assert.equal(article["@id"], article.url + "#article");
    assert.equal(article.publisher["@id"], publisher["@id"]);
    assert.equal(article.isPartOf["@id"], website["@id"]);
    assert.ok(article.headline && article.description);
    if (article.datePublished) assert.ok(Date.parse(article.datePublished) <= Date.now());
    const trail = one(graph, "BreadcrumbList").itemListElement;
    assert.deepEqual(trail.map(n => [n.position, n.item]), [
      [1, origin + "/"], [2, origin + "/insights"], [3, article.url],
    ]);
    assert.equal(trail[2].name, article.headline);
  }
}
const missing = await read("/insights/ai04-missing-fixture", 404);
assert.ok(!nodes(missing).some(n => ["Article", "BreadcrumbList"].includes(n["@type"])));
console.log("Validated", paths.length, "pages including", guides.length, "guides and a separate 404 check.");
