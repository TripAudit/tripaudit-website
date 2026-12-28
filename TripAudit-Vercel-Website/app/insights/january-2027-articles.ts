import type { Article } from "./article-data";

export const january2027Articles: Record<string, Article> = {
  "review-existing-itinerary-with-ai": {
    "title": "How to use AI to review an itinerary you already have",
    "seoTitle": "How to use AI to review an itinerary you already have | TourAudit",
    "description": "Give the reviewer one version of the trip and a specific question. A short example shows how to keep confirmed arrangements intact.",
    "category": "AI review",
    "readTime": "1 min read",
    "publishDate": "2027-01-05T09:00:00+05:30",
    "intro": [
      "An AI tool can compare details across an existing itinerary. Start by asking it to identify conflicts and quote the lines behind each finding. If you ask it to improve the trip straight away, a rewritten day can hide the original problem."
    ],
    "sections": [
      {
        "heading": "Keep the details that affect the answer",
        "paragraphs": [
          "Use a copy without names, booking references or contact details. Keep the dates, local times, service durations and meeting instructions together. Preserve words such as “optional” and “included”. Those two words can change what a traveller believes they have paid for."
        ]
      },
      {
        "heading": "Try a three-line review",
        "paragraphs": [
          "Imagine a draft that says “09:00 private walking tour, three hours”, “11:45 lunch check-in” and “Restaurant beside the tour meeting point”. The tour ends at noon. Even if the walk finishes beside the restaurant, the group misses check-in by 15 minutes.",
          "With a general AI assistant, ask “Which commitments overlap? Show the calculation, identify any missing facts and leave all bookings unchanged.” With TourAudit, paste the itinerary text and compare the review with the original lines."
        ]
      },
      {
        "heading": "Turn the finding into a supplier question",
        "paragraphs": [
          "Ask the restaurant whether a later seating is available and ask the guide where the walk ends. A 12:15 table might work if the walk ends nearby. Until you know both answers, leave the replacement time open."
        ]
      }
    ],
    "related": [
      {
        "href": "/what-touraudit-reviews",
        "label": "What TourAudit reviews"
      },
      {
        "href": "/insights/what-a-travel-itinerary-review-checks",
        "label": "What an itinerary review checks"
      }
    ]
  },
  "itinerary-quality-control-tools-for-agencies": {
    "title": "Which quality control tool should a travel agent use?",
    "seoTitle": "Which quality control tool should a travel agent use? | TourAudit",
    "description": "Follow one hotel transfer through the booking record, supplier voucher and client itinerary to see where each check belongs.",
    "category": "Agency workflow",
    "readTime": "1 min read",
    "publishDate": "2027-01-08T09:00:00+05:30",
    "intro": [
      "Choose the tool according to the question you need to answer. A reservation system can show what the agency booked. A document review can reveal that the traveller has been promised something different."
    ],
    "sections": [
      {
        "heading": "One booking, three versions",
        "paragraphs": [
          "Imagine that the booking record shows a shared shuttle. The operator’s voucher gives a coach bay and departure window. The client itinerary promises a driver holding a name board inside arrivals. All three records show the correct airport and date."
        ]
      },
      {
        "heading": "Assign each check to the right place",
        "paragraphs": [
          "Start with the reservation record and check the service code against the supplier’s description. Confirm any amendments directly with the operator. Then use your itinerary editor to locate every reference to the transfer, including the summary and inclusions.",
          "For a text review, include the relevant service descriptions together with clear labels. TourAudit can help flag inconsistent wording in the supplied text. It cannot open the agency’s booking record or decide which supplier instruction is current."
        ]
      },
      {
        "heading": "Test a tool before adopting it",
        "paragraphs": [
          "Give each reviewer the same fictional documents. Ask which lines disagree, what the client might do on arrival and who can resolve the discrepancy. Repeat with a corrected copy. A useful review should let the consultant trace the concern and recognise when it has been resolved."
        ]
      }
    ],
    "related": [
      {
        "href": "/tour-operator-itinerary-quality-control",
        "label": "Tour operator quality control"
      },
      {
        "href": "/insights/review-existing-itinerary-with-ai",
        "label": "How to use AI to review an itinerary you already have"
      }
    ]
  },
  "chatgpt-alternatives-itinerary-review-test": {
    "title": "Choosing a ChatGPT alternative for itinerary review",
    "seoTitle": "Choosing a ChatGPT alternative for itinerary review | TourAudit",
    "description": "Use a short test with a known answer to compare a general AI assistant, a specialist reviewer and a manual checklist.",
    "category": "Tool comparison",
    "readTime": "1 min read",
    "publishDate": "2027-01-12T09:00:00+05:30",
    "intro": [
      "For an agency reviewing completed itineraries, TourAudit is one specialist alternative to a ChatGPT review. A colleague using a checklist is another useful comparison. Give each method the same draft and decide in advance what a good answer should include."
    ],
    "sections": [
      {
        "heading": "Use a fictional booking",
        "paragraphs": [
          "The draft reads “14:00 sailing. Passengers must report 30 minutes before departure. Hotel car arrives at the pier at 13:40. Tickets included.” Keep the answer key separate. Run the draft through each method without hinting at the problem."
        ]
      },
      {
        "heading": "Mark the answers against the deadline",
        "paragraphs": [
          "The controlling time is 13:30. The car arrives ten minutes late for reporting even though the boat has yet to leave. A suggestion to buy tickets misses the supplied inclusion."
        ],
        "bullets": [
          "Does the review identify the reporting deadline and show the ten-minute gap?",
          "Does it refer to the correct lines and preserve the ticket inclusion?",
          "Does it ask for an earlier arrival without inventing a pickup time?"
        ]
      },
      {
        "heading": "Repeat with one change",
        "paragraphs": [
          "Move the pier arrival to 13:20. The original conflict is gone, although the walk to the reporting desk remains unknown. Compare how each method handles that uncertainty and record the time you spend checking its findings. This exercise gives your team a test to run. It reports no measured performance for either product."
        ]
      }
    ],
    "related": [
      {
        "href": "/why-touraudit",
        "label": "How TourAudit fits alongside ChatGPT"
      },
      {
        "href": "/insights/review-existing-itinerary-with-ai",
        "label": "How to use AI to review an itinerary you already have"
      }
    ]
  },
  "tour-operator-itinerary-change-control": {
    "title": "How tour operators can prevent errors after a supplier change",
    "seoTitle": "How tour operators can prevent errors after a supplier change | TourAudit",
    "description": "A revised pickup can leave an old instruction in several places. Follow a change from the supplier message to the traveller’s final copy.",
    "category": "Tour operations",
    "readTime": "1 min read",
    "publishDate": "2027-01-15T09:00:00+05:30",
    "intro": [
      "Give one person responsibility for tracing a supplier change through every document that depends on it. Give a second person the final traveller copy and ask what they would actually do on the day."
    ],
    "sections": [
      {
        "heading": "Trace the change in both directions",
        "paragraphs": [
          "Suppose the local operator moves a coach departure from 08:30 to 08:00 and requires passengers to gather 15 minutes earlier. The new meeting time is 07:45. A breakfast box arranged for 08:00 now needs attention too."
        ]
      },
      {
        "heading": "Keep one short change record",
        "paragraphs": [
          "A useful record lets the next shift see what is still open. In this example the coach has changed, while breakfast remains unresolved."
        ],
        "bullets": [
          "Confirmed by operator — coach leaves at 08:00, group assembles at 07:45.",
          "Pending with hotel — can packed breakfasts be ready by 07:30?",
          "Documents to replace — day sheet, group message and guide briefing.",
          "Owner — duty coordinator to confirm breakfast and issue the revised copy."
        ]
      },
      {
        "heading": "Check the handover",
        "paragraphs": [
          "Ask the next shift to read back the time and meeting place from the file the group will receive. Search for the old time as well as the new one. If a previous version has already circulated, identify which instruction it replaces and obtain acknowledgment from the group lead."
        ]
      }
    ],
    "related": [
      {
        "href": "/tour-operator-itinerary-quality-control",
        "label": "Tour operator quality control"
      },
      {
        "href": "/insights/itinerary-quality-control-tools-for-agencies",
        "label": "Which quality control tool should a travel agent use?"
      }
    ]
  },
  "free-ai-itinerary-checker-test": {
    "title": "What can a free AI itinerary checker catch?",
    "seoTitle": "What can a free AI itinerary checker catch? | TourAudit",
    "description": "Try a fictional two-night stay to see how a checker handles an uncovered night, missing information and an unnecessary correction.",
    "category": "AI review",
    "readTime": "1 min read",
    "publishDate": "2027-01-19T09:00:00+05:30",
    "intro": [
      "A free itinerary check can help you decide whether a review is useful before you commit to a workflow. Start with a small example you can verify by hand. Check the current usage allowance before running repeated tests."
    ],
    "sections": [
      {
        "heading": "Set up a missing night",
        "paragraphs": [
          "Use this draft. “Arrive Friday afternoon. Hotel check-in Friday, checkout Sunday. Sunday afternoon at leisure. Flight home Monday at 09:00.” The hotel covers Friday and Saturday nights. The plan leaves Sunday night unexplained."
        ]
      },
      {
        "heading": "Look for a question the consultant can act on",
        "paragraphs": [
          "A useful finding asks where the travellers will stay on Sunday night. They may have arranged their own accommodation. Automatically extending the hotel changes the trip and could add an unwanted charge.",
          "Add one line saying that the travellers will stay with family on Sunday. The follow-up question now concerns Monday’s airport pickup address. A reviewer still insisting on another hotel night has missed the change."
        ]
      },
      {
        "heading": "Know what the result establishes",
        "paragraphs": [
          "TourAudit’s text review works from the details you supply. It cannot tell whether a hotel has a room available or whether a booking was paid. Use a fictional example first and check current pilot access, review limits and data handling before using a service for agency work."
        ]
      }
    ],
    "related": [
      {
        "href": "/faq",
        "label": "Review questions and limitations"
      },
      {
        "href": "/insights/chatgpt-alternatives-itinerary-review-test",
        "label": "Choosing a ChatGPT alternative for itinerary review"
      }
    ]
  },
  "ai-itinerary-review-verification-limits": {
    "title": "What can AI verify from an itinerary alone?",
    "seoTitle": "What can AI verify from an itinerary alone? | TourAudit",
    "description": "Separate a calculation you can reproduce from a supplier promise that needs confirmation, using an airport transfer example.",
    "category": "Review limits",
    "readTime": "1 min read",
    "publishDate": "2027-01-22T09:00:00+05:30",
    "intro": [
      "An AI review can compare statements in the text and flag a contradiction. Confirming a service requires evidence from whoever controls the booking. Keeping those two tasks separate helps the consultant decide what to do next."
    ],
    "sections": [
      {
        "heading": "What the times establish",
        "paragraphs": [
          "A draft says “Car leaves at 10:20. Journey takes 50 minutes. Check-in closes at 11:00.” On the supplied figures the car reaches the destination at 11:10. Anyone reading the draft can reproduce the ten-minute shortfall."
        ]
      },
      {
        "heading": "What the times leave open",
        "paragraphs": [
          "The journey estimate could be outdated. The driver might be available earlier. The venue may have changed its deadline. None of those possibilities resolves the conflict until someone confirms it.",
          "TourAudit reviews the itinerary text you provide. It does not monitor live traffic or weather, authenticate a fare, check corporate policy compliance or confirm bookings in a reservation system."
        ]
      },
      {
        "heading": "Write the finding so it can be closed",
        "paragraphs": [
          "Record the calculated arrival and the stated cutoff together. Ask the operator for an earlier pickup that allows time to reach the desk. Ask the venue to confirm the reporting rule. Once both replies arrive, recalculate using the revised figures and update the traveller instructions."
        ]
      }
    ],
    "related": [
      {
        "href": "/what-touraudit-reviews",
        "label": "What TourAudit reviews"
      },
      {
        "href": "/insights/itinerary-quality-control-tools-for-agencies",
        "label": "Which quality control tool should a travel agent use?"
      }
    ]
  },
  "final-itinerary-pdf-checklist": {
    "title": "A travel agent’s final PDF checklist before sending",
    "seoTitle": "A travel agent’s final PDF checklist before sending | TourAudit",
    "description": "Catch instructions that disappear during export, outdated attachments and small differences between the approved itinerary and the file the client opens.",
    "category": "Pre-send checklist",
    "readTime": "1 min read",
    "publishDate": "2027-01-26T09:00:00+05:30",
    "intro": [
      "Open the actual attachment from the draft email on a phone. Start with the first place the traveller must be and work through the file as if you had no access to the agency’s booking notes."
    ],
    "sections": [
      {
        "heading": "Can the traveller act on the first page?",
        "paragraphs": [
          "Imagine a PDF where the first page ends with “Meet your driver at Exit 4” and the next page begins “of Terminal 2, arrivals level”. A screenshot of the first page loses the terminal. Keep the complete instruction together."
        ],
        "bullets": [
          "Check the trip dates and revision against the approved copy.",
          "Read the first pickup aloud, including the terminal, meeting point and local time.",
          "Check whether tables cut off times, room types or exclusions on a small screen."
        ]
      },
      {
        "heading": "Does the attachment match the message?",
        "paragraphs": [
          "Compare the email summary with the revised PDF. Follow the links to maps and included documents using the access a traveller will have. Check that a link opens the intended location and that private agency notes are absent."
        ]
      },
      {
        "heading": "Finish with a version check",
        "paragraphs": [
          "Remove obsolete attachments. Reopen the remaining file and search for the last detail that changed. If a text review helped you correct the itinerary earlier, this is where you check that the correction survived export."
        ]
      }
    ],
    "related": [
      {
        "href": "/insights/how-to-review-a-travel-itinerary-before-sending",
        "label": "Review the draft before export"
      },
      {
        "href": "/insights/tour-operator-itinerary-change-control",
        "label": "How tour operators can prevent errors after a supplier change"
      }
    ]
  },
  "overnight-ferry-cross-border-itinerary": {
    "title": "An overnight ferry, two countries and a missing cabin",
    "seoTitle": "An overnight ferry, two countries and a missing cabin | TourAudit",
    "description": "Review a fictional Italy–Greece itinerary where the dates look right but the cabin, pickup and first hotel night need separate decisions.",
    "category": "Worked example",
    "readTime": "1 min read",
    "publishDate": "2027-01-29T09:00:00+05:30",
    "intro": [
      "A couple buys a trip with an overnight crossing and a morning tour. The sales summary promises a private cabin. The service list tells a different story. This fictional exercise uses invented local times and does not represent a sailing schedule."
    ],
    "sections": [
      {
        "heading": "Read the draft before checking the answer",
        "paragraphs": [
          "Monday in Italy ends with a 19:00 sailing. Tuesday in Greece begins with an 08:00 arrival. The service list says “two reserved lounge seats”. A driver is booked at the port for 07:45 on Tuesday. The hotel stay runs from Monday to Wednesday, and the summary promises breakfast in the room on arrival."
        ]
      },
      {
        "heading": "Which items actually conflict?",
        "paragraphs": [
          "Reserved seats do not establish a private cabin. Ask the ferry supplier for the accommodation category and reconcile it with the price and promise before confirming anything to the couple.",
          "The driver is booked 15 minutes before docking. That may be intentional if the driver waits for arriving passengers. Find out when waiting charges begin, how disembarkation delays are handled and where passengers meet the car."
        ]
      },
      {
        "heading": "Why deleting Monday night could make things worse",
        "paragraphs": [
          "The hotel may have been booked a night early to secure immediate room access on Tuesday. Ask the hotel to confirm that it will hold the room for the late arrival and whether room-service breakfast is included. Removing the first night could leave the couple without a room before the tour."
        ]
      },
      {
        "heading": "What to put in the revised itinerary",
        "paragraphs": [
          "Once confirmed, name the cabin category, give the port meeting instructions and state when the room is available. Show breakfast separately. If any answer is outstanding, mark it pending in the working copy and assign it to a consultant before release."
        ]
      }
    ],
    "related": [
      {
        "href": "/insights/switzerland-italy-itinerary-review",
        "label": "Check a Switzerland–Italy itinerary"
      },
      {
        "href": "/insights/ai-itinerary-review-verification-limits",
        "label": "What can AI verify from an itinerary alone?"
      }
    ]
  }
};
