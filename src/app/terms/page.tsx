import type { Metadata } from "next";
import { bookingPolicy } from "@/data/content";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description: "Starter terms for requesting a Beruwala fisherman experience. Have them legally reviewed before launch.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms"
        title="Starter terms for booking requests."
        description="Not legal advice. Review before public launch. We do not invent country-specific statutes here."
      />
      <section className="section-pad">
        <div className="container-page max-w-2xl space-y-4 text-ink leading-7">
          <p>
            Submitting a form is a request only. It does not create a confirmed reservation or a
            guaranteed fishing result.
          </p>
          <ul className="space-y-2">
            {bookingPolicy.map((item) => (
              <li key={item}>– {item}</li>
            ))}
          </ul>
          <p>
            Boat time is subject to weather, sea conditions, and the skipper’s judgement. Life
            jackets and crew instructions must be followed.
          </p>
          <p>
            {/* TODO: owner legal review before production launch */}
            Add operator identity, governing law, and cancellation figures only after they are
            decided and reviewed.
          </p>
        </div>
      </section>
    </>
  );
}
