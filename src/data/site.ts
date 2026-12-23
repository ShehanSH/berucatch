/**
 * Central site configuration.
 *
 * TODO (owner): replace every PLACEHOLDER value before public launch —
 * WhatsApp number, email, social URLs, maps URL, host name, and base URL.
 */

export const siteConfig = {
  name: "Beruwala Fisherman Experience",
  shortName: "Beruwala",
  tagline: "Catch • Cook • Discover Beruwala",
  headline: "Catch. Cook. Discover Beruwala.",
  subheadline: "Experience Sri Lanka through the eyes of a local fisherman.",
  description:
    "Experience authentic Sri Lankan fishing culture in Beruwala. Fish with local fishermen, explore the fish market, enjoy fresh seafood and discover coastal Beruwala.",
  supportingCopy:
    "Fish the waters of Beruwala, meet local fishermen, discover the morning fish market, taste a fresh Sri Lankan seafood meal and experience the coastal life beyond the usual tourist trail.",
  location: "Beruwala, Sri Lanka",
  regionNote:
    "Ideal for guests staying in Beruwala, Bentota, Aluthgama, Kalutara and nearby coastal towns.",
  /** PLACEHOLDER — set your production domain (used for canonical URLs, sitemap, Open Graph). */
  baseUrl: "https://www.beruwalaexperience.com",
  /** PLACEHOLDER — international format without + or spaces. Example: 94771234567 */
  whatsapp: "947XXXXXXXX",
  /** PLACEHOLDER */
  email: "hello@yourdomain.com",
  /** PLACEHOLDER social URLs — replace with real profiles when available. */
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  tiktok: "https://www.tiktok.com/",
  /** PLACEHOLDER — public maps pin for Beruwala (not a private home address). */
  googleMaps: "https://www.google.com/maps/search/?api=1&query=Beruwala%20Sri%20Lanka",
  currency: "USD" as const,
  showLkr: true,
  /** PLACEHOLDER FX — used only to optionally display LKR. Confirm before launch. */
  usdToLkr: 300,
  pricesArePlaceholders: false,
  language: "en",
  defaultOgImage:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
  host: {
    /** PLACEHOLDER */
    name: "Your local host",
    headline: "Your Local Host",
    bio: "This experience is hosted by a local Beruwala resident who grew up around the area and knows the local fishing community, harbour, fish market, boat yards and coastal sights.",
    /** PLACEHOLDER — replace with a real portrait in /public/images/host.jpg */
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80",
    traits: [
      "Local knowledge of Beruwala",
      "English-speaking host",
      "Small groups",
      "Authentic local connections",
      "Personal, unhurried days on the coast",
    ],
  },
  group: {
    minGuests: 2,
    /** Initial design around 2–6 guests. Editable. */
    maxGuests: 6,
    childrenWelcome: true,
    childrenNote:
      "Children may join when the sea and itinerary are suitable. Please share ages when you request a booking so we can advise.",
  },
  booking: {
    advancePaymentNote:
      "An advance payment is required to secure your booking. The remaining balance can be paid after the experience.",
    weatherNote:
      "Fishing trips operate subject to suitable weather and sea conditions. For safety reasons, the itinerary may be changed, postponed or cancelled.",
    dietaryNote:
      "Please tell us about any dietary requirements in advance and we will let you know what can be accommodated.",
  },
  analytics: {
    /** PLACEHOLDER — add IDs only when accounts exist. Do not invent tracking IDs. */
    googleAnalyticsId: "",
    googleSearchConsoleVerification: "",
    metaPixelId: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Experiences" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Experiences" },
  { href: "/booking", label: "Booking" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/booking-process", label: "Booking Process" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
] as const;
