import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Things to Do in Beruwala",
  description:
    "Beruwala is a fishing town on Sri Lanka’s southwest coast — harbour, fish market, boats, and shoreline beyond the usual hotel trail.",
  path: "/things-to-do-in-beruwala",
});

export default function ThingsToDoPage() {
  return (
    <>
      <PageHero
        eyebrow="Beruwala"
        title="Things to do in Beruwala — beyond the hotel gate."
        description="A working harbour, a morning market, wooden boats, and a coastline that still belongs to fishermen as much as to visitors."
      />
      <section className="section-pad">
        <div className="container-page max-w-2xl space-y-6 leading-7 text-ink">
          <p>
            Beruwala sits on Sri Lanka’s southwest shore, near Bentota, Aluthgama and Kalutara.
            Many guests come for beaches. Fewer walk the harbour at first light or see how a
            fishing town actually starts its day.
          </p>
          <p>
            A locally hosted BeruCatch experience is one way in. The Fisherman Experience stays on
            shore at the market, harbour, boat and boat yard. Catch & Cook goes out to sea with
            local fishermen, then a meal. Complete Beruwala continues after the boat yard with a
            boat crossing to Beruwala Lighthouse — separate from the mainland, surrounded by sea —
            for evening views and sunset. We keep historical claims modest on this page until the
            owner adds verified notes.
          </p>
          <p>
            Nearby Bentota is a common base. If you are staying there, a day in Beruwala is still
            close enough to request — pickup details are confirmed privately.
          </p>
          <ButtonLink href="/experiences">See experiences</ButtonLink>
        </div>
      </section>
    </>
  );
}
