import type { Article } from "./article-data";

export const workedExamples: Record<string, Article> = {
  "arrival-day-museum-check-in": {
    title: "Can the group reach the museum after landing?",
    seoTitle: "Arrival Day Itinerary Review: A Missed Museum Check-in | TourAudit",
    description: "Work back from a museum check-in deadline to test a flight arrival, airport pickup and hotel stop. Compare two possible fixes and a revised client copy.",
    category: "Worked examples",
    readTime: "2 min read",
    intro: [
      "The tour starts at 17:00 and the group can reach the museum at 16:55. They are still ten minutes late. The booking requires everyone to be at the group desk by 16:45.",
      "This is a fictional planning exercise. The times and booking conditions below are assumptions for the exercise. You can repeat the check using just the draft.",
    ],
    sections: [
      {
        heading: "The draft sent for review",
        bullets: [
          "Day 1, 14:30. Flight lands. Meet the driver for a 15:30 departure from the airport.",
          "Allow 45 minutes to the hotel, 20 minutes to leave bags and collect keys, then 20 minutes on foot to the museum group desk.",
          "17:00 guided visit. The group must check in 15 minutes before the visit. Late groups lose their slot.",
          "Day 2. Morning free. Afternoon at leisure.",
        ],
      },
      {
        heading: "Which part of the plan fails?",
        paragraphs: [
          "Start with the promised pickup. Leaving at 15:30 puts the group at the hotel at 16:15. They leave at 16:35 and reach the desk at 16:55. Even if the airport pickup runs exactly on time, the draft misses the 16:45 deadline.",
          "Working backwards gives the same result. The journey and hotel stop take 85 minutes. The group would need to leave the airport by 15:20 just to reach the desk on time.",
        ],
      },
      {
        heading: "Would dropping the hotel check-in solve it?",
        paragraphs: [
          "A five-minute bag drop instead of the full 20-minute stop would put the group at the desk at 16:40. That leaves five minutes. The hotel has yet to confirm group luggage storage, and the flight could arrive late.",
          "I would keep the first evening flexible and request a visit on the free second morning. Before moving a paid booking, check the change fee and replacement slot with the museum. Keep the original reservation until the change is agreed.",
        ],
        link: { href: "/insights/timed-tickets-flexibility-itinerary", label: "Review the conditions attached to timed tickets" },
      },
      {
        heading: "Revised client copy if the museum confirms the change",
        bullets: [
          "Day 1. Meet the driver after arrival and transfer to the hotel. Evening at leisure.",
          "Day 2. Meet in the hotel lobby at 09:00 and leave together. Allow 20 minutes to walk to the museum. Check in at the group desk by 09:45 for the 10:00 visit. Afternoon at leisure.",
        ],
      },
      {
        heading: "What still needs a call?",
        paragraphs: [
          "The revised walk ends at 09:20, leaving 25 minutes before check-in. Confirm the entrance and walking time for this group. Separately, ask the driver where to meet and how long they will wait. The draft alone cannot establish whether an hour from landing to pickup is enough.",
        ],
        link: { href: "/insights/review-arrival-departure-days", label: "Check the rest of the arrival and departure plan" },
      },
    ],
    cta: {
      heading: "Can your group meet the check-in deadline?",
      text: "Paste the draft above or a day from your own itinerary without personal details. Include the reporting time as well as the start time, then compare the findings with your calculation.",
      label: "Review an arrival day",
    },
  },
  "switzerland-italy-itinerary-review": {
    title: "Four days from Switzerland to Italy: which bookings need to change?",
    seoTitle: "Switzerland to Italy: A Four-Day Itinerary Review | TourAudit",
    description: "Trace a missing hotel night and a tight Spiez connection across a four-day plan. See how to revise the pickup without losing the onward transfer in Milan.",
    category: "Worked examples",
    readTime: "3 min read",
    intro: [
      "The plan leaves the group without a listed room on Tuesday night. It also puts the travellers on the platform 25 minutes after their train leaves. Fixing the train alone would leave the hotel problem untouched.",
      "This fictional itinerary uses the ten-minute pickup window from our Spiez example. The days, journey allowances and hotel arrangements below are illustrative. Check real services for the travel date.",
    ],
    sections: [
      {
        heading: "The four-day draft",
        bullets: [
          "Monday, day 1. Arrive in Interlaken. Hotel booked for one night, checkout Tuesday. No other accommodation listed in Switzerland.",
          "Tuesday, day 2. Full day in Interlaken. Return to the same hotel for the night.",
          "Wednesday, day 3. Morning at leisure. Collect bags and leave the Interlaken hotel at 14:00. Allow 25 minutes to Spiez station and 10 minutes to unload and reach the platform. Train leaves at 14:10. A driver meets the booked rail arrival in Milan. One hotel night in Milan.",
          "Thursday, day 4. Check out in Milan and transfer to the airport.",
        ],
      },
      {
        heading: "Count the nights before changing the train",
        paragraphs: [
          "Monday, Tuesday and Wednesday each need a place to sleep. The draft accounts for Monday in Interlaken and Wednesday in Milan. Tuesday’s promised stay conflicts with the Tuesday checkout.",
          "Ask reservations for the voucher covering Tuesday night. A second booking may exist outside the draft. Check before buying another room. If the voucher covers both nights, correct the checkout date in the client copy.",
        ],
        link: { href: "/insights/check-hotel-nights-multi-city-itinerary", label: "Match hotel nights to the travel dates" },
      },
      {
        heading: "Can the group keep the 14:10 departure?",
        paragraphs: [
          "The draft allows ten minutes for a sequence that takes 35. Leaving at 14:00 puts the group on the platform at 14:35. Even a 13:35 pickup would get them there at departure time.",
          "For this exercise, aim to be on the platform 20 minutes early. Work back from 13:50 and request a 13:15 departure from the hotel. That preserves the planned rail service and avoids moving the Milan pickup if the other arrangements hold.",
        ],
        link: { href: "/insights/interlaken-spiez-train-connection-example", label: "See the original Interlaken to Spiez timing problem" },
      },
      {
        heading: "Revised plan once the room and pickup are confirmed",
        bullets: [
          "Monday. Check in at Interlaken for two nights. Checkout is Wednesday.",
          "Tuesday. Return to the Interlaken hotel after the day’s activities.",
          "Wednesday. Check out in the morning and leave bags with the hotel. Collect luggage before the 13:15 pickup. Aim to reach the platform by 13:50 for the 14:10 train. Meet the driver at the agreed Milan arrival point and stay one night.",
          "Thursday. Check out and transfer to the airport at a time to be confirmed.",
        ],
      },
      {
        heading: "If the earlier pickup is unavailable",
        paragraphs: [
          "Before accepting a later train, check ticket restrictions and any onward connections. Give the Milan driver the revised arrival time and agree when waiting charges begin. Confirm late check-in with the hotel if needed.",
          "Verify the rail schedule, station access, road allowance and hotel bag storage independently. The 20-minute margin is a planning choice for this example. The flight time is missing, so the Thursday airport pickup still needs a separate check.",
        ],
        link: { href: "/insights/itinerary-handover-supplier-confirmations", label: "Check the revised plan against supplier confirmations" },
      },
    ],
    cta: {
      heading: "Do the hotel dates and transfers agree?",
      text: "Paste the four-day draft or your own itinerary with personal details removed. Compare the overnight stays and station timings with your booking records.",
      label: "Review a multi-day trip",
    },
  },
};
