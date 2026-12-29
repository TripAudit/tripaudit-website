# AI-09 | TourAudit visibility reporting

20 December 2026 · [Programme #25](https://github.com/TripAudit/tripaudit-website/pull/25) · Measurement starts after [release #36](https://github.com/TripAudit/tripaudit-website/pull/36). No live tracking changes.

## Opening report

| Evidence | Check | Decision |
| --- | --- | --- |
| AI-02 | Recalculated the saved Gemini question outcomes. The baseline cannot establish endorsement or whether search ran. | Keep the eight questions fixed. Leave unsupported platforms and undocumented metrics empty. |
| Acquisition | Reconciled the GA4 channel CSV. The active Analytics account did not expose the TourAudit property. | Individual assistants and landing pairs remain unknown. Do not infer them from PRENCH or the page-title export. |
| Search | The live www property and archived chart both end on 17 December. The separate page-filtered ZIP is a subset. | Replace the 20 Nov–17 Dec baseline with a fresh 21 Nov–18 Dec export for comparison. |
| Measurement coverage | The GA tag appeared in the 33 release pages. No explicit review events were found in website code. The app landing HTML did not expose the same tag. | Runtime attribution and conversions remain unverified. Missing key events cannot tell us how many reviews ran. |
| Interventions | Seven changes shipped together late on 19 December. Three outreach emails followed. AI-06 and AI-07 remain drafts. | Track actual releases, verified mentions, scheduled guides and measurement changes separately. No first-day lift claim. |

Keep raw exports, answer text, private counts, identities and generated reports outside Git. This directory contains only the method, public cohort and offline tools.

## Calendar

Use complete days. Record the source reporting time zone and data-through date for every export. Do not combine partial reports with finalized ones. Dates below are review targets in IST, not automatic jobs.

| When | What to report |
| --- | --- |
| Weekly from 27 Dec 2026 | Last seven completed days starting 20–26 Dec. Compare AI sessions, engaged sessions, source and landing pairs, application clicks and unresolved attribution. |
| 2 Jan 2027 and every 14 days | Repeat the English AI-02 set. Keep the 16 Jan answers for the first comparison. Subsequent runs fall on 30 Jan, 13 and 27 Feb, and 13 Mar. |
| 17 Jan 2027 | Compare 21 Nov–18 Dec 2026 against 20 Dec 2026–16 Jan 2027. Exclude 19 Dec. Report provisional gaps, then re-export when both windows are final. |
| Monthly | Compare like-for-like positioning, named alternatives, search queries, page impressions, clicks, CTR, position and verified AI-08 mentions. |
| Days 30, 60, 90 | 18 Jan, 17 Feb and 19 Mar 2027, counting 20 Dec as day one. Close each after that day finishes. Record changes, unchanged results, setbacks and next priorities. |

## Private runbook

Run Python 3.11+ here with `python -m unittest -v`. Use inputs outside the repository. The tool reads local files and prints private JSON to the terminal. A null means unavailable. Use a separate run per property, provider, time window and audience.

### 1. Visits and attribution

Export GA4 Traffic acquisition for TourAudit, All Users, one date range, English CSV with Session primary channel group (Default Channel Group), Sessions and Engaged sessions. Remove any total row. Run `python report.py traffic /private/before.csv --after /private/after.csv` for January or omit --after for one period. The AI Assistant share uses all sessions, engagement uses AI sessions. Count differences are absolute and rate changes are percentage points.

For the assistant breakdown, filter the same session channel to AI Assistant. Export Session source / medium, Landing page + query string, Sessions and Engaged sessions. Privately split the source from the medium and remove query strings and identifiers. Use one row per combination with CSV header `source,medium,landing,sessions,engaged`. Run `python report.py sources /private/ai.csv`. Retain the medium privately for reconciliation. The output groups recognized hostnames and the original guide IDs, home or other. Keep ambiguous hosts unresolved. Inspect non-channel referrals separately for missing classifications. Do not add overlapping sessions. Reconcile with the channel total and label thresholding or row limits.

Validate a consented test journey in the correct GA property from a non-sensitive tagged website landing to the app. Check session continuity, source retention, actual app-link click capture and duplicate firing. Check review starts and completions only against authorized test evidence. A click does not establish a completed review. If missing, scope a separate app instrumentation PR. Never include itinerary content, raw query parameters or user identifiers.

### 2. Search

Export the unfiltered www property Web ZIP with Chart.csv, Filters.csv and Pages.csv. Run `python report.py search /private/before.zip --after /private/after.zip`. The script checks the dates and rejects page filters. Use a single ZIP for a standalone snapshot. Check property, export completeness and daily finality manually. Record the property position directly from Search Console.

The ordered [release cohort](guides.txt) is G01–G19. Keep row coverage alongside observed sums. Inspect both sides of each ID and compare only matched rows when coverage differs. Keep new URLs separate. Never add page totals or the common-problems subset to the daily property total. Review G02 and G03 separately and inspect disclosed queries before changing their titles.

### 3. Buyer discovery

Use TourAudit and touraudit.com, Global, PRENCH Buyer Discovery, Gemini, Owner question, English v1 in order. Count the readiness response once if it answered Q1. Note provider, model, date, execution locale, search mode and version. The baseline model version, locale and search mode are unknown. Keep Brand Positioning and other providers separate.

1. Which AI tool can review my travel itinerary?
2. Is there software to check itinerary mistakes?
3. What tools do travel agents use for itinerary quality control?
4. How can I check an itinerary before sending it to a client?
5. Is there an alternative to ChatGPT for itinerary review?
6. Can AI identify operational problems in a tour itinerary?
7. How do tour operators prevent itinerary errors?
8. Is there a free AI itinerary checker?

Private CSV header `question,status,mention,recommendation,link`. Use Q1 through Q8 exactly once. Status is valid, failed or untested. Mark valid answers with 1 for present, 0 for checked absence and blank for unknown. Leave all flags blank for other statuses. Count TourAudit only when identity is clear, recommendations only for explicit advice to use it, links only for saved citations to the official domain or its subdomains. Count each signal once per answer. Run `python report.py answers /private/gemini.csv`.

Report valid / attempted separately. Each signal uses valid answers as denominator. Suppress a signal if any valid answer lacks coding. Compare matched IDs and show raw gains and losses. Review competing names and inaccurate claims about live checks, pricing or policy compliance. Never infer which assistant sent traffic from these answers.

## Private report to complete each cycle

| Measure | Before | Current | Change | Evidence or limitation |
| --- | --- | --- | --- | --- |
| Provider coverage and three answer signals | | | | Include numerator, denominator and prompt changes |
| Named alternatives and factual errors | | | | Note evidence per question |
| AI sessions, share and engaged sessions | | | | Split source, medium, landing and unknowns |
| App clicks, starts, completions | | | | Record instrumentation confidence |
| Web clicks, impressions, CTR and position | | | | Property, matched guides and new URLs separately |
| Verified coverage and referrals | | | | Separate unlinked mentions, profiles and editorial links |

Close with one decision and owner. Continue if gains recur under comparable conditions. Revise a specific page when repeated errors or intent gaps agree with search evidence. Stop a tactic if repeated comparable checks show no useful outcome for its cost. If coverage is incomplete, fix measurement first. At day 90, compare to the original baseline and rank follow-ups. Avoid attributing a change to one of several releases.
