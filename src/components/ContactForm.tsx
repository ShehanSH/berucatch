"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

const inputClass =
  "mt-1 w-full rounded-2xl border border-ocean/15 bg-white px-4 py-3 text-sm outline-none focus:border-ocean";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return sent ? (
    <p className="rounded-3xl bg-cream p-6 text-ocean-deep">
      Thank you. This form is a first contact only — please also write on WhatsApp so we can reply
      quickly. Your reservation is never confirmed from this form alone.
    </p>
  ) : (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        track("view_contact", { action: "submit_contact_form" });
        setSent(true);
      }}
    >
      <label className="block text-sm font-medium">
        Name
        <input required name="name" className={inputClass} />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input required type="email" name="email" className={inputClass} />
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea required name="message" rows={5} className={inputClass} />
      </label>
      <button type="submit" className="rounded-full bg-ocean px-5 py-3 text-sm font-semibold text-white">
        Send message
      </button>
    </form>
  );
}
