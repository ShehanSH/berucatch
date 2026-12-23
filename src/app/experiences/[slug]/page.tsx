import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { packages, getPackageBySlug, type ItineraryPhase } from "@/data/packages";
import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ButtonLink";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SafetySection } from "@/components/SafetySection";
import { WeatherNote } from "@/components/WeatherNote";
import { pageMetadata } from "@/lib/seo";
import { formatUsd, formatLkr } from "@/lib/utils";
import { packageInterestMessage, whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

function numberedItinerary(itinerary: ItineraryPhase[]) {
  return itinerary.reduce<Array<{ heading?: string; items: Array<ItineraryPhase["items"][number] & { step: number }> }>>(
    (phases, phase) => {
      const start = phases.reduce((count, item) => count + item.items.length, 0);
      return [
        ...phases,
        {
          heading: phase.heading,
          items: phase.items.map((item, index) => ({ ...item, step: start + index + 1 })),
        },
      ];
    },
    [],
  );
}

export function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};
  return pageMetadata({
    title: pkg.name,
    description: pkg.shortDescription,
    path: `/experiences/${pkg.slug}`,
  });
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const lkr = siteConfig.showLkr ? Math.round(pkg.priceUsd * siteConfig.usdToLkr) : null;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: pkg.name,
          description: pkg.longDescription,
          image: pkg.image,
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: pkg.priceUsd,
            availability: "https://schema.org/LimitedAvailability",
            url: `${siteConfig.baseUrl}/experiences/${pkg.slug}`,
          },
        }}
      />
      <article>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Experiences", path: "/experiences" },
            { name: pkg.name, path: `/experiences/${pkg.slug}` },
          ]}
        />
        <div className="relative h-[46vh] min-h-80">
          <Image src={pkg.image} alt={pkg.imageAlt} fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-ocean-deep/45" />
          <div className="absolute bottom-0 left-0 right-0 container-page pb-10 text-white">
            {pkg.badge ? (
              <span className="rounded-full bg-sunset px-3 py-1 text-xs font-semibold">{pkg.badge}</span>
            ) : null}
            <p className="eyebrow mt-3 text-sunset-soft">{pkg.eyebrow}</p>
            <h1 className="font-display mt-3 text-4xl sm:text-6xl">{pkg.name}</h1>
            <p className="mt-2 max-w-2xl text-sand">{pkg.tagline}</p>
            <p className="mt-2 max-w-2xl text-sand/90">{pkg.shortDescription}</p>
          </div>
        </div>

        <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ocean-mid">
              {pkg.journey}
            </p>
            <p className="mt-4 text-lg leading-8 text-ink">{pkg.longDescription}</p>
            <p className="mt-4 text-sm text-ocean-mid">
              {pkg.duration} · Small groups • {pkg.groupSize}
            </p>

            <h2 className="font-display mt-10 text-2xl text-ocean-deep">Experience includes</h2>
            {numberedItinerary(pkg.itinerary).map((phase, phaseIndex) => (
              <div key={phase.heading ?? `phase-${phaseIndex}`} className="mt-6">
                {phase.heading ? (
                  <p className="eyebrow text-sunset">{phase.heading}</p>
                ) : null}
                <ol className="mt-3 space-y-6">
                  {phase.items.map((item) => (
                    <li key={item.title}>
                      <h3 className="font-display text-xl text-ocean-deep">
                        {item.step}. {item.title}
                      </h3>
                      {item.intro ? (
                        <p className="mt-2 text-sm leading-6 text-ink">{item.intro}</p>
                      ) : null}
                      <ul className="mt-2 space-y-1.5 text-sm leading-6 text-ink">
                        {item.points.map((point) => (
                          <li key={point}>– {point}</li>
                        ))}
                      </ul>
                      {item.note ? (
                        <p className="mt-2 text-sm italic leading-6 text-ocean-mid">{item.note}</p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>
            ))}

            <h2 className="font-display mt-10 text-2xl text-ocean-deep">Package includes</h2>
            <ul className="mt-4 space-y-2 text-ink">
              {pkg.inclusions.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
            {pkg.exclusions.length > 0 ? (
              <>
                <h2 className="font-display mt-10 text-2xl text-ocean-deep">This package does not include</h2>
                <ul className="mt-4 space-y-2 text-ink">
                  {pkg.exclusions.map((item) => (
                    <li key={item}>✗ {item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {pkg.disclaimer ? (
              <p className="mt-8 rounded-2xl bg-cream p-4 text-sm leading-6 text-ink ring-1 ring-ocean/10">
                {pkg.disclaimer}
              </p>
            ) : null}
            <div className="mt-8">
              <WeatherNote />
            </div>
          </div>
          <aside className="h-fit rounded-[1.75rem] bg-cream p-6 ring-1 ring-ocean/10">
            <p className="font-display text-4xl text-ocean">{formatUsd(pkg.priceUsd)}</p>
            <p className="text-sm text-ink">per person</p>
            {lkr ? <p className="text-sm text-ink/70">About {formatLkr(lkr)} per person</p> : null}
            {siteConfig.pricesArePlaceholders ? (
              <p className="mt-2 text-xs text-sunset">Placeholder price — confirm in conversation.</p>
            ) : null}
            <p className="mt-4 text-sm text-ink">
              {pkg.duration}
              <br />
              Small groups • {pkg.groupSize}
            </p>
            <div className="mt-6 flex flex-col gap-3">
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
            <p className="mt-4 text-xs leading-5 text-ink/70">
              This is a booking request. Your date is not confirmed until we check availability and
              you complete the advance payment we send privately.
            </p>
          </aside>
        </div>
        <SafetySection compact />
      </article>
    </>
  );
}
