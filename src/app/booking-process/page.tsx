import type { Metadata } from "next";
import { bookingPolicy, howItWorks, paymentSteps } from "@/data/content";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Booking Process",
  description:
    "How booking requests, availability confirmation, advance payment, and reservation confirmation work for the Beruwala Fisherman Experience.",
  path: "/booking-process",
});

export default function BookingProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Booking process"
        title="A request-based reservation — not instant booking."
        description="We check the boat, the weather window, and your group, then we talk on WhatsApp or email."
      />
      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-ocean-deep">The steps</h2>
            <ol className="mt-6 space-y-4">
              {howItWorks.map((item) => (
                <li key={item.step} className="rounded-3xl bg-cream p-5">
                  <p className="text-xs tracking-[0.18em] text-sunset uppercase">{item.step}</p>
                  <h3 className="mt-1 font-medium text-ocean">{item.title}</h3>
                  <p className="mt-1 text-sm text-ink">{item.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <ButtonLink href="/booking">Send a booking request</ButtonLink>
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl text-ocean-deep">Advance payment path</h2>
            <ol className="mt-6 list-decimal space-y-2 pl-5 text-ink">
              {paymentSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h2 className="font-display mt-10 text-3xl text-ocean-deep">Booking policy</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-ink">
              {bookingPolicy.map((item) => (
                <li key={item}>– {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
