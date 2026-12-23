import Link from "next/link";
import { footerLinks, siteConfig } from "@/data/site";
import { bookingMailto } from "@/lib/email";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-ocean-deep text-sand">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl text-white">{siteConfig.shortName}</p>
          <p className="mt-2 text-sm tracking-[0.16em] uppercase">{siteConfig.tagline}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-sand/80">
            A locally hosted fishing, food and cultural day on Sri Lanka’s southwest coast.
            Small groups. Manual confirmation. No instant booking.
          </p>
          <p className="mt-4 text-sm">{siteConfig.location}</p>
        </div>

        <div>
          <p className="text-xs tracking-[0.18em] text-sunset-soft uppercase">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-[0.18em] text-sunset-soft uppercase">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={whatsappUrl(generalEnquiryMessage())} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={bookingMailto()} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Instagram
              </a>
            </li>
            <li>
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Facebook
              </a>
            </li>
            <li>
              <a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                TikTok
              </a>
            </li>
            <li>
              <a href={siteConfig.googleMaps} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-sand/60">
        © {new Date().getFullYear()} {siteConfig.name}. Locally hosted in Beruwala.
      </div>
    </footer>
  );
}
