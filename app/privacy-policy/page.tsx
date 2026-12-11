import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Sakshi Taxi Service handles your details when you book a cab through this website, WhatsApp or phone.",
  path: "/privacy-policy/",
});

// PLACEHOLDER legal text
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy/" updated="December 2026">
      <p>
        This policy explains what information {site.name} (&ldquo;we&rdquo;) receives when you use this website and how we use it.
      </p>
      <h2>What this website collects</h2>
      <p>
        The booking and enquiry forms on this website do not store or send your details to any server. When you press the button,
        your own WhatsApp app opens with a message prepared on your device. Nothing reaches us until you choose to send that message.
      </p>
      <h2>Information you send us</h2>
      <ul>
        <li>Your name, phone number and trip details, when you message or call us.</li>
        <li>Pickup and drop addresses and flight details, so we can plan your ride.</li>
      </ul>
      <p>We use this only to arrange and complete your trip and to contact you about it. We do not sell your information.</p>
      <h2>Third-party services</h2>
      <p>
        WhatsApp (Meta) and Google Maps have their own privacy policies, which apply when you use them through this website.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about your data: call {site.phone.display} or email {site.email}.
      </p>
    </LegalPage>
  );
}
