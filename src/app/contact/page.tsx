import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { pageMetadata } from "@/lib/seo";
import { bookingMailto } from "@/lib/email";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact the Beruwala Fisherman Experience by WhatsApp or email. We are based in Beruwala, Sri Lanka.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Write on WhatsApp. We’ll answer like a person."
        description={`${siteConfig.location}. Exact meeting points are shared after a booking request — we do not publish a private home address.`}
      />
      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <ButtonLink href={whatsappUrl(generalEnquiryMessage())} variant="whatsapp" external>
              WhatsApp us
            </ButtonLink>
            <ButtonLink href={bookingMailto()} variant="secondary" external>
              Email {siteConfig.email}
            </ButtonLink>
            <div className="rounded-[1.75rem] bg-cream p-6 text-sm leading-7 text-ink">
              <p>
                <strong>Location:</strong> {siteConfig.location}
              </p>
              <p>
                <a className="text-ocean underline" href={siteConfig.googleMaps} target="_blank" rel="noopener noreferrer">
                  Open Google Maps
                </a>
              </p>
              <p className="mt-4">
                Instagram · Facebook · TikTok — links in the footer. Replace the placeholder
                profile URLs in <code>src/data/site.ts</code> when accounts are live.
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
