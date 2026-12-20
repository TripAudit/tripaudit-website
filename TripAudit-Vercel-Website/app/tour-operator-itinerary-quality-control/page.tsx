import type { Metadata } from "next";
import Link from "next/link";
import ContentPage from "../components/ContentPage";
import { pilot } from "../product";

const title = "Itinerary Quality Control for Tour Operators | TourAudit";
const description = "Follow a changed group departure from supplier confirmation to the passenger itinerary, driver instructions and guide briefing. See where an AI review can help.";
const canonical = "/tour-operator-itinerary-quality-control";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical },
};

export default function OperatorReviewPage() {
  return (
    <ContentPage
      eyebrow="Tour operations"
      title="How do tour operators prevent itinerary errors?"
      introduction="When a supplier changes a service, give one person responsibility for tracing the change through every document the group will use. Check the revised timings together before issuing the final itinerary."
    >
      <section>
        <h2>A ferry moves forward by 30 minutes</h2>
        <p>Suppose a ferry operator moves a group sailing from 10:00 to 09:30. The group must check in 30 minutes before departure. The passenger itinerary still shows an 08:45 hotel pickup and a 35-minute drive to the port.</p>
        <p>The coach would reach the port at 09:20, twenty minutes after check-in closes at 09:00. Correcting the sailing time alone leaves the group with a connection it cannot make.</p>
      </section>
      <section>
        <h2>What needs to change before departure?</h2>
        <ol>
          <li><strong>Operations.</strong> Confirm the sailing, terminal and group check-in deadline against the revised booking. Record who confirmed the change.</li>
          <li><strong>Transport.</strong> Working back 35 minutes from 09:00 gives 08:25 with no allowance for traffic or the walk to the desk. Agree an earlier pickup with the coach company and check when the driver can start.</li>
          <li><strong>Guest services.</strong> Check whether breakfast and luggage collection still work. Give the guide and passengers the same meeting point and distinguish the assembly time from the coach departure.</li>
          <li><strong>Final handover.</strong> Update the passenger copy, driver instructions and guide briefing. Withdraw the old version and ask each service lead to acknowledge the new times.</li>
        </ol>
      </section>
      <section>
        <h2>What can TourAudit catch?</h2>
        <p>Paste the revised day with the pickup, drive time, check-in requirement and sailing time. TourAudit can flag the timing conflict in that text. If the new sailing appears only in a supplier email, the review cannot see it.</p>
        <p>Your team still needs to confirm availability, journey times and operating conditions with suppliers. TourAudit cannot amend a reservation, notify a driver or verify that everyone received the update.</p>
        <p>Use the <Link href="/insights/itinerary-handover-supplier-confirmations">supplier handover checklist</Link> to compare versions and <Link href="/insights/travel-itinerary-meeting-points">check the meeting instructions</Link> before distribution.</p>
      </section>
      <aside className="principle">
        <h2>Check a revised itinerary</h2>
        <p>Remove passenger names, booking references and sensitive details before pasting the text. {pilot}</p>
        <p><a className="button" href="https://app.touraudit.com/">Review an itinerary</a></p>
      </aside>
    </ContentPage>
  );
}
