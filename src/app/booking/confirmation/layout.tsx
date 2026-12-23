import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Booking Request Received",
  description:
    "Your Beruwala booking request was received. Your date is not confirmed yet — we will contact you on WhatsApp or email.",
  path: "/booking/confirmation",
});

export default function ConfirmationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
