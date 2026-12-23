import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Beruwala Fish Market",
  description:
    "Visit Beruwala’s working fish market with a local host — ice, boats, and the morning catch, as part of a fishing and food day.",
  path: "/beruwala-fish-market",
});

export default function FishMarketPage() {
  return (
    <>
      <PageHero
        eyebrow="The market"
        title="Beruwala fish market at the hour it actually works."
        description="A morning market is loud, wet, and honest. We visit as guests, not as a film crew."
      />
      <section className="section-pad">
        <div className="container-page max-w-2xl space-y-6 leading-7 text-ink">
          <p>
            All three BeruCatch experiences include time at the Beruwala fish market and harbour.
            Catch & Cook and Complete Beruwala then continue out to sea. Exact timing depends on
            tides, landings, and what is happening that morning.
          </p>
          <p>
            Wear shoes you can get wet. Bring curiosity. Photography is welcome when it is
            respectful — we will guide you.
          </p>
          <ButtonLink href="/experiences/catch-and-cook">See Catch & Cook</ButtonLink>
        </div>
      </section>
    </>
  );
}
