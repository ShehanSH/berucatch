/**
 * Single source of truth for packages and prices.
 * Do not duplicate prices in components — import from here.
 */

export type PackageId = "fisherman-experience" | "catch-and-cook" | "complete-beruwala";

export type ItineraryItem = {
  title: string;
  intro?: string;
  points: string[];
  note?: string;
};

export type ItineraryPhase = {
  heading?: string;
  items: ItineraryItem[];
};

export type ExperiencePackage = {
  id: PackageId;
  name: string;
  slug: string;
  eyebrow: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  journey: string;
  priceUsd: number;
  duration: string;
  groupSize: string;
  minGuests: number;
  maxGuests: number;
  popular: boolean;
  premium: boolean;
  badge: string | null;
  features: string[];
  inclusions: string[];
  exclusions: string[];
  disclaimer: string | null;
  ctaLabel: string;
  itinerary: ItineraryPhase[];
  image: string;
  imageAlt: string;
};

export const fishingCatchDisclaimer =
  "Fishing catches depend on weather, sea conditions and fishing conditions. We cannot guarantee a catch.";

export const fishingExperienceNote =
  "Fishing is a real local experience, so catches depend on weather, sea conditions and the day's fishing conditions.";

export const packages: ExperiencePackage[] = [
  {
    id: "fisherman-experience",
    name: "Fisherman Experience",
    slug: "fisherman-experience",
    eyebrow: "Discover the fishing life",
    tagline: "Market • Harbour • Boats • Local Stories",
    shortDescription:
      "Discover the people, boats and traditions behind Beruwala's fishing community without going out to sea.",
    longDescription:
      "Discover the people, boats and traditions behind Beruwala's fishing community without going out to sea. This is an onshore Beruwala fishing village experience: the morning fish market, the harbour, a local fishing boat visit, and a traditional boat yard — with time to hear how fishermen actually live and work.",
    journey: "MARKET → HARBOUR → BOAT → FISHERMEN → BOAT YARD",
    priceUsd: 49,
    duration: "Approximately 3–4 hours",
    groupSize: "2–6 guests",
    minGuests: 2,
    maxGuests: 6,
    popular: false,
    premium: false,
    badge: null,
    features: [
      "Morning fish market",
      "Fishing harbour",
      "Local fishing boat visit",
      "Traditional boat yard",
      "Local stories and explanations",
      "Does not go into the sea",
    ],
    inclusions: [
      "English-speaking local guide",
      "Morning fish market visit",
      "Fishing harbour visit",
      "Local fishing boat visit",
      "Boat yard visit",
      "Local stories and explanations",
    ],
    exclusions: ["Going into the sea", "Fishing", "Seafood meal"],
    disclaimer: null,
    ctaLabel: "Request Booking",
    itinerary: [
      {
        items: [
          {
            title: "Morning Fish Market",
            intro:
              "Begin at the Beruwala fish market — a working Sri Lankan fishing village market, not a tourist stall.",
            points: [
              "Visit the Beruwala fish market in the morning.",
              "See the fresh catch arriving from the sea.",
              "Learn how local fishermen sell their catch.",
              "Discover different varieties of Sri Lankan seafood.",
              "Learn about the daily life of the local fishing community.",
            ],
          },
          {
            title: "Local Seafood Introduction",
            points: [
              "Learn about the fresh seafood available at the market.",
              "Learn how different fish and seafood are commonly used in Sri Lankan cooking.",
              "The guide explains how locals identify and choose fresh fish.",
            ],
          },
          {
            title: "Fishing Harbour",
            points: [
              "Walk through the Beruwala fishing harbour.",
              "See local fishing boats and equipment.",
              "Learn how fishermen prepare for fishing trips.",
              "Learn about the daily routine of local fishermen.",
            ],
          },
          {
            title: "Local Fishing Boat Experience",
            intro:
              "Step aboard a local fishing boat while it is in harbour. This package does not go into the sea and does not include fishing.",
            points: [
              "Step aboard a local fishing boat.",
              "Learn about the boat and fishing equipment.",
              "Learn what everyday life is like for fishermen.",
              "Learn about longer fishing trips and the challenges of life at sea.",
            ],
            note: "This is a boat visit on shore. There is no sea trip and no fishing activity in this package.",
          },
          {
            title: "Traditional Boat Yard",
            points: [
              "Visit a local boat-building and repair yard.",
              "See how fishing boats are built and repaired.",
              "Learn about the craftsmanship behind Sri Lankan fishing boats.",
            ],
          },
        ],
      },
    ],
    image:
      "https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Fresh catch at a working morning fish market",
  },
  {
    id: "catch-and-cook",
    name: "Catch & Cook",
    slug: "catch-and-cook",
    eyebrow: "Our signature experience",
    tagline: "Market • Fishermen • Catch • Cook • Eat",
    shortDescription:
      "Spend a day with local fishermen and experience the journey of seafood from the sea to your plate.",
    longDescription:
      "Spend a day with local fishermen and experience the journey of seafood from the sea to your plate. Catch & Cook is BeruCatch's signature Beruwala fishing experience: market, harbour, a real trip out to sea, freshly prepared seafood tasted on the boat, and an authentic Sri Lankan rice and curry meal — then a traditional boat yard.",
    journey: "MARKET → HARBOUR → FISHERMEN → BOAT → SEA → CATCH → COOK → EAT → BOAT YARD",
    priceUsd: 79,
    duration: "Approximately 6–7 hours",
    groupSize: "2–6 guests",
    minGuests: 2,
    maxGuests: 6,
    popular: true,
    premium: false,
    badge: "Most Popular",
    features: [
      "Beruwala morning fish market",
      "Go into the sea with local fishermen",
      "Sea fishing experience",
      "Fresh seafood prepared on the boat",
      "Sri Lankan rice & curry",
      "Traditional boat yard",
    ],
    inclusions: [
      "English-speaking local guide",
      "Beruwala morning fish market",
      "Fishing harbour experience",
      "Local fishing boat",
      "Sea fishing experience",
      "Fishing equipment",
      "Morning Sri Lankan snack",
      "Fresh fish caught during the experience, subject to fishing conditions",
      "Fresh seafood prepared and cooked on the boat",
      "Authentic Sri Lankan rice & curry meal",
      "Local boat yard visit",
    ],
    exclusions: [],
    disclaimer: fishingCatchDisclaimer,
    ctaLabel: "Book the Signature Experience",
    itinerary: [
      {
        items: [
          {
            title: "Morning Fish Market",
            intro: "Start the experience at the Beruwala fish market in the morning.",
            points: [
              "Explore the morning fish market.",
              "See the fresh catch arriving.",
              "Learn how the fishing market works and where the seafood comes from.",
              "Learn about different types of local fish and seafood.",
              "Learn how fishermen sell their catch and how local people select fresh fish.",
            ],
          },
          {
            title: "Morning Sri Lankan Snack",
            intro: "A simple authentic Sri Lankan morning snack is included before heading out to sea.",
            points: ["Enjoy a local snack before the boat trip."],
          },
          {
            title: "Fishing Harbour",
            intro: "Explore the harbour and meet local fishermen.",
            points: [
              "See fishing boats and fishing equipment.",
              "Learn about daily routines and fishermen's lifestyle.",
              "Hear what it is like to spend time at sea.",
            ],
          },
          {
            title: "Prepare for the Sea",
            intro: "Board the local fishing boat. The skipper and local crew explain the day ahead.",
            points: [
              "Learn about the boat and fishing equipment.",
              "Hear safety and basic instructions.",
              "Understand how the fishing trip works.",
            ],
          },
          {
            title: "Real Sea Fishing Experience",
            intro:
              "Guests go into the sea with local fishermen — a real Beruwala fishing experience on the open sea, not a staged shore activity.",
            points: [
              "Experience life on a fishing boat.",
              "Try your hand at catching fresh fish.",
              "Learn about local fishing methods.",
              "Experience the open sea.",
              "Work alongside the fishing crew.",
            ],
            note: fishingExperienceNote,
          },
          {
            title: "Fresh Catch & Cook on the Boat",
            intro:
              "After fishing, freshly caught fish is prepared and cooked on the boat. Guests taste the freshly prepared seafood while still on the boat.",
            points: [
              "Taste freshly prepared seafood on the boat.",
              "Enjoy the catch as part of a working fishing day, subject to conditions.",
            ],
            note: "Guests receive and taste the freshly prepared seafood. This is not a cooking class, and guests do not take part in cooking.",
          },
          {
            title: "Authentic Sri Lankan Rice & Curry",
            intro: "An authentic Sri Lankan rice and curry meal is provided during the experience.",
            points: ["Sit down to a traditional Sri Lankan rice and curry meal."],
          },
          {
            title: "Traditional Boat Yard",
            intro: "After lunch, return to shore and visit a local boat yard.",
            points: [
              "See how fishing boats are manufactured.",
              "Learn how boats are repaired and maintained.",
              "Learn about local craftsmanship and boat-building traditions.",
            ],
          },
        ],
      },
    ],
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Local fishing boats on the water in Sri Lanka",
  },
  {
    id: "complete-beruwala",
    name: "Complete Beruwala",
    slug: "complete-beruwala",
    eyebrow: "Our premium experience",
    tagline: "Market • Catch • Cook • Lighthouse Island • Sunset",
    shortDescription:
      "Experience the fishing life, food and coastline of Beruwala from morning to sunset.",
    longDescription:
      "Experience the fishing life, food and coastline of Beruwala from morning to sunset. Complete Beruwala includes everything in Catch & Cook. After lunch and the traditional boat yard, you return to the seaside, board a boat again, and cross the water to Beruwala Lighthouse. The lighthouse stands apart from the mainland, surrounded by sea — a quiet, beautiful place to spend the evening and watch the sunset.",
    journey:
      "MARKET → HARBOUR → FISHERMEN → BOAT → SEA → CATCH → COOK → EAT → BOAT YARD → BOAT TO LIGHTHOUSE → SUNSET",
    priceUsd: 119,
    duration: "Full day · lighthouse 3–4 hours after lunch",
    groupSize: "2–6 guests",
    minGuests: 2,
    maxGuests: 6,
    popular: false,
    premium: true,
    badge: "Premium",
    features: [
      "Everything in Catch & Cook Package",
      "Traditional boat yard",
      "Second boat trip to the lighthouse",
      "Beruwala Lighthouse island (surrounded by sea)",
      "3–4 hour evening lighthouse visit",
      "Sunset at the lighthouse",
    ],
    inclusions: [
      "Everything in Catch & Cook",
      "Morning fish market",
      "Fishing harbour",
      "Local fishing boat",
      "Sea fishing experience",
      "Fishing equipment",
      "Morning Sri Lankan snack",
      "Fresh catch, subject to fishing conditions",
      "Fresh seafood prepared and cooked on the boat",
      "Authentic Sri Lankan rice & curry",
      "Traditional boat yard visit",
      "Return boat trip to Beruwala Lighthouse",
      "Beruwala Lighthouse island visit — the lighthouse stands apart from the mainland, surrounded by sea",
      "About 3–4 hours at the lighthouse in the evening",
      "Evening views and sunset at the lighthouse",
      "English-speaking local guide",
    ],
    exclusions: [],
    disclaimer: fishingCatchDisclaimer,
    ctaLabel: "Book the Complete Beruwala Experience",
    itinerary: [
      {
        heading: "Morning",
        items: [
          {
            title: "Beruwala Fish Market",
            points: [
              "Morning fish market experience.",
              "See the fresh catch and local seafood.",
              "Watch fishermen and market activity.",
              "Hear an explanation of the local fishing trade.",
            ],
          },
          {
            title: "Morning Sri Lankan Snack",
            points: ["An authentic local snack before the sea trip."],
          },
          {
            title: "Fishing Harbour",
            points: [
              "Harbour exploration with fishermen, boats and fishing equipment.",
              "Local stories about working life on this coast.",
            ],
          },
          {
            title: "Local Fishing Boat",
            points: [
              "Learn about the boat and fishermen's lifestyle.",
              "Prepare for the sea with the local crew.",
            ],
          },
        ],
      },
      {
        heading: "Sea experience",
        items: [
          {
            title: "Real Sea Fishing",
            intro: "Go into the sea with local fishermen.",
            points: [
              "Try fishing alongside the crew.",
              "Learn local fishing methods.",
              "Experience life on the fishing boat out at sea.",
            ],
            note: fishingExperienceNote,
          },
          {
            title: "Fresh Catch & Cook",
            points: [
              "Freshly caught fish is prepared and cooked on the boat.",
              "Guests taste the freshly prepared seafood.",
            ],
            note: "Guests taste the seafood. They do not take part in cooking.",
          },
          {
            title: "Authentic Sri Lankan Rice & Curry",
            points: ["A traditional Sri Lankan rice and curry meal during the experience."],
          },
        ],
      },
      {
        heading: "Afternoon",
        items: [
          {
            title: "Traditional Boat Yard",
            intro:
              "After lunch, return to shore and visit a local boat yard. Then we go back to the seaside for the lighthouse boat crossing.",
            points: [
              "See how local fishing boats are manufactured.",
              "Learn about boat building, repairs and maintenance.",
              "Learn about local craftsmanship.",
            ],
          },
        ],
      },
      {
        heading: "Evening — lighthouse island",
        items: [
          {
            title: "Boat to Beruwala Lighthouse",
            intro:
              "After the boat yard, return to the seaside and board a boat again. Beruwala Lighthouse is separate from the mainland, with sea around it, so the only way there is by boat.",
            points: [
              "Return to the harbour after the boat yard visit.",
              "Board a local boat for the crossing to the lighthouse.",
              "Approach the lighthouse from the water, with open sea around it.",
              "This evening lighthouse visit lasts about 3–4 hours.",
            ],
          },
          {
            title: "Evening at the Lighthouse & Sunset",
            intro:
              "Spend the late afternoon and evening at Beruwala Lighthouse — a beautiful, quiet place in the sea, made for slow views and photographs.",
            points: [
              "Walk and sit at the lighthouse with water on all sides.",
              "Enjoy the evening light over the ocean.",
              "Take photographs of the lighthouse, boats and coastline.",
              "Watch sunset from the lighthouse.",
              "Finish the Complete Beruwala day as the sky changes over the sea.",
            ],
          },
        ],
      },
    ],
    image:
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Beruwala Lighthouse across the sea at evening light",
  },
];

export const packageComparison = [
  { feature: "Morning Fish Market", values: [true, true, true] as const },
  { feature: "Fishing Harbour", values: [true, true, true] as const },
  { feature: "Learn About Fishermen", values: [true, true, true] as const },
  { feature: "Local Fishing Boat", values: [true, true, true] as const },
  { feature: "Go Into The Sea", values: [false, true, true] as const },
  { feature: "Sea Fishing", values: [false, true, true] as const },
  { feature: "Morning Sri Lankan Snack", values: [false, true, true] as const },
  { feature: "Fresh Fish Experience", values: [false, true, true] as const },
  { feature: "Fresh Seafood Prepared On Boat", values: [false, true, true] as const },
  { feature: "Sri Lankan Rice & Curry", values: [false, true, true] as const },
  { feature: "Traditional Boat Yard", values: [true, true, true] as const },
  { feature: "Boat Trip to Lighthouse Island", values: [false, false, true] as const },
  { feature: "Beruwala Lighthouse (surrounded by sea)", values: [false, false, true] as const },
  { feature: "3–4 Hour Evening Lighthouse Visit", values: [false, false, true] as const },
  { feature: "Sunset at the Lighthouse", values: [false, false, true] as const },
] as const;

export function getPackageBySlug(slug: string) {
  return packages.find((item) => item.slug === slug);
}

export function getPackageById(id: string) {
  return packages.find((item) => item.id === id);
}
