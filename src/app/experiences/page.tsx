import type { Metadata } from "next";
import { packages } from "@/data/packages";
import { PackageCard } from "@/components/PackageCard";
import { PackageComparison } from "@/components/PackageComparison";
import { PageHero } from "@/components/PageHero";
import { SafetySection } from "@/components/SafetySection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Beruwala Fishing Experiences",
  description:
    "Compare BeruCatch experiences in Beruwala: Fisherman Experience, Catch & Cook, and Complete Beruwala — authentic fishing, local food and coastal life.",
  path: "/experiences",
});

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Catch. Cook. Discover."
        title="BeruCatch Experiences"
        description="Authentic fishing, local food and coastal life. Go beyond the beaches and experience the real fishing life of Beruwala with local hosts. Small groups • 2–6 guests."
      />
      <section className="section-pad">
        <div className="container-page">
          <p className="max-w-2xl text-ink leading-7">
            An authentic Beruwala fishing and coastal experience — not a generic boat tour. Choose
            an onshore introduction, our signature Catch & Cook day at sea, or the full day through
            to a second boat trip to Beruwala Lighthouse island and sunset over the sea.
          </p>
          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} featured={pkg.popular} />
            ))}
          </div>
          <PackageComparison />
        </div>
      </section>
      <SafetySection />
    </>
  );
}
