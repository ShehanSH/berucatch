import { packages } from "@/data/packages";
import { PackageCard } from "@/components/PackageCard";
import { PackageComparison } from "@/components/PackageComparison";
import { ButtonLink } from "@/components/ButtonLink";

export function PackagesPreview() {
  return (
    <section className="section-pad bg-cream" id="experiences">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">Catch. Cook. Discover.</p>
            <h2 className="font-display mt-3 text-3xl text-ocean-deep sm:text-4xl">
              BeruCatch Experiences
            </h2>
            <p className="mt-3 text-base font-medium text-ocean-mid">
              Authentic Fishing • Local Food • Coastal Life
            </p>
            <p className="mt-3 text-ink leading-7">
              Go beyond the beaches and experience the real fishing life of Beruwala with local hosts.
            </p>
            <p className="mt-2 text-sm uppercase tracking-wider text-ocean-mid">
              Small Groups • Local Hosts • Authentic Sri Lankan Experiences
            </p>
          </div>
          <ButtonLink href="/experiences" variant="secondary">
            Compare all
          </ButtonLink>
        </div>
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} featured={pkg.popular} />
          ))}
        </div>
        <PackageComparison />
      </div>
    </section>
  );
}
