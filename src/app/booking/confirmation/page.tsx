"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { bookingMailto } from "@/lib/email";
import { bookingSubmittedMessage, whatsappUrl } from "@/lib/whatsapp";

function ConfirmationInner() {
  const params = useSearchParams();
  const reference = params.get("ref") ?? "BRW-pending";

  return (
    <section className="section-pad">
      <div className="container-page max-w-2xl rounded-[2rem] bg-cream p-8 ring-1 ring-ocean/10 md:p-12">
        <p className="eyebrow">Booking request received</p>
        <h1 className="font-display mt-3 text-4xl text-ocean-deep">Thank you for your booking request.</h1>
        <p className="mt-2 font-mono text-sm text-sunset">Reference: {reference}</p>
        <p className="mt-6 text-lg text-ocean">Your reservation is not confirmed yet.</p>
        <p className="mt-3 leading-7 text-ink">
          Your date is not confirmed yet. We will contact you via WhatsApp or email to confirm
          availability and finalize your reservation. Please contact us on WhatsApp so we can
          confirm availability and provide advance payment instructions.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={whatsappUrl(bookingSubmittedMessage(reference))} variant="whatsapp" external>
            Continue on WhatsApp
          </ButtonLink>
          <ButtonLink href={bookingMailto(reference)} variant="secondary" external>
            Send email
          </ButtonLink>
        </div>
        <p className="mt-8 text-sm text-ink">
          Next: availability confirmation → advance payment by bank transfer → receipt on WhatsApp
          → reservation confirmed. Remaining balance after the experience.
        </p>
        <div className="mt-6">
          <ButtonLink href="/booking/payment-info" variant="ghost" className="!bg-ocean/10 !text-ocean !ring-ocean/20">
            How payment works
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={<div className="container-page py-20">Loading…</div>}>
      <ConfirmationInner />
    </Suspense>
  );
}
