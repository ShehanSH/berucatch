import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How booking requests and contact details are handled for the Beruwala Fisherman Experience.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="How we handle the details you send us."
        description="This is a starter policy for an early-stage site. Have it reviewed before public launch."
      />
      <section className="section-pad">
        <div className="container-page prose-custom max-w-2xl space-y-6 text-ink leading-7">
          <p>
            When you send a booking request or contact form, we collect the information you type:
            name, email, WhatsApp number, country, dates, guest count, hotel, dietary notes, and
            how you heard about us. We use this to organise a possible experience and to reply.
          </p>
          <p>
            We may continue the conversation on WhatsApp and email. Messages on those platforms
            follow those companies’ own terms.
          </p>
          <p>
            Booking data is stored so we can follow up. The current MVP logs requests on the
            server. A database can be connected later. We do not sell your contact details.
          </p>
          <p>
            This website may later use cookies for analytics if Google Analytics or Meta Pixel IDs
            are added in configuration. No tracking IDs are active until the owner adds them.
          </p>
          <p>
            External services can include WhatsApp, email providers, Google Maps, Instagram,
            Facebook, TikTok, and image CDNs used for photographs.
          </p>
          <p>
            Cancellation and refund handling is explained when we confirm a reservation. Exact
            percentages are not published as legal claims on this starter page.
          </p>
          <p>
            {/* TODO: owner legal review before production launch */}
            Replace this page with counsel-reviewed wording for Sri Lanka and your guests’ countries
            before you rely on it.
          </p>
        </div>
      </section>
    </>
  );
}
