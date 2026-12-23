import { faqs } from "@/data/faq";
import { Hero } from "@/components/Hero";
import { WhyThisExperience } from "@/components/WhyThisExperience";
import { HowItWorks } from "@/components/HowItWorks";
import { ExperienceJourney } from "@/components/ExperienceJourney";
import { AboutBeruwala } from "@/components/AboutBeruwala";
import { AboutHost } from "@/components/AboutHost";
import { PackagesPreview } from "@/components/PackagesPreview";
import { Authenticity } from "@/components/Authenticity";
import { Gallery } from "@/components/Gallery";
import { TestimonialSection } from "@/components/TestimonialSection";
import { FAQ } from "@/components/FAQ";
import { TrustSection } from "@/components/TrustSection";
import { SafetySection } from "@/components/SafetySection";
import { ButtonLink } from "@/components/ButtonLink";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/site";
import { packages } from "@/data/packages";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.baseUrl,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Beruwala",
            addressCountry: "LK",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: packages.map((pkg, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Product",
              name: pkg.name,
              description: pkg.shortDescription,
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: pkg.priceUsd,
                availability: "https://schema.org/LimitedAvailability",
                url: `${siteConfig.baseUrl}/experiences/${pkg.slug}`,
              },
            },
          })),
        }}
      />
      <Hero />
      <WhyThisExperience />
      <HowItWorks />
      <ExperienceJourney />
      <AboutBeruwala />
      <AboutHost />
      <PackagesPreview />
      <Authenticity />
      <Gallery />
      <TrustSection />
      <SafetySection />
      <TestimonialSection />
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="font-display mt-3 text-3xl text-ocean-deep">Before you request a date</h2>
            <p className="mt-4 text-ink">
              Fishing is weather-dependent. Booking is a request, then a conversation.
            </p>
            <div className="mt-6">
              <ButtonLink href="/faq" variant="secondary">
                All FAQs
              </ButtonLink>
            </div>
          </div>
          <FAQ items={faqs.slice(0, 6)} />
        </div>
      </section>
    </>
  );
}
