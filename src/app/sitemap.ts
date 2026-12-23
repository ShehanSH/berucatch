import type { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { siteConfig } from "@/data/site";

const staticPaths = [
  "/",
  "/experiences",
  "/booking",
  "/booking/payment-info",
  "/booking-process",
  "/about",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/things-to-do-in-beruwala",
  "/fishing-in-beruwala",
  "/beruwala-fish-market",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...staticPaths.map((path) => ({
      url: `${siteConfig.baseUrl}${path === "/" ? "" : path}`,
      lastModified,
    })),
    ...packages.map((pkg) => ({
      url: `${siteConfig.baseUrl}/experiences/${pkg.slug}`,
      lastModified,
    })),
  ];
}
