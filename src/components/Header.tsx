"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, siteConfig } from "@/data/site";
import { track } from "@/lib/analytics";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ocean-deep/92 text-cream backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="min-w-0 leading-tight">
          <span className="font-display text-lg text-white">Beruwala</span>
          <span className="block truncate text-[10px] tracking-[0.18em] text-sand uppercase">
            Catch · Cook · Discover
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm transition hover:text-white",
                pathname === link.href ? "text-white" : "text-sand/80",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={whatsappUrl(generalEnquiryMessage())}
            onClick={() => track("click_whatsapp", { location: "header" })}
            className="rounded-full bg-[#128C7E] px-4 py-2 text-sm font-semibold text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <Link
            href="/booking"
            onClick={() => track("start_booking", { location: "header" })}
            className="rounded-full bg-sunset px-4 py-2 text-sm font-semibold text-white"
          >
            Request a booking
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col gap-1.5">
            <span className="block h-px w-5 bg-white" />
            <span className="block h-px w-5 bg-white" />
            <span className="block h-px w-4 bg-white" />
          </span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sand"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/booking" className="text-white" onClick={() => setOpen(false)}>
              Request a booking
            </Link>
            <p className="pt-2 text-xs text-sand/70">{siteConfig.location}</p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
