import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Fishing in Beruwala",
  description:
    "Fishing in Beruwala is a local way of life. Join a small-group day with fishermen — catch is never guaranteed, culture is the point.",
  path: "/fishing-in-beruwala",
});

export default function FishingInBeruwalaPage() {
  return (
    <>
      <PageHero
        eyebrow="Fishing"
        title="Fishing in Beruwala is work, weather, and patience."
        description="This is not a guaranteed catch charter. It is time on a local boat with people who fish these waters."
      />
      <section className="section-pad">
        <div className="container-page max-w-2xl space-y-6 leading-7 text-ink">
          <p>
            Guests sometimes search for a Sri Lanka fishing experience or a fishing tour near
            Bentota. What we offer is smaller: a request-based day with a local host, a skipper,
            and the real limits of the sea.
          </p>
          <p>
            You do not need prior fishing experience. You do need to follow instructions, wear a
            life jacket when asked, and accept that fish may not come.
          </p>
          <p>
            Catch & Cook and Complete Beruwala go into the sea with local fishermen. Freshly caught
            fish is prepared on the boat for guests to taste, then an authentic Sri Lankan rice and
            curry meal is provided. A catch is never guaranteed. The Fisherman Experience stays on
            shore and does not include sea fishing or a seafood meal.
          </p>
          <ButtonLink href="/booking">Request a fishing day</ButtonLink>
        </div>
      </section>
    </>
  );
}
