// Run with a local production server: node scripts/check-worked-examples.mjs 3000
import assert from "node:assert/strict";

const base = "http://127.0.0.1:" + (process.argv[2] || "3000");
const origin = "https://www.touraudit.com";
async function read(path) {
  const response = await fetch(base + path, { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}
const sitemap = await read("/sitemap.xml");
const index = await read("/insights");
async function example(slug, source) {
  const path = "/insights/" + slug;
  const href = 'href="' + path + '"';
  assert.ok(sitemap.includes("<loc>" + origin + path + "</loc>"));
  assert.ok(index.includes(href));
  assert.ok((await read("/insights/" + source)).includes(href));
  const page = await read(path);
  assert.ok(page.includes('rel="canonical" href="' + origin + path + '"'));
  const body = page.split('<div class="article-body">')[1].split('<section class="more-insights"')[0];
  assert.ok(body.includes('href="/insights/' + source + '"'));
  assert.ok(body.includes("fictional"));
  assert.ok(page.includes('href="https://app.touraudit.com/"'));
  return body.replace(/<[^>]+>/g, " ");
}

const clock = minutes => [Math.floor(minutes / 60), minutes % 60]
  .map(value => String(value).padStart(2, "0")).join(":");
const museum = await example("arrival-day-museum-check-in", "review-arrival-departure-days");
const museumDeadline = 17 * 60 - 15;
const driveAndWalk = 45 + 20;
const pickup = 15 * 60 + 30;
for (const expected of [
  "15:30 departure", "45 minutes to the hotel", "20 minutes to leave bags",
  "20 minutes on foot", "17:00 guided visit", "15 minutes before",
  "reach the desk at " + clock(pickup + driveAndWalk + 20),
  clock(museumDeadline) + " deadline", "by " + clock(museumDeadline - driveAndWalk - 20),
  "at " + clock(pickup + driveAndWalk + 5), "ends at " + clock(9 * 60 + 20),
  (10 * 60 - 15 - (9 * 60 + 20)) + " minutes before check-in",
]) assert.ok(museum.includes(expected), expected);

const rail = await example("switzerland-italy-itinerary-review", "interlaken-spiez-train-connection-example");
const departure = 14 * 60 + 10;
const transfer = 25 + 10;
for (const expected of [
  "one night, checkout Tuesday", "Tuesday’s promised stay", "two nights. Checkout is Wednesday",
  "hotel at 14:00", "25 minutes to Spiez", "10 minutes to unload", "leaves at 14:10",
  "platform at " + clock(14 * 60 + transfer),
  (14 * 60 + transfer - departure) + " minutes after",
  clock(departure - transfer) + " pickup", "20 minutes early",
  "platform by " + clock(departure - 20), clock(departure - transfer - 20) + " pickup",
]) assert.ok(rail.includes(expected), expected);
console.log("Both worked examples passed editorial timing, canonical and link checks.");
