"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ocean/10 bg-foam/95 p-3 backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={whatsappUrl(generalEnquiryMessage())}
          onClick={() => track("click_whatsapp", { location: "sticky" })}
          className="rounded-full bg-[#128C7E] px-4 py-3 text-center text-sm font-semibold text-white"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp us
        </a>
        <Link
          href="/booking"
          onClick={() => track("start_booking", { location: "sticky" })}
          className="rounded-full bg-sunset px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Request booking
        </Link>
      </div>
    </div>
  );
}
