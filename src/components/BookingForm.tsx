"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { dietaryOptions, hearAboutUsOptions } from "@/data/content";
import { packages } from "@/data/packages";
import { siteConfig } from "@/data/site";
import { track } from "@/lib/analytics";
import { submitBooking } from "@/lib/booking";
import { formatUsd } from "@/lib/utils";
import { WeatherNote } from "@/components/WeatherNote";

const inputClass =
  "mt-1 w-full rounded-2xl border border-ocean/15 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-ocean";

export function BookingForm({ initialPackage }: { initialPackage?: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [packageId, setPackageId] = useState(
    packages.some((item) => item.slug === initialPackage) ? initialPackage! : packages[1].slug,
  );
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [dietary, setDietary] = useState<(typeof dietaryOptions)[number]>("No restrictions");
  const [consent, setConsent] = useState(false);

  const selected = useMemo(
    () => packages.find((item) => item.slug === packageId) ?? packages[1],
    [packageId],
  );

  async function onSubmit(formData: FormData) {
    setError("");
    if (!consent) {
      setError("Please confirm that your request is subject to availability.");
      return;
    }

    const payload = {
      packageId: selected.id,
      packageName: selected.name,
      preferredDate: String(formData.get("preferredDate") ?? ""),
      guests: Number(formData.get("guests") ?? 1),
      fullName: String(formData.get("fullName") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      whatsapp: String(formData.get("whatsapp") ?? "").trim(),
      country: String(formData.get("country") ?? "").trim(),
      hotel: String(formData.get("hotel") ?? "").trim(),
      pickupLocation: String(formData.get("pickupLocation") ?? "").trim(),
      dietary,
      dietaryNotes: String(formData.get("dietaryNotes") ?? "").trim(),
      specialRequests: String(formData.get("specialRequests") ?? "").trim(),
      hearAboutUs: String(formData.get("hearAboutUs") ?? ""),
      message: String(formData.get("message") ?? "").trim(),
    };

    if (!payload.fullName || !payload.email || !payload.whatsapp || !payload.preferredDate) {
      setError("Please complete name, email, WhatsApp number, and preferred date.");
      return;
    }

    if (payload.guests < selected.minGuests || payload.guests > selected.maxGuests) {
      setError(`Please choose between ${selected.minGuests} and ${selected.maxGuests} guests.`);
      return;
    }

    setPending(true);
    try {
      track("submit_booking", { package: selected.slug });
      const result = await submitBooking(payload);
      router.push(`/booking/confirmation?ref=${encodeURIComponent(result.reference)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try WhatsApp.");
    } finally {
      setPending(false);
    }
  }

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().slice(0, 10);

  return (
    <form action={onSubmit} className="space-y-8">
      <WeatherNote />

      <section className="rounded-[1.75rem] bg-cream p-6 ring-1 ring-ocean/10">
        <h2 className="font-display text-2xl text-ocean-deep">Your request</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-ink/60">Package</dt>
            <dd className="font-medium text-ocean">{selected.name}</dd>
          </div>
          <div>
            <dt className="text-ink/60">Date</dt>
            <dd className="font-medium">{date || "Choose a date"}</dd>
          </div>
          <div>
            <dt className="text-ink/60">Guests</dt>
            <dd className="font-medium">{guests}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-ink">
          {formatUsd(selected.priceUsd)} / person
          {guests >= selected.minGuests
            ? ` · ${guests} guests × ${formatUsd(selected.priceUsd)} = ${formatUsd(selected.priceUsd * guests)}`
            : null}
        </p>
        <p className="mt-1 text-xs text-ink/70">
          Total is confirmed when we reply. This is a request — no online payment.
        </p>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="text-sm font-medium">
          Package
          <select
            name="package"
            className={inputClass}
            value={packageId}
            onChange={(event) => {
              const next = event.target.value;
              setPackageId(next);
              const nextPackage = packages.find((item) => item.slug === next);
              if (nextPackage && guests < nextPackage.minGuests) {
                setGuests(nextPackage.minGuests);
              }
              if (nextPackage && guests > nextPackage.maxGuests) {
                setGuests(nextPackage.maxGuests);
              }
            }}
          >
            {packages.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name} — {formatUsd(item.priceUsd)} / person
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Preferred date
          <input
            required
            type="date"
            name="preferredDate"
            min={minDate}
            className={inputClass}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>
        <label className="text-sm font-medium">
          Number of guests
          <input
            required
            type="number"
            name="guests"
            min={selected.minGuests}
            max={selected.maxGuests}
            className={inputClass}
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
          />
        </label>
        <label className="text-sm font-medium">
          Full name
          <input required name="fullName" autoComplete="name" className={inputClass} />
        </label>
        <label className="text-sm font-medium">
          Email
          <input required type="email" name="email" autoComplete="email" className={inputClass} />
        </label>
        <label className="text-sm font-medium">
          WhatsApp number
          <input required name="whatsapp" autoComplete="tel" className={inputClass} placeholder="+44..." />
        </label>
        <label className="text-sm font-medium">
          Country
          <input required name="country" autoComplete="country-name" className={inputClass} />
        </label>
        <label className="text-sm font-medium">
          Hotel / accommodation
          <input name="hotel" className={inputClass} />
        </label>
        <label className="text-sm font-medium md:col-span-2">
          Preferred pickup location
          <input name="pickupLocation" className={inputClass} placeholder="Hotel name or Beruwala meeting point" />
        </label>
        <label className="text-sm font-medium">
          Dietary requirements
          <select
            name="dietary"
            className={inputClass}
            value={dietary}
            onChange={(event) => setDietary(event.target.value as (typeof dietaryOptions)[number])}
          >
            {dietaryOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        {(dietary === "Allergy" || dietary === "Other") && (
          <label className="text-sm font-medium">
            Please tell us more
            <input name="dietaryNotes" className={inputClass} />
          </label>
        )}
        <label className="text-sm font-medium md:col-span-2">
          Special requests
          <textarea name="specialRequests" rows={3} className={inputClass} />
        </label>
        <label className="text-sm font-medium">
          How did you hear about us?
          <select name="hearAboutUs" className={inputClass} defaultValue="Google">
            {hearAboutUsOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium md:col-span-2">
          Message
          <textarea name="message" rows={4} className={inputClass} />
        </label>
      </div>

      <p className="text-sm text-ink">{siteConfig.booking.dietaryNote}</p>
      <p className="text-sm text-ink">{siteConfig.booking.advancePaymentNote}</p>

      <label className="flex items-start gap-3 text-sm text-ink">
        <input
          type="checkbox"
          className="mt-1"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
        />
        I agree that my booking request is subject to availability and confirmation.
      </label>

      {error ? (
        <p role="alert" className="text-sm text-sunset">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-sunset px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send booking request"}
      </button>
    </form>
  );
}
