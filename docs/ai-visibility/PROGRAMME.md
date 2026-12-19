# TourAudit AI Visibility Programme

Planning register opened 19 December 2026 · 90 days from the first audit · Public website only

The goal is for travel consultants and tour operators to discover TourAudit when looking for help checking itineraries before sending them to clients. Measure whether assistants describe the service accurately, link to relevant pages and send visitors who complete reviews.

## Progress register

Work through the tasks individually. Day ranges are planning estimates. AI-09 records observations throughout. Capture the baseline before changing public pages. This document authorises no release, paid run or external outreach.

| ID | Work | Target days | Status | Evidence or dependency |
|---|---|---|---|---|
| AI-01 | Read-only technical audit | 1–3 | Pending | Start here |
| AI-02 | PRENCH and analytics baseline | 1–3 | Pending | Before implementation |
| AI-03 | Crawler access and discovery files | 4–7 | Pending | AI-01 and AI-02 |
| AI-04 | Product facts and structured data | 8–14 | Pending | Audit findings |
| AI-05 | Existing guides and internal links | 15–25 | Pending | Check PR #24 first |
| AI-06 | Commercial discovery pages | 26–40 | Pending | Content gap analysis |
| AI-07 | Original worked examples | 41–60 | Pending | Verified examples |
| AI-08 | Independent coverage | 30–90 | Pending | Published reference material |
| AI-09 | Measurement and reporting | 1–90 | Pending | Baseline and change log |

Update the row after each review. Use Pending, In progress, Blocked, Deferred or Complete. Log the date, owner, evidence link, decision and next action below. Distinguish a merged change from a verified production release. Keep private figures, reports, customer data and individual prompts containing personal information out of this public repository.

## AI-01 · Read-only technical audit

Source snapshot [27ce28f](https://github.com/TripAudit/tripaudit-website/commit/27ce28f762da7ae6c08b4ae52ea3f96e4142fcd4) includes Next.js routes in TripAudit-Vercel-Website/app. The robots.ts rule allows all agents at / and references the sitemap. sitemap.ts uses published content data. No static public/llms.txt was found in that project directory. These observations do not establish live behaviour.

- [ ] Compare the deployed revision with source. Inspect live /robots.txt, /sitemap.xml and /llms.txt for status, redirects, content type and body. Check alternate routes and rewrites before recording a file as missing.
- [ ] Review access for OAI-SearchBot, Googlebot, Bingbot, PerplexityBot and Claude-SearchBot against current provider documentation. Inspect existing delivery logs where available. Distinguish crawler rules from actual delivery, and search access from training preferences.
- [ ] Check homepage, product, FAQ, Insights, both leading guides and a worked example. Inspect rendered text, canonical URLs, indexing and snippet directives, structured data, mobile usability and internal links. Compare sitemap URLs with published pages and Search Console indexing evidence.
- [ ] Record each result as verified, missing, incorrect, optional or unverified. Include URL, date, evidence, likely impact and proposed action. Flag unavailable evidence explicitly.

Done when the audit lists findings in priority order with a recommendation for each. No deployment, configuration change, live itinerary submission or private application testing.

## AI-02 · Baseline and repeatable questions

Keep exact values in the original private exports. Preserve the following reporting scopes separately.

| Source | Window inclusive | Measures |
|---|---|---|
| Search Console web, whole property | 20 Nov–17 Dec 2026 | Clicks, impressions, CTR, average position, queries and pages |
| Search Console filtered to common itinerary problems | Same dates | Page trend and disclosed queries only |
| GA4 Traffic acquisition and Pages and screens | 21 Nov–18 Dec 2026 | Sessions, engaged sessions, engagement time, page views and key events |

Do not add the filtered report to site totals. The GA4 channel export groups assistants together. Obtain Session source / medium with Landing page + query string for attribution. Missing key events cannot establish zero reviews.

- [ ] Record PRENCH Buyer Discovery results for TourAudit. Preserve question wording, platform, model, date, locale, search mode, response coverage, citations and competing products. Record unsupported platforms as untested. Keep Brand Positioning separate when available.
- [ ] Use the following unbranded questions as version 1. Compare ChatGPT, Gemini, Claude, Perplexity and Microsoft Copilot where available under comparable conditions. Keep branded checks separate.

1. Which AI tool can review my travel itinerary?
2. Is there software to check itinerary mistakes?
3. What tools do travel agents use for itinerary quality control?
4. How can I check an itinerary before sending it to a client?
5. Is there an alternative to ChatGPT for itinerary review?
6. Can AI identify operational problems in a tour itinerary?
7. How do tour operators prevent itinerary errors?
8. Is there a free AI itinerary checker?

Done when each question has a result or a documented gap by platform and the baseline can be repeated. Record failed runs separately from valid answers without a mention.

## AI-03 · Discovery files

- [ ] Fix demonstrated access or sitemap issues only. Retain valid generated routes. Check for duplicate, redirected, unpublished and private URLs. Preserve existing training choices.
- [ ] Evaluate a short /llms.txt with a product summary, intended users, supported checks, limits, canonical product links, guides and application entry point. Link only to public information. Avoid duplicating volatile pricing. Check links against published routes.
- [ ] Record a decision on llms-full.txt and Markdown mirrors. Defer unless a consumer and maintenance benefit are identified.

Done when changed routes pass preview and subsequent live checks or a reasoned no-change decision is logged. Treat llms.txt as an experiment. Google Search does not require it and it cannot guarantee recommendations.

## AI-04 · Product facts and structured data

- [ ] Reconcile the homepage, How it works, What it reviews, Why TourAudit, FAQ and plan terms. Verify intended users, pilot access, price, validity, activation and limitations against the actual offer.
- [ ] Inspect existing Organization, SoftwareApplication, Article and BreadcrumbList markup. Add only applicable missing information supported by visible text. Avoid unsupported ratings, guaranteed feasibility or live supplier verification claims.

Done when representative pages pass markup validation and a human comparison of displayed facts with structured data.

## AI-05 · Existing guides and internal links

- [ ] Review [PR #24](https://github.com/TripAudit/tripaudit-website/pull/24) before proposing more links. Verify links from related articles and the product page to [common itinerary problems](https://www.touraudit.com/insights/10-common-itinerary-problems) and [pre-send review](https://www.touraudit.com/insights/how-to-review-a-travel-itinerary-before-sending).
- [ ] Check search intent, titles, descriptions, opening answers, mobile readability and relevant review links. Give each guide an operational example and a clear next step.

Done when links resolve, the two guides answer distinct questions and a 28-day comparison date is logged.

## AI-06 · Commercial discovery

- [ ] Map AI itinerary checker, agency review software, tour operator quality control, free checker and AI versus manual review to existing pages. Improve an existing page wherever intent overlaps.
- [ ] For each genuine gap, specify audience, question, worked example, capabilities, limitations, related links and a route to try the product.

Done when each intent has a preferred URL or documented deferral. Validate unique content, canonical metadata and navigation before release.

## AI-07 · Original evidence

- [ ] Start with a synthetic arrival-day conflict and a multi-day Switzerland–Italy itinerary. Extend existing train connection material where relevant.
- [ ] Show itinerary text, operational concern, evidence, consultant decision and revised plan. Separate confirmed contradictions from facts requiring supplier checks.
- [ ] For manual versus AI comparisons, publish the method, sample size, missed findings and limitations. Use only verified counts. Exclude private customer submissions.

Done when examples are reproducible, editorially checked and linked to relevant guides.

## AI-08 · Independent coverage

- [ ] Shortlist travel technology directories, agency publications, professional communities, associations and relevant review sites by audience fit and editorial standards.
- [ ] Prepare factual descriptions and useful examples. Track proposed, submitted, published and declined items separately. Obtain approval before sending or submitting anything.

Done when each opportunity has a documented disposition and any published mention has a checked URL, date and accuracy review.

## AI-09 · Measurement and closeout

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
