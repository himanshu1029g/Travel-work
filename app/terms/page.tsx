import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { telLink } from "@/lib/whatsapp";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Booking, fare, payment, waiting and cancellation terms for taxi rides with Sakshi Taxi Service, Ludhiana.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms/"
      updated="December 2026"
      intro={
        <>
          These terms apply to rides booked with {site.name} through this website, on WhatsApp or by phone.
        </>
      }
      sections={[
        {
          id: "bookings",
          title: "Bookings",
          body: (
            <>
              <p>A booking is confirmed only after we reply on WhatsApp or by phone with the fare, car and pickup time.</p>
            </>
          ),
        },
        {
          id: "fares",
          title: "Fares",
          body: (
            <>
              <ul>
                <li>Fares shown on this website are indicative estimates. The confirmed fare is the one we share before the trip.</li>
                <li>Tolls, parking, state entry taxes and permits are extra unless the quote says otherwise.</li>
                <li>Night charges, driver allowance on multi-day trips and waiting charges may apply and are shared in advance.</li>
              </ul>
            </>
          ),
        },
        {
          id: "payment",
          title: "Payment",
          body: (
            <>
              <p>You can pay by cash, UPI or bank transfer. An advance may be requested for outstation trips.</p>
            </>
          ),
        },
        {
          id: "cancellations",
          title: "Cancellations",
          body: (
            <>
              <p>Please inform us as early as possible. Terms for late cancellations are shared with your booking confirmation.</p>
            </>
          ),
        },
        {
          id: "conduct-and-safety",
          title: "Conduct and safety",
          body: (
            <>
              <ul>
                <li>Smoking and alcohol are not allowed in our vehicles.</li>
                <li>The driver may refuse to continue if passengers ask to break traffic rules.</li>
                <li>Passengers are responsible for their belongings; please check the car before leaving.</li>
              </ul>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <>
              <p className="max-lg:[&_a]:inline-flex max-lg:[&_a]:min-h-11 max-lg:[&_a]:max-w-full max-lg:[&_a]:items-center max-lg:[&_a]:[overflow-wrap:anywhere]">
                <a href={telLink}>{site.phone.display}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
