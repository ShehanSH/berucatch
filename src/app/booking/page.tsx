import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Booking Request",
  description:
    "Request a Beruwala fisherman experience. Availability is confirmed manually via WhatsApp or email. No instant booking.",
  path: "/booking",
});

type Props = { searchParams: Promise<{ package?: string }> };

export default async function BookingPage({ searchParams }: Props) {
  const { package: packageSlug } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Booking request"
        title="Tell us the day you hope to come."
        description="Your date is not confirmed when you submit this form. We check boats, weather windows, and group size, then reply on WhatsApp or email."
      />
      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_280px]">
          <BookingForm initialPackage={packageSlug} />
          <aside className="h-fit space-y-4 rounded-[1.75rem] bg-ocean p-6 text-sand">
            <h2 className="font-display text-2xl text-white">After you send this</h2>
            <ol className="list-decimal space-y-2 pl-4 text-sm leading-6">
              <li>We review availability.</li>
              <li>We contact you.</li>
              <li>If the day works, we send bank details privately.</li>
              <li>You pay the advance and send the receipt on WhatsApp.</li>
              <li>We confirm the reservation.</li>
            </ol>
            <p className="text-sm">{siteConfig.booking.advancePaymentNote}</p>
            <p className="text-xs text-sand/70">
              Bank account numbers are never published on this website.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
