export type AnalyticsEvent =
  | "view_package"
  | "click_whatsapp"
  | "click_email"
  | "start_booking"
  | "submit_booking"
  | "view_contact"
  | "click_phone";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/** Placeholder analytics hook — wire GA / Meta Pixel IDs in siteConfig when ready. */
export function track(event: AnalyticsEvent, props?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...props });
}
