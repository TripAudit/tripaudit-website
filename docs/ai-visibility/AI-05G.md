# AI-05G combined validation • 19 December 2026

All 19 published guides passed the combined local checks. One programme checklist item needs a decision before closeout. This report changes no website files and authorizes no release.

## Coverage and exception

The pre-send guide explains a review sequence. The common problems guide helps a consultant identify mistakes. Both receive links from the homepage and Insights index, plus seven and four other guides respectively. The product page at /what-touraudit-reviews links to the workflow only. Its missing direct link to common problems predates this combination. If both links are required by #25, add the second in a separate content change and retest. No broken link was found.

- All changed buyer-answer paragraphs and headings from #30 survived in eight guides. Six have changed introductory paragraphs. The other two changes are in the body. The remaining eleven guides retain their existing openings.
- Each #31 example occurs once under its intended heading. All 19 #33 headings, prompts and labels match the candidate copy. Each closing section has one link to the app homepage, which returned HTTP 200. No itinerary was submitted.
- All article root-relative page paths resolve within the 33 tested routes. Each guide has three additional recommendations, with no self-link or duplicate across permanent and rotating guide destinations.
- Titles, descriptions, H1s and canonical tags match the baseline on all 19 guides. Structured data checks passed across 33 pages and a missing route. The sitemap matched the baseline. Both scheduled guides and a nonexistent slug returned 404. The crawler policy still allows / for all agents. Served llms.txt matched #26 and all listed URLs were accounted for.
- Chromium checked all 19 pages at 320, 390 and 1440 px with local scripts enabled. All 57 checks passed for page width, CTA focus, fit and minimum 44 px height. No page exceptions were recorded. The missing-details button wraps to two lines at 320 px and stays within bounds. These checks do not constitute a full accessibility audit.

## Article results

Each row passed the checks above. Counts include section and hand-picked related guide links only. Incoming counts are distinct source guides. The 30 permanent links on main increased to 55 in the candidate. Links below identify production paths, which still show released content.

| Guide | Outgoing before → combined | Incoming combined | Combined action |
| --- | ---: | ---: | --- |
| [interlaken-spiez-train-connection-example](https://www.touraudit.com/insights/interlaken-spiez-train-connection-example) | 2 → 3 | 2 | Check transfer timing |
| [how-to-review-a-travel-itinerary-before-sending](https://www.touraudit.com/insights/how-to-review-a-travel-itinerary-before-sending) | 3 → 4 | 7 | Review my proposal |
| [10-common-itinerary-problems](https://www.touraudit.com/insights/10-common-itinerary-problems) | 3 → 6 | 4 | Check my itinerary |
| [why-correct-itineraries-can-be-impractical](https://www.touraudit.com/insights/why-correct-itineraries-can-be-impractical) | 2 → 4 | 2 | Review the daily pace |
| [review-arrival-departure-days](https://www.touraudit.com/insights/review-arrival-departure-days) | 2 → 3 | 2 | Check airport timings |
| [hotel-location-checks](https://www.touraudit.com/insights/hotel-location-checks) | 2 → 4 | 4 | Check hotel logistics |
| [multi-city-routing-night-allocation](https://www.touraudit.com/insights/multi-city-routing-night-allocation) | 2 → 3 | 3 | Review my route |
| [family-itinerary-review](https://www.touraudit.com/insights/family-itinerary-review) | 2 → 3 | 2 | Review my family trip |
| [private-vs-shared-services](https://www.touraudit.com/insights/private-vs-shared-services) | 2 → 3 | 3 | Review my transfers |
| [missing-itinerary-information](https://www.touraudit.com/insights/missing-itinerary-information) | 2 → 3 | 5 | Check for missing details |
| [train-connections-beyond-timetable](https://www.touraudit.com/insights/train-connections-beyond-timetable) | 1 → 2 | 3 | Review my rail itinerary |
| [driver-hours-private-tour-itinerary](https://www.touraudit.com/insights/driver-hours-private-tour-itinerary) | 1 → 2 | 2 | Check vehicle hours |
| [timed-tickets-flexibility-itinerary](https://www.touraudit.com/insights/timed-tickets-flexibility-itinerary) | 0 → 1 | 3 | Review my schedule |
| [itinerary-handover-supplier-confirmations](https://www.touraudit.com/insights/itinerary-handover-supplier-confirmations) | 0 → 2 | 2 | Review my changes |
| [prioritise-itinerary-review-findings](https://www.touraudit.com/insights/prioritise-itinerary-review-findings) | 0 → 2 | 2 | Review my itinerary |
| [review-travel-itinerary-before-booking](https://www.touraudit.com/insights/review-travel-itinerary-before-booking) | 2 → 3 | 2 | Review my draft trip |
| [what-a-travel-itinerary-review-checks](https://www.touraudit.com/insights/what-a-travel-itinerary-review-checks) | 2 → 3 | 2 | Try an itinerary review |
| [check-hotel-nights-multi-city-itinerary](https://www.touraudit.com/insights/check-hotel-nights-multi-city-itinerary) | 1 → 2 | 3 | Check overnight stays |
| [travel-itinerary-meeting-points](https://www.touraudit.com/insights/travel-itinerary-meeting-points) | 1 → 2 | 2 | Review pickup details |

## Reproduction and follow-up

Start from main `27ce28f762da7ae6c08b4ae52ea3f96e4142fcd4`. Apply these PR changes in order in a disposable checkout using the shared base for three-way merges. Overlapping article files combined cleanly.

- #26 at `1bf1f021a8bf826f616c29f271a9f588311b1818`
- #27 at `ae3396a964cc1fe7deb7f0f8501fe073f59f0fb0`
- #30 at `10316df84250999770de4c0735c1ff4ba348c6af`
- #31 at `cc09ea6b4f702e4147b1dd56ff4e475a3bd3a54e`
- #32 at `a447cc4f1ab9d44e147c47ebb72c5c4ef2f8253c`
- #33 at `af7823290bdc8cd978e69b6159a749bf55f5a935`

Run `npm run build`, `npm run lint` and `npx tsc --noEmit` from TripAudit-Vercel-Website. All passed. Start the production build locally and run `node scripts/check-structured-data.mjs 4476` with the server on port 4476. For the additional checks, compare sitemap pages with main and the individual candidate outputs using the criteria above. Repeat if the base, heads or publication set changes.

After release approval, verify the actual deployment and record its date. Compare the first 28 complete days after publication against the preceding 28 complete days, excluding release day. For example, a 20 December 2026 release would mean reviewing 21 December–17 January on 18 January 2027 against 22 November–19 December. Shift these dates to the actual release. Compare Search Console impressions and clicks by guide, GA4 AI referrals and the same PRENCH question set. No visibility or conversion lift is inferred from these tests.
