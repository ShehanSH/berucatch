import { siteConfig } from "@/data/site";

export function mailtoLink(subject: string, body?: string) {
  const params = new URLSearchParams();
  params.set("subject", subject);
  if (body) params.set("body", body);
  return `mailto:${siteConfig.email}?${params.toString()}`;
}

export function bookingMailto(reference?: string) {
  const ref = reference ?? "new request";
  return mailtoLink(
    `Beruwala Fisherman Experience Booking Request - ${ref}`,
    reference
      ? `Hello,\n\nI submitted a booking request. Reference: ${reference}.\n\nThank you.`
      : `Hello,\n\nI would like to request a booking for the Beruwala Fisherman Experience.\n\nThank you.`,
  );
}
