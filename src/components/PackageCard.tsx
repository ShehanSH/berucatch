import Image from "next/image";
import type { ExperiencePackage } from "@/data/packages";
import { siteConfig } from "@/data/site";
import { formatLkr, formatUsd } from "@/lib/utils";
import { ButtonLink } from "@/components/ButtonLink";
import { packageInterestMessage, whatsappUrl } from "@/lib/whatsapp";

export function PackageCard({
  pkg,
  featured = false,
}: {
  pkg: ExperiencePackage;
  featured?: boolean;
}) {
  const lkr = siteConfig.showLkr ? Math.round(pkg.priceUsd * siteConfig.usdToLkr) : null;

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-foam ${
        featured
          ? "ring-2 ring-sunset/70 shadow-[0_24px_50px_rgba(196,92,62,0.16)] lg:-translate-y-2"
          : pkg.premium
            ? "ring-1 ring-ocean/25 shadow-[0_16px_36px_rgba(7,40,48,0.08)]"
            : "ring-1 ring-ocean/10"
      }`}
    >
      <div className="relative h-52">
        <Image src={pkg.image} alt={pkg.imageAlt} fill className="object-cover" sizes="400px" />
        {pkg.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-sunset px-3 py-1 text-xs font-semibold text-white">
            {pkg.badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{pkg.eyebrow}</p>
        <h3 className="font-display mt-2 text-2xl text-ocean-deep">{pkg.name}</h3>
        <p className="mt-1 text-sm font-medium text-ocean-mid">{pkg.tagline}</p>
        <p className="mt-2 text-sm leading-6 text-ink">{pkg.shortDescription}</p>
        <p className="mt-4 font-display text-3xl text-ocean">
          {formatUsd(pkg.priceUsd)}
          <span className="ml-1 text-sm font-sans font-normal text-ink"> / person</span>
        </p>
        {lkr ? <p className="text-xs text-ink/70">About {formatLkr(lkr)} per person</p> : null}
        {siteConfig.pricesArePlaceholders ? (
          <p className="mt-1 text-xs text-sunset">Placeholder price — confirm when you request a booking.</p>
        ) : null}
        <p className="mt-3 text-xs uppercase tracking-wider text-ocean-mid">
          {pkg.duration}
        </p>
        <p className="mt-1 text-xs uppercase tracking-wider text-ocean-mid">
          Small groups • {pkg.groupSize}
        </p>
        <ul className="mt-4 flex-1 space-y-1.5 text-sm text-ink">
          {pkg.features.slice(0, 6).map((feature) => (
            <li key={feature}>– {feature}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2">
          <ButtonLink href={`/experiences/${pkg.slug}`} variant="secondary">
            View details
          </ButtonLink>
          <ButtonLink href={`/booking?package=${pkg.slug}`} className="text-center leading-snug">
            {pkg.ctaLabel}
          </ButtonLink>
          <ButtonLink
            href={whatsappUrl(packageInterestMessage(pkg.name))}
            variant="whatsapp"
            external
          >
            WhatsApp Us
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
