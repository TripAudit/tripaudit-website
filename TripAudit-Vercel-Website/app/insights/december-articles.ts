import type { Article } from "./article-data";

export const decemberArticles: Record<string, Article> = {
  "review-travel-itinerary-before-booking": {
    "title": "Can You Review My Travel Itinerary Before I Book?",
    "seoTitle": "Can You Review My Travel Itinerary Before I Book? | TourAudit",
    "description": "Learn what a travel itinerary review can check before you book, what details to share, and what to confirm before committing.",
    "category": "Pre-booking review",
    "readTime": "3 min read",
    "publishDate": "2026-12-08T09:00:00+05:30",
    "intro": [
      "Yes. You can review a travel itinerary before booking if you know the route, approximate dates and main activities. The review can show where the plan depends on decisions you still need to make, such as which hotel you choose or how you will reach a timed activity."
    ],
    "sections": [
      {
        "heading": "Is there a free AI itinerary checker?",
        "paragraphs": [
          "Yes. TourAudit offers a free pilot with usage limits. You can paste a draft itinerary without signing in with Google. Remove identifying details first, then check any flagged issues with the relevant supplier before booking."
        ]
      },
      {
        "heading": "What should you share for a draft review?",
        link: { href: "/insights/multi-city-routing-night-allocation", label: "Test your route against the time available in each city" },
        "paragraphs": [
          "Include the proposed cities and nights, any fixed transport and activity times, and details that affect the plan, such as luggage or mobility needs. Remove passport numbers, booking references and other personal details the review does not need."
        ]
      },
      {
        "heading": "How can an undecided hotel affect the plan?",
        "paragraphs": [
          "Suppose your draft has a 09:00 guided tour and two hotel options in different parts of the city. Whether breakfast and the tour fit depends on how long it takes to reach the meeting point and how early the operator asks travellers to arrive.",
          "Ask the operator for its meeting and reporting times. Compare the journey from each hotel at the relevant time of day. If neither gives you enough time, look for a later tour or revisit the hotel shortlist.",
          "For an 08:45 meeting, a 15-minute walk from Hotel A means leaving by 08:30 even with no spare time. A 40-minute journey from Hotel B means leaving by 08:05. If breakfast starts at 08:00 at both hotels, ask about an earlier breakfast or a later tour before choosing a room."
        ]
      },
      {
        "heading": "What should you do with the findings?",
        "paragraphs": [
          "Fix issues you can assess now, such as unnecessary backtracking. Mark details that depend on an unconfirmed booking so the client knows what is still being arranged."
        ],
        "link": {
          "href": "/insights/missing-itinerary-information",
          "label": "See which itinerary details to confirm before sending or booking"
        }
      },
      {
        "heading": "What can the review uncover?",
        "paragraphs": [
          "A draft review can flag likely timing conflicts and missing details so you know which decisions deserve attention first."
        ],
        "link": {
          "href": "/insights/what-a-travel-itinerary-review-checks",
          "label": "See what a travel itinerary review checks"
        }
      }
    ],
    cta: {
      heading: "Still deciding what to book?",
      text: "Try the free TourAudit pilot with your draft dates, route and fixed activities. Leave out personal details and mark any hotels you haven’t chosen yet. Usage limits apply.",
      label: "Review my draft trip",
    }
  },
  "what-a-travel-itinerary-review-checks": {
    "title": "What Does a Travel Itinerary Review Check?",
    "seoTitle": "What Does a Travel Itinerary Review Check? | TourAudit",
    "description": "See what a travel itinerary review checks, with examples of missing hotel nights, tight train connections and unclear airport pickups.",
    "category": "Review fundamentals",
    "readTime": "3 min read",
    "publishDate": "2026-12-11T09:00:00+05:30",
    "intro": [
      "A travel itinerary review checks how the arrangements fit together. It compares dates and nights, considers the time between services and identifies details the traveller or consultant needs to clarify before departure."
    ],
    "sections": [
      {
        "heading": "Which AI tool can review an existing travel itinerary?",
        "paragraphs": [
          "TourAudit is an alternative to ChatGPT for reviewing a travel itinerary. Paste the itinerary text to check for missing details, tight connections and timing conflicts without writing your own review prompt.",
          "AI can flag operational problems visible in the plan, such as a pickup scheduled after a train departs. Confirm current timetables, availability and supplier arrangements independently."
        ]
      },
      {
        "heading": "Does the hotel schedule match the trip?",
        "paragraphs": [
          "If a six-night itinerary lists only five hotel nights, check whether the sixth is spent on an overnight journey. If it is unaccounted for, ask the accommodation supplier to confirm the dates before updating the proposal."
        ],
        "link": {
          "href": "/insights/check-hotel-nights-multi-city-itinerary",
          "label": "Learn how to reconcile hotel nights across multiple cities"
        }
      },
      {
        "heading": "Is there enough time to make the connection?",
        "paragraphs": [
          "A TourAudit benchmark listed a 14:00 pickup in Interlaken and a 14:10 train from Spiez. The ten-minute window had to cover the drive, unloading luggage and reaching the platform. Consider an earlier pickup or a later train and verify arrangements for the actual travel date."
        ],
        "link": {
          "href": "/insights/interlaken-spiez-train-connection-example",
          "label": "Read the worked Interlaken–Spiez connection example"
        }
      },
      {
        "heading": "Would the traveller know where to go?",
        link: { href: "/insights/travel-itinerary-meeting-points", label: "Check what travellers need to know at the meeting point" },
        "paragraphs": [
          "If an itinerary says “airport pickup included,” check that travellers also know where to meet the driver, what sign to look for and whom to contact if the flight is delayed. Ask the transfer supplier for confirmed instructions.",
          "Imagine the itinerary promises a driver in the arrivals hall but the voucher directs guests to a transport desk. Ask the operator which instruction applies. Replace the outdated direction everywhere the traveller will see it, including the arrival summary."
        ]
      },
      {
        "heading": "What should a consultant do with a finding?",
        "paragraphs": [
          "Correct confirmed discrepancies, ask the traveller about missing needs and verify operational details with the relevant supplier. TourAudit’s findings are advisory and the consultant confirms arrangements before sending."
        ],
        "link": {
          "href": "/what-touraudit-reviews",
          "label": "See which itinerary issues TourAudit reviews"
        }
      }
    ],
    cta: {
      heading: "What would a review find in your itinerary?",
      text: "Paste an itinerary with personal details removed. TourAudit can flag missing information and timing conflicts. You decide which findings need action.",
      label: "Try an itinerary review",
    }
  },
  "check-hotel-nights-multi-city-itinerary": {
    "title": "How to Check Hotel Nights in a Multi-City Itinerary",
    "seoTitle": "How to Check Hotel Nights in a Multi-City Itinerary | TourAudit",
    "description": "Learn how to reconcile hotel nights in a multi-city itinerary, account for overnight travel and spot check-in and checkout gaps.",
    "category": "Accommodation checks",
    "readTime": "3 min read",
    "publishDate": "2026-12-15T09:00:00+05:30",
    "intro": [
      "Match each night of the trip to a hotel stay or another overnight arrangement. Then compare the itinerary dates with the supplier’s check-in and checkout dates. At each city change, ask where the traveller sleeps that night."
    ],
    "sections": [
      {
        "heading": "How do you count a night spent in transit?",
        link: { href: "/insights/multi-city-routing-night-allocation", label: "Check how much usable time each overnight stay gives you" },
        "paragraphs": [
          "This illustrative trip has six nights away and five hotel nights. If the proposal promises six hotel nights, check what was agreed with the client before correcting the description."
        ],
        "bullets": [
          "City A: check in 3 June and check out 5 June. Two hotel nights.",
          "Overnight train: depart 5 June and arrive 6 June. One night in transit.",
          "City B: check in 6 June and check out 8 June. Two hotel nights.",
          "City C: check in 8 June and check out 9 June. One hotel night."
        ]
      },
      {
        "heading": "What should you check on the arrival day?",
        "paragraphs": [
          "An overnight train may arrive hours before the next hotel’s check-in. Confirm when the room will be available and whether the hotel can store luggage. If early check-in matters, check whether it can be confirmed and whether it costs extra.",
          "If the train arrives at 07:00 and room access starts at 15:00, the group has eight hours between arrival and check-in. Even with luggage storage, guests may have nowhere to shower before a morning event. Ask the hotel what it can guarantee before promising time to freshen up."
        ]
      },
      {
        "heading": "What should you confirm before sending?",
        "paragraphs": [
          "Compare confirmations with the itinerary one city at a time. Look for gaps, two hotels booked for the same night, and days that assume room access before check-in. Resolve discrepancies with the suppliers and update the trip summary and daily plan together."
        ],
        "link": {
          "href": "/insights/how-to-review-a-travel-itinerary-before-sending",
          "label": "Use the full pre-send itinerary review guide"
        }
      }
    ],
    cta: {
      heading: "Can you account for every night?",
      text: "Include hotel check-in and checkout dates as well as overnight trains or flights. Compare any gaps the review flags with the actual reservations.",
      label: "Check overnight stays",
    }
  },
  "travel-itinerary-meeting-points": {
    "title": "What Should a Travel Itinerary Say About Meeting Points?",
    "seoTitle": "What Should a Travel Itinerary Say About Meeting Points? | TourAudit",
    "description": "Learn what itinerary meeting-point instructions should include, from pickup and reporting times to late arrivals and supplier contacts.",
    "category": "Traveller instructions",
    "readTime": "3 min read",
    "publishDate": "2026-12-18T09:00:00+05:30",
    "intro": [
      "Tell travellers exactly where to meet, when to arrive and how to get there. Distinguish the reporting time from the service start time, state whether pickup is included and provide a day-of-travel contact."
    ],
    "sections": [
      {
        "heading": "Is pickup included, or do travellers make their own way?",
        link: { href: "/insights/private-vs-shared-services", label: "Compare private and shared pickup arrangements" },
        "paragraphs": [
          "For a hotel pickup, confirm which hotel the supplier serves, where the vehicle stops and when travellers should be ready. If travellers make their own way, say so and allow time to reach the meeting point.",
          "For example, a 09:00 tour could require reporting at 08:45. If a transfer reaches the hotel at 08:30, the consultant still needs to account for luggage and the journey to the meeting point."
        ]
      },
      {
        "heading": "What should the client copy include?",
        "paragraphs": [
          "Verify the instructions with the supplier. Mark a pickup point as pending if it has yet to be assigned, and send the confirmed details when available.",
          "Here is a sample instruction. “Meet at the east entrance of [venue and address] by 08:45 for the 09:00 tour. Make your own way there. Look for [operator sign]. If delayed, call [local contact number].” Replace the placeholders with confirmed details before sending."
        ],
        "bullets": [
          "The exact address and an identifiable entrance or pickup bay.",
          "The reporting time and the service start time.",
          "Whether transport is included or travellers arrange their own.",
          "The operator’s name or sign, a day-of-travel contact and confirmed instructions for late arrivals."
        ],
        "link": {
          "href": "/insights/missing-itinerary-information",
          "label": "Check what other details to confirm before sending"
        }
      },
      {
        "heading": "What if the flight arrives late?",
        "paragraphs": [
          "If a schedule change affects a pickup or timed activity, reconfirm the meeting arrangements and tell travellers what to do on arrival."
        ],
        "link": {
          "href": "/insights/review-itinerary-after-flight-time-change",
          "label": "Review the itinerary after a flight time changes"
        }
      }
    ],
    cta: {
      heading: "Will travellers know where to meet?",
      text: "Paste the pickup instructions, reporting times and tour start times. Replace personal phone numbers with placeholders and confirm the final directions with the operator.",
      label: "Review pickup details",
    }
  },
  "hotel-rooming-mismatch-example": {
    "title": "Worked Itinerary Review: When a Hotel and Rooming Plan Don’t Match",
    "seoTitle": "Worked Itinerary Review: When a Hotel and Rooming Plan Don’t Match | TourAudit",
    "description": "Follow an illustrative rooming mismatch and learn what to confirm with the hotel before correcting the client itinerary.",
    "category": "Worked examples",
    "readTime": "3 min read",
    "publishDate": "2026-12-22T09:00:00+05:30",
    "intro": [
      "A rooming mismatch occurs when the client itinerary describes a different setup from the hotel confirmation. Check the room count, the guests assigned to each room and the bedding before describing the arrangement as confirmed."
    ],
    "sections": [
      {
        "heading": "The original rooming plan",
        "paragraphs": [
          "In this illustrative example, four adults are travelling for three nights. The itinerary lists two twin rooms, but the hotel confirmation shows one twin and one double. The stay dates and room count agree. The bedding differs in one room."
        ]
      },
      {
        "heading": "Why the difference matters",
        "paragraphs": [
          "Two travellers expecting separate beds could be assigned a shared bed. Check whether separate beds are essential to them and whether the hotel can confirm a twin room for the dates."
        ]
      },
      {
        "heading": "What should a consultant change or confirm?",
        "paragraphs": [
          "Ask the hotel or booking supplier about availability, price differences and whether the revised setup can be guaranteed in writing. If separate beds are essential and the supplier can only note a preference, look for a room or property that can confirm them.",
          "Update the client itinerary after the supplier confirms the revised arrangement. If the guest preference remains pending, make that clear."
        ],
        "link": {
          "href": "/insights/check-hotel-nights-multi-city-itinerary",
          "label": "Check hotel nights and stay dates separately from room allocation"
        }
      }
    ],
    "cta": "Compare the room details with your confirmations, then review the itinerary for other discrepancies."
  },
  "review-itinerary-after-flight-time-change": {
    "title": "How to Review an Itinerary After a Flight Time Changes",
    "seoTitle": "How to Review an Itinerary After a Flight Time Changes | TourAudit",
    "description": "Learn what to recheck after a flight time changes, including airport pickup, hotel arrival, timed activities and the next day’s plans.",
    "category": "Schedule changes",
    "readTime": "3 min read",
    "publishDate": "2026-12-25T09:00:00+05:30",
    "intro": [
      "Start at the revised landing time and follow the itinerary forward. Recheck the airport pickup, hotel arrival and first fixed activity. If the change creates a late arrival, review the next morning as well."
    ],
    "sections": [
      {
        "heading": "Which arrangements are affected first?",
        "paragraphs": [
          "In this illustrative example, a flight moves from a 14:00 landing to 16:10. The itinerary includes an airport pickup, hotel check-in and a 17:30 museum entry. The revised plan leaves 80 minutes between scheduled landing and museum entry.",
          "That time may need to cover airport formalities, baggage, meeting the driver, the road transfer and travel to the museum. Confirm the operator’s reporting or last-entry time before deciding whether the visit still fits."
        ]
      },
      {
        "heading": "What should you confirm, and with whom?",
        "bullets": [
          "Airline: revised flight number, date, local arrival time and terminal.",
          "Transfer supplier: pickup availability, meeting instructions and waiting conditions.",
          "Hotel: check-in timing, luggage storage and any late-arrival arrangements.",
          "Activity operator: reporting time and whether the ticket can move to another slot or day.",
          "Next morning: whether an early departure or demanding activity still makes sense."
        ],
        "link": {
          "href": "/insights/travel-itinerary-meeting-points",
          "label": "Update the meeting-point instructions after a schedule change"
        }
      },
      {
        "heading": "What should change in the client itinerary?",
        "paragraphs": [
          "First confirm the transfer. Then reassess the museum visit using the confirmed details. If the margin is too tight, move the visit where the ticket conditions allow and send the client an updated plan with clear arrival instructions."
        ],
        "link": {
          "href": "/insights/review-arrival-departure-days",
          "label": "Read the arrival and departure day review guide"
        }
      }
    ],
    "cta": "Updated a flight or transfer? Review the revised itinerary for bookings and activities that may need another look."
  }
};
