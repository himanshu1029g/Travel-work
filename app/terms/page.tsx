import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Booking, fare, payment, waiting and cancellation terms for taxi rides with Sakshi Taxi Service, Ludhiana.",
  path: "/terms/",
});

// PLACEHOLDER legal text
export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms/" updated="December 2026">
      <p>These terms apply to rides booked with {site.name} by website, WhatsApp or phone.</p>
      <h2>Bookings</h2>
      <p>A booking is confirmed only after we reply on WhatsApp or by phone with the fare, car and pickup time.</p>
      <h2>Fares</h2>
      <ul>
        <li>Fares shown on this website are indicative estimates. The confirmed fare is the one we share before the trip.</li>
        <li>Tolls, parking, state entry taxes and permits are extra unless the quote says otherwise.</li>
        <li>Night charges, driver allowance on multi-day trips and waiting charges may apply and are shared in advance.</li>
      </ul>
      <h2>Payment</h2>
      <p>Payment by cash, UPI or bank transfer. An advance may be requested for outstation trips.</p>
      <h2>Cancellations</h2>
      <p>Please inform us as early as possible. Terms for late cancellations are shared with your booking confirmation.</p>
      <h2>Conduct and safety</h2>
      <ul>
        <li>Smoking and alcohol are not allowed in our vehicles.</li>
        <li>The driver may refuse to continue if passengers ask to break traffic rules.</li>
        <li>Passengers are responsible for their belongings; please check the car before leaving.</li>
      </ul>
      <h2>Contact</h2>
      <p>
        {site.phone.display} · {site.email}
      </p>
    </LegalPage>
  );
}
