# TourAudit AI Visibility Programme

Planning register opened 19 December 2026 · 90 days from the first audit · Public website only

The goal is for travel consultants and tour operators to discover TourAudit when looking for help checking itineraries before sending them to clients. Measure whether assistants describe the service accurately, link to relevant pages and send visitors who complete reviews.

## Progress register

Work through the tasks individually. Day ranges are planning estimates. AI-09 records observations throughout. Capture the baseline before changing public pages. This document authorises no release, paid run or external outreach.

| ID | Work | Target days | Status | Evidence or dependency |
|---|---|---|---|---|
| AI-01 | Read-only technical audit | 1–3 | Complete | [Audit](#audit01) · limits recorded |
| AI-02 | PRENCH and analytics baseline | 1–3 | Complete · Gemini | [Baseline record](#baseline02) |
| AI-03 | Crawler access and discovery files | 4–7 | Live · verified 19 Dec 2026 | [PR #26](https://github.com/TripAudit/tripaudit-website/pull/26) |
| AI-04 | Product facts and structured data | 8–14 | Live · verified 19 Dec 2026 | [PR #27](https://github.com/TripAudit/tripaudit-website/pull/27) |
| AI-05 | Existing guides and internal links | 15–25 | A audited · B proposed · [C live #30](https://github.com/TripAudit/tripaudit-website/pull/30) · [D live #31](https://github.com/TripAudit/tripaudit-website/pull/31) · [E live #32](https://github.com/TripAudit/tripaudit-website/pull/32) · [F live #33](https://github.com/TripAudit/tripaudit-website/pull/33) · [G checked #34](https://github.com/TripAudit/tripaudit-website/pull/34) · [H live #35](https://github.com/TripAudit/tripaudit-website/pull/35) · live · comparison 17 Jan 2027 | [Audit #28](https://github.com/TripAudit/tripaudit-website/pull/28) · [Copy #29](https://github.com/TripAudit/tripaudit-website/pull/29) |
| AI-06 | Commercial discovery pages | 26–40 | Live · 20 Dec 2026 | [Analysis and candidate #37](https://github.com/TripAudit/tripaudit-website/pull/37) |
| AI-07 | Original worked examples | 41–60 | Live · 20 Dec 2026 | [Worked examples #38](https://github.com/TripAudit/tripaudit-website/pull/38) |
| AI-08 | Independent coverage | 30–90 | AI-08A sent · monitoring active | [Register and drafts #39](https://github.com/TripAudit/tripaudit-website/pull/39) |
| AI-09 | Measurement and reporting | 1–90 | In progress · compare 17 Jan 2027 | [Reporting toolkit #40](https://github.com/TripAudit/tripaudit-website/pull/40) |

Update the row after each review. Use Pending, In progress, Blocked, Deferred or Complete. Log the date, owner, evidence link, decision and next action below. Distinguish a merged change from a verified production release. Keep private figures, reports, customer data and individual prompts containing personal information out of this public repository.

## AI-01 · Read-only technical audit

Source snapshot [27ce28f](https://github.com/TripAudit/tripaudit-website/commit/27ce28f762da7ae6c08b4ae52ea3f96e4142fcd4) includes Next.js routes in TripAudit-Vercel-Website/app. The robots.ts rule allows all agents at / and references the sitemap. sitemap.ts uses published content data. No static public/llms.txt was found in that project directory. These observations do not establish live behaviour.

- [x] Compare the deployed revision with source. Inspect live /robots.txt, /sitemap.xml and /llms.txt for status, redirects, content type and body. Check alternate routes and rewrites before recording a file as missing.
- [x] Review access for OAI-SearchBot, Googlebot, Bingbot, PerplexityBot and Claude-SearchBot against current provider documentation. Inspect existing delivery logs where available. Distinguish crawler rules from actual delivery, and search access from training preferences.
- [x] Check homepage, product, FAQ, Insights, both leading guides and a worked example. Inspect rendered text, canonical URLs, indexing and snippet directives, structured data, mobile usability and internal links. Compare sitemap URLs with published pages and Search Console indexing evidence.
- [x] Record each result as verified, missing, incorrect, optional or unverified. Include URL, date, evidence, likely impact and proposed action. Flag unavailable evidence explicitly.

Done when the audit lists findings in priority order with a recommendation for each. No deployment, configuration change, live itinerary submission or private application testing.

<a id="audit01"></a>

## AI-01 audit record · 19 December 2026

**Complete as a read-only assessment.** No site, crawler, account or deployment settings changed. No paid requests or itinerary submissions. No confirmed crawl block in the public pages checked. This does not prove that any provider fetched, indexed or recommended TourAudit.

### Priority findings

| Priority and status | Evidence | Recommended action |
|---|---|---|
| High · inconsistent public instructions | [Home](https://www.touraudit.com/) asks for “amazon feedback” and describes email as voluntary. [Award](https://www.touraudit.com/best-feedback-award) and [terms](https://www.touraudit.com/best-feedback-award-terms) describe opt-in, email and consent for entry, with no keyword required. Ordinary feedback is separate. | Confirm the active process with the product owner and align the three pages before the advertised 31 December close. Do not expose real submissions. |
| Medium · incorrect canonical targets | Both award URLs return 200 and declare the homepage canonical despite distinct content. Neither is in the sitemap. | Decide whether these temporary pages should appear in search. Use self-canonicals for distinct content and include only intended indexable pages in the sitemap. Use an explicit noindex if exclusion is intended. Check after expiry. |
| Medium · mobile product prominence | On the homepage the award precedes the product heading. In the static layout the heading began about 746 px down at 320 px wide and 704 px at 390 px. | Consider a compact link below the product introduction. Retest with site scripts, fonts and a real handset. This is a usability observation, not a ranking diagnosis. |
| Medium · metadata opportunity | Organization and WebSite JSON-LD appear throughout. FAQPage on FAQ, WebPage on Why TourAudit and BlogPosting on two of three updates. All 19 Insights pages have only the shared types. No SoftwareApplication or BreadcrumbList detected. | AI-04 should check the visible product facts and assess appropriate product, article and breadcrumb markup. Missing optional markup is not a crawler error. |
| Low · optional experiment | [llms.txt](https://www.touraudit.com/llms.txt) and [llms-full.txt](https://www.touraudit.com/llms-full.txt) both delivered HTML 404 responses directly. | AI-03 may test a short curated file after baseline. Defer the full mirror. Do not assume a citation benefit. |

### Delivery and discovery checks

- Verified by public GET on www.touraudit.com. [robots.txt](https://www.touraudit.com/robots.txt) returned 200 text/plain without redirect. Its only group is User-Agent * with Allow / and the correct HTTPS sitemap reference. [sitemap.xml](https://www.touraudit.com/sitemap.xml) returned 200 application/xml directly. It listed 33 distinct public URLs comprising 11 main routes, three updates and 19 guides. No app or report URL was listed.
- All 33 returned 200 directly. Each had a self-canonical after normalising the root slash, one H1, one description and server-delivered text. No X-Robots-Tag, restrictive robots or Googlebot meta, noindex, nosnippet, max-snippet or data-nosnippet found. JSON-LD parsed successfully. Parsing alone does not confirm rich result eligibility.
- Extracted same-host anchor destinations from the 33 responses, stripping fragments, query strings and trailing slashes. All sitemap destinations appeared in links. The only additional destination was the award page, which linked to the terms. The [pre-send guide](https://www.touraudit.com/insights/how-to-review-a-travel-itinerary-before-sending) had nine distinct linking sitemap pages and [common problems](https://www.touraudit.com/insights/10-common-itinerary-problems) had six. Both link to each other. This is consistent with [PR #24](https://github.com/TripAudit/tripaudit-website/pull/24). Counts include navigation and are not Search Console link counts.
- Mobile sample used public response HTML and the production CSS in local Chromium without site scripts or external assets at 320 and 390 px by 844 px. No horizontal document overflow in 18 checks. Tested /, /how-it-works, /what-touraudit-reviews, /why-touraudit, /faq, /insights, both leading guides and [/insights/interlaken-spiez-train-connection-example](https://www.touraudit.com/insights/interlaken-spiez-train-connection-example). The worked example had two linking sitemap pages. Interactive behaviour was outside this test.
- Search Console web performance export, 20 November–17 December 2026, contained 18 page URLs, all present in the current sitemap, including both leading guides. Performance rows demonstrate historical impressions only. The other 15 cannot be classified as unindexed. Obtain Page indexing and URL Inspection evidence for the main pages, latest guide and worked example if available.

### Provider rules and verification limits

| Search agent | Published rule on www | Provider reference |
|---|---|---|
| OAI-SearchBot | Allowed by wildcard | [OpenAI](https://developers.openai.com/api/docs/bots) |
| Googlebot | Allowed by wildcard | [Google](https://developers.google.com/search/docs/crawling-indexing/googlebot) |
| Bingbot | Allowed by wildcard | [Microsoft](https://blogs.bing.com/webmaster/2010/6/Bing-crawler-bingbot-on-the-horizon/) |
| PerplexityBot | Allowed by wildcard | [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |
| Claude-SearchBot | Allowed by wildcard | [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |

No redundant per-agent allow entries recommended. The wildcard also provides no separate training exclusion. Treat training preferences as an independent owner decision. This check applies only to www, not the application host. No agent impersonation was used.

Source at [27ce28f](https://github.com/TripAudit/tripaudit-website/tree/27ce28f762da7ae6c08b4ae52ea3f96e4142fcd4/TripAudit-Vercel-Website) matches observed robots and sitemap behaviour. next.config.ts redirects /index.html to / and shows no llms rewrite. The sitemap uses article publication dates for lastModified. Review whether substantial later edits warrant a separate modified date. GitHub reports [Vercel success](https://vercel.com/orange-clues/tripaudit-website/DKrey3LeSaBpjfDJAwrQrdZKQN7T) for that main commit. The connected Vercel inventory did not expose the website project. Exact production alias SHA, edge filtering and verified crawler requests remain **unverified**. Reconcile the domain with deployment metadata and review provider-verified request logs when available. Do not change firewall policy based on missing evidence.

**Audit handoff:** AI-02 baseline before changes. Carry the time-sensitive award discrepancy separately to the website owner. Keep technical fixes in subsequent implementation PRs.

## AI-02 · Baseline and repeatable questions

Keep exact values in the original private exports. Preserve the following reporting scopes separately.

| Source | Window inclusive | Measures |
|---|---|---|
| Search Console web, whole property | 20 Nov–17 Dec 2026 | Clicks, impressions, CTR, average position, queries and pages |
| Search Console filtered to common itinerary problems | Same dates | Page trend and disclosed queries only |
| GA4 Traffic acquisition and Pages and screens | 21 Nov–18 Dec 2026 | Sessions, engaged sessions, engagement time, page views and key events |

Do not add the filtered report to site totals. The GA4 channel export groups assistants together. Obtain Session source / medium with Landing page + query string for attribution. Missing key events cannot establish zero reviews.

- [x] Record PRENCH Buyer Discovery results for TourAudit. Preserve question wording, platform, model, date, locale, search mode, response coverage, citations and competing products. Record unsupported platforms as untested. Keep Brand Positioning separate when available.
- [x] Use the following unbranded questions as version 1. Compare ChatGPT, Gemini, Claude, Perplexity and Microsoft Copilot where available under comparable conditions. Keep branded checks separate.

1. Which AI tool can review my travel itinerary?
2. Is there software to check itinerary mistakes?
3. What tools do travel agents use for itinerary quality control?
4. How can I check an itinerary before sending it to a client?
5. Is there an alternative to ChatGPT for itinerary review?
6. Can AI identify operational problems in a tour itinerary?
7. How do tour operators prevent itinerary errors?
8. Is there a free AI itinerary checker?

Done when each question has a result or a documented gap by platform and the baseline can be repeated. Record failed runs separately from valid answers without a mention.

<a id="baseline02"></a>

### AI-02 observation · 19 December 2026

PRENCH controlled pilot, Google Gemini, eight English v1 prompts manually entered in order under Owner question. All eight completed. The readiness response counted once as Q1, followed by Q2–Q8. Official identity TourAudit and touraudit.com, global service geography. Actual execution locale, exact model version and live search use were not established. The report classified appearances as listed. Do not infer endorsement. No website citations were saved for any answer.

ChatGPT, Claude, Perplexity and Microsoft Copilot are untested for Q1–Q8. Names in answers are not tested providers. Keep their denominators empty. The private AI-02 summary preserves the prompt outcomes, competing names and acquisition figures. Native PRENCH export requires sign-in. GA4 source plus landing page attribution and verified review conversion events remain open under AI-09. Repeat the fixed Gemini set on 2 January 2027, logging changes in conditions.

## AI-03 · Discovery files

- [x] Fix demonstrated access or sitemap issues only. Retain valid generated routes. Check for duplicate, redirected, unpublished and private URLs. Preserve existing training choices.
- [x] Evaluate a short /llms.txt with a product summary, intended users, supported checks, limits, canonical product links, guides and application entry point. Link only to public information. Avoid duplicating volatile pricing. Check links against published routes.
- [x] Record a decision on llms-full.txt and Markdown mirrors. Defer unless a consumer and maintenance benefit are identified.

Done when changed routes pass preview and subsequent live checks or a reasoned no-change decision is logged. Treat llms.txt as an experiment. Google Search does not require it and it cannot guarantee recommendations.

### AI-03 verification · 19 December 2026

[PR #26](https://github.com/TripAudit/tripaudit-website/pull/26) adds only public/llms.txt under TripAudit-Vercel-Website. Vercel reported a successful build for 1bf1f02. The committed text matched the local static response (HTTP 200, text/plain). All ten linked pages returned HTTP 200 directly. All nine marketing links were self-canonical sitemap entries. The app root is the sole external entry point.

The branch sitemap function returned the same 33 distinct public URLs as production and no future modification dates. Keep publication filtering and the existing wildcard robots rule unchanged. Keep temporary award pages out pending canonical decisions. For significant future edits, use verified modification dates rather than deployment time. Do not add the text file to the page sitemap. Defer full-text and Markdown copies to avoid maintaining duplicate content without a demonstrated need.

- Protected preview checks were superseded by direct production verification on 19 December 2026.
- [x] Production llms.txt matched the release bytes and served as text/plain. Sitemap unchanged and wildcard allow preserved. See AI-09.

## AI-04 · Product facts and structured data

- [x] Reconcile the homepage, How it works, What it reviews, Why TourAudit, FAQ and plan terms. Verify intended users, pilot access, price, validity, activation and limitations against the actual offer.
- [x] Inspect existing Organization, SoftwareApplication, Article and BreadcrumbList markup. Add only applicable missing information supported by visible text. Avoid unsupported ratings, guaranteed feasibility or live supplier verification claims.

Done when representative pages pass markup validation and a human comparison of displayed facts with structured data.

### AI-04 verification · 19 December 2026

[PR #27](https://github.com/TripAudit/tripaudit-website/pull/27) branches from main independently of #26. The live subscription request page and policy confirmed US$5 for 50 reviews over 30 days from manual activation. The comparison previously described a future monthly service. Aligned the comparison, FAQ and homepage. Clarified supplier rate and agency policy checks on the scope page and FAQ.

The existing Organization and WebSite IDs are shared across markup. SoftwareApplication reflects both public offers. Article and BreadcrumbList use the published Insights route, retaining publication guards and omitting unknown dates. No invented ratings, authors or review claims. Google requires genuine review or rating evidence for its software app rich result. This is a semantic markup change only.

The initial local build omitted three dedicated routes (G02–G04), which overstated coverage at a0b33f9. [Correction ae3396a](https://github.com/TripAudit/tripaudit-website/commit/ae3396a964cc1fe7deb7f0f8501fe073f59f0fb0) moved the graph into ArticlePage. The regression test checks the build manifest for those routes before testing all guides. Rebuild, start the local production server and run `node scripts/check-structured-data.mjs`.

Local production build, TypeScript, ESLint and [Vercel build](https://vercel.com/orange-clues/tripaudit-website/6MZLixH9ATu3jj2cjAnAYCrkFQB3) passed. All 33 sitemap URLs responded. The 3 dedicated and 16 dynamic guides each emitted exactly one Article and one BreadcrumbList. Article text, titles, canonicals, robots and sitemap matched the baseline. Two scheduled guides and one unknown slug returned 404 without guide markup. Hosted HTML verified on production on 19 December 2026.

- Production HTML checks superseded the protected preview check.
- [x] Verified live page metadata, structured data and guide content on 19 December 2026.

## AI-05 · Existing guides and internal links

- [x] Review [PR #24](https://github.com/TripAudit/tripaudit-website/pull/24) before proposing more links. Verify links from related articles and the product page to [common itinerary problems](https://www.touraudit.com/insights/10-common-itinerary-problems) and [pre-send review](https://www.touraudit.com/insights/how-to-review-a-travel-itinerary-before-sending).
- [x] Check search intent, titles, descriptions, opening answers, mobile readability and relevant review links. Give each guide an operational example and a clear next step.

Done when links resolve, the two guides answer distinct questions and a 28-day comparison date is logged.

## AI-06 · Commercial discovery

- [x] Map AI itinerary checker, agency review software, tour operator quality control, free checker and AI versus manual review to existing pages. Improve an existing page wherever intent overlaps.
- [x] For each genuine gap, specify audience, question, worked example, capabilities, limitations, related links and a route to try the product.

Done when each intent has a preferred URL or documented deferral. Validate unique content, canonical metadata and navigation before release.

## AI-07 · Original evidence

- [x] Start with a synthetic arrival-day conflict and a multi-day Switzerland–Italy itinerary. Extend existing train connection material where relevant.
- [x] Show itinerary text, operational concern, evidence, consultant decision and revised plan. Separate confirmed contradictions from facts requiring supplier checks.
No performance comparison was run in #38. Both cases are illustrative.

- [ ] For manual versus AI comparisons, publish the method, sample size, missed findings and limitations. Use only verified counts. Exclude private customer submissions.

Done when examples are reproducible, editorially checked and linked to relevant guides.

## AI-08 · Independent coverage

- [x] Shortlist travel technology directories, agency publications, professional communities, associations and relevant review sites by audience fit and editorial standards.
- [x] Prepare factual descriptions, examples and a register separating proposed, submitted, published and declined items.
- [x] AI-08A approved and sent to E1, D1 and E2. Obtain separate approval for further outreach.
- [ ] Check responses and verify published items individually.

Done when each opportunity has a documented disposition and any published mention has a checked URL, date and accuracy review.

## AI-09 · Measurement and closeout

**28-day visibility comparison on 17 January 2027 (IST).** Compare 20 December 2026–16 January 2027 with 21 November–18 December 2026. Both windows cover 28 full days. Exclude 19 December, the partial release day. Use consistent reporting time zones and flag incomplete data. Recheck delayed Search Console data when available.

Keep the 2 January interim PRENCH check. Compare the fixed Gemini Q1–Q8 results with AI-02 and record model or prompt changes. Review Search Console impressions and clicks for the original 19 guides separately from newly published guides, plus GA4 AI referral sessions by source and landing page. Record other changes during the window before drawing conclusions.

- [ ] Weekly, review GA4 AI sessions by source and landing page, engaged sessions and onward application clicks. Verify attribution across www and app before interpreting conversions. Track review starts and completions only where instrumentation exists. Route application changes to a separate project. Never send itinerary text or identifiers to analytics.
- [ ] Every 14 days, repeat AI-02. Report raw counts and rates by platform for brand mentions, explicit recommendations and links to touraudit.com, each divided by valid answers. Report valid answers over attempted questions separately. Review factual errors and cited competitors.
- [ ] Monthly, review positioning, competitor changes and search performance. Compare equal windows and annotate releases. A referral is a visit, not evidence of the wording of an AI answer.
- [ ] At days 30, 60 and 90, record changes, unchanged or negative results, confounders and decisions to continue, revise or stop. Avoid causal claims from small samples.

Done when the day-90 review compares results with the baseline and records follow-up priorities.

## Reference material

- [Google guidance on generative search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [OpenAI crawler controls](https://developers.openai.com/api/docs/bots)
- [llms.txt proposal](https://llmstxt.org/)
- [GA4 Traffic acquisition](https://support.google.com/analytics/answer/12923437)

## Decision and evidence log

| Date | Owner | Scope | Evidence and decision | Next action |
|---|---|---|---|---|
| 19 Dec 2026 | Programme planning | AI-01–09 | Draft register prepared. No production changes. | Begin read-only AI-01 |
| 19 Dec 2026 | Website audit | AI-01 | Read-only findings recorded above. No change deployed. | AI-02 baseline |
| 19 Dec 2026 | Programme review | AI-02 | Gemini v1 observation recorded privately. Remaining providers untested. | AI-03 discovery files |
| 19 Dec 2026 | Website | AI-03 | PR #26 implemented and locally checked. | Protected preview and production verification pending |
| 19 Dec 2026 | Website | AI-04 | [PR #27](https://github.com/TripAudit/tripaudit-website/pull/27) Vercel build passed. Route coverage corrected at ae3396a. | Hosted verification and release pending |
| 19 Dec 2026 | Editorial audit | AI-05A | [PR #28](https://github.com/TripAudit/tripaudit-website/pull/28) reviewed 19 published guides. No website edits. | Review findings before AI-05B. |
| 19 Dec 2026 | Editorial review | AI-05B | [PR #29](https://github.com/TripAudit/tripaudit-website/pull/29) compares all 19 guides. No edits published. | Review the proposed wording and scope before implementation. |
| 19 Dec 2026 | Editorial implementation | AI-05C | [Draft #30](https://github.com/TripAudit/tripaudit-website/pull/30) covers eight buyer questions across eight changed guides. Verified 19 guide metadata and link sets with the three explicit routes, 33 sitemap pages, three expected 404s and 57 static layout samples. | Editorial review pending. AI-03 and AI-04 remain unmerged. |
| 19 Dec 2026 | Editorial implementation | AI-05D | [Draft #31](https://github.com/TripAudit/tripaudit-website/pull/31) adds one practical example per published guide. Standalone and locally combined with #30, all 19 additions, 33 sitemap pages and 57 layout samples passed per build. | Review before release. AI-05E contextual links next. |
| 19 Dec 2026 | Contextual links | AI-05E | [Draft #32](https://github.com/TripAudit/tripaudit-website/pull/32) adds 25 links across 19 published guides. Permanent guide links rose from 30 to 55 in the candidate HTML. G07 and G13 receive three each, G14 and G15 two each. Both standalone and combined local builds passed. | AI-05F calls to action next. Publication pending. |
| 19 Dec 2026 | Contextual calls to action | AI-05F | [Draft #33](https://github.com/TripAudit/tripaudit-website/pull/33) adds tailored closing prompts and button labels to all 19 guides. Standalone and combined local builds passed. | AI-05G combined validation next. Publication pending. |
| 19 Dec 2026 | Combined validation | AI-05G | [Draft #34](https://github.com/TripAudit/tripaudit-website/pull/34) records 19 guide passes, 55 permanent guide links and 57 browser checks. The product page links only to the pre-send guide. | Resolve the common-problems link and log the actual 28-day comparison date after release. All six implementation PRs pending. |
| 19 Dec 2026 | Product link and release readiness | AI-05H | [Draft #35](https://github.com/TripAudit/tripaudit-website/pull/35) closes the #34 gap in the candidate. Both product links passed keyboard navigation at three widths. Standalone and combined builds passed, including all 33 routes. | Hold all seven implementation PRs. After release, verify production and record the actual 28-day comparison date. |
| 19 Dec 2026 | Website | AI-03, AI-04, AI-05C–F/H | [Release #36](https://github.com/TripAudit/tripaudit-website/pull/36) merged the seven implementation PRs. [Production 5789da0](https://vercel.com/orange-clues/tripaudit-website/Gs89kdTJnQ7UFBudRmdPRW3kbYRE) verified at 23:35 IST. All 33 sitemap URLs returned 200. Schema checks passed. All 19 guides matched candidate text and links, including 55 permanent guide links and 19 review actions. Both priority guides linked from the product page. Two scheduled slugs and an unknown route returned 404. | Live. AI-09 interim check 2 Jan and full comparison 17 Jan 2027. |
| 19 Dec 2026 | Website | AI-06 | [Draft #37](https://github.com/TripAudit/tripaudit-website/pull/37) maps five needs to four existing pages and one new operator workflow. All 34 candidate routes passed locally. | Review before release. Keep the original 19 guides fixed for 17 Jan 2027 and track the new page separately if published. |
| 19 Dec 2026 | Website | AI-07 | [Draft #38](https://github.com/TripAudit/tripaudit-website/pull/38) covers a museum deadline and a four-day Switzerland–Italy itinerary. Timing, links, schema and layouts passed independently and with #37 locally. | Both drafts pending. Keep these examples separate from the original measurement cohort. |
| 19 Dec 2026 | Independent coverage | AI-08 | [Draft #39](https://github.com/TripAudit/tripaudit-website/pull/39) assesses nine opportunities. Three proposed, five deferred and one excluded. Three unsent drafts use live pages. | No external activity or verified placements from this work. Approval pending. #37 and #38 remain unreleased. |
| 19 Dec 2026 | Independent coverage | AI-08A | [Register](https://github.com/TripAudit/tripaudit-website/blob/docs/ai-08-independent-coverage/docs/ai-visibility/AI-08.md) updated. TravelAge West and Travel Weekly pitches and Directoury eligibility inquiry verified in Sent. | Daily response and publication monitoring active. No verified placement at dispatch. |
| 20 Dec 2026 | Measurement | AI-09 | [Draft #40](https://github.com/TripAudit/tripaudit-website/pull/40) checks baseline scopes and fixes the original guide cohort. Individual referral sources and app conversion events remain unverified. | First weekly review 27 Dec. Re-export 21 Nov–18 Dec search data when final. Repeat Gemini 2 Jan and compare 17 Jan 2027. |
| 20 Dec 2026 | Website | AI-06, AI-07 | [Release #41](https://github.com/TripAudit/tripaudit-website/pull/41) combined #37 and #38. Production 49770a3 verified. The operator page and both examples have self-canonicals and appear in the 36-URL sitemap. | Track these three URLs separately from the original 19 guides. Search indexing unconfirmed. App conversion tracking paused. |
