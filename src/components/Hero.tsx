import Image from "next/image";
import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ButtonLink";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden text-white">
      <Image
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80"
        alt="Tropical coastline at first light, suggesting Beruwala’s shore"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/55 to-ocean/20" />
      <div className="relative container-page flex min-h-[88vh] flex-col justify-end pb-16 pt-28 md:justify-center md:pb-24">
        <p className="eyebrow text-sand fade-up">Beruwala, Sri Lanka</p>
        <h1 className="font-display mt-4 max-w-3xl text-4xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          {siteConfig.headline}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-sand/95 sm:text-xl">
          {siteConfig.subheadline}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-sand/80 sm:text-base">
          {siteConfig.supportingCopy}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/experiences">Explore experiences</ButtonLink>
          <ButtonLink href={whatsappUrl(generalEnquiryMessage())} variant="whatsapp" external>
            Book on WhatsApp
          </ButtonLink>
          <ButtonLink href="/booking" variant="ghost">
            Request a booking
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
