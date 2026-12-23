import type { Metadata } from "next";
import { faqs } from "@/data/faq";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about fishing, weather, group size, children, packing, and the manual booking and bank-transfer process in Beruwala.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Clear answers before you request a date."
        description="Fishing is not guaranteed. Booking is not instant. Weather can change the plan."
      />
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <FAQ items={faqs} />
        </div>
      </section>
    </>
  );
}
