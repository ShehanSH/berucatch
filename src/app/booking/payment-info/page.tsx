import type { Metadata } from "next";
import { paymentSteps } from "@/data/content";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ButtonLink";
import { pageMetadata } from "@/lib/seo";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Advance Payment Information",
  description:
    "After we confirm availability, we send bank transfer details privately via WhatsApp or email. Bank details are not published on this website.",
  path: "/booking/payment-info",
});

export default function PaymentInfoPage() {
  return (
    <>
      <PageHero
        eyebrow="Payment"
        title="Bank details are sent privately — never listed here."
        description="After we confirm availability, we will send you our bank transfer details via WhatsApp or email."
      />
      <section className="section-pad">
        <div className="container-page max-w-2xl">
          <ol className="space-y-4">
            {paymentSteps.map((step, index) => (
              <li key={step} className="flex gap-4 rounded-3xl bg-cream p-4">
                <span className="font-display text-2xl text-sunset">{index + 1}</span>
                <span className="pt-1 text-ocean-deep">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-ink">
            An advance payment is required to secure your booking. The remaining balance can be
            paid after the experience. Please send the receipt via WhatsApp after you transfer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/booking">Request a booking</ButtonLink>
            <ButtonLink href={whatsappUrl(generalEnquiryMessage())} variant="whatsapp" external>
              WhatsApp us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
