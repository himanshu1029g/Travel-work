import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { telLink } from "@/lib/whatsapp";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Sakshi Taxi Service handles your details when you book a cab through this website, WhatsApp or phone.",
  path: "/privacy-policy/",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy/"
      updated="December 2026"
      intro={
        <>
          This policy explains what information {site.name} (&ldquo;we&rdquo;) receives when you use this website and how we use it.
        </>
      }
      sections={[
        {
          id: "what-this-website-collects",
          title: "What this website collects",
          body: (
            <>
              <p>
                The booking and enquiry forms on this website do not store or send your details to any server. When you press the button,
                your own WhatsApp app opens with a message prepared on your device. Nothing reaches us until you choose to send that message.
              </p>
            </>
          ),
        },
        {
          id: "information-you-send-us",
          title: "Information you send us",
          body: (
            <>
              <ul>
                <li>Your name, phone number and trip details, when you message or call us.</li>
                <li>Pickup and drop addresses and flight details, so we can plan your ride.</li>
              </ul>
              <p>We use this only to arrange and complete your trip and to contact you about it. We do not sell your information.</p>
            </>
          ),
        },
        {
          id: "third-party-services",
          title: "Third-party services",
          body: (
            <>
              <p>
                WhatsApp (Meta) and Google Maps have their own privacy policies, which apply when you use them through this website.
              </p>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <>
              <p>
                Questions about your data: call <a href={telLink}>{site.phone.display}</a> or email{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
