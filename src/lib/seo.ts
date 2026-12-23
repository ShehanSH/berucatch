import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

const titleDefault = "Beruwala Fisherman Experience | Catch, Cook & Discover Sri Lanka";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: titleDefault,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Beruwala fishing tour",
    "Beruwala fishing experience",
    "Sri Lanka fishing experience",
    "Sri Lanka fisherman experience",
    "things to do in Beruwala",
    "things to do in Bentota",
    "fishing in Beruwala",
    "fishing tour near Bentota",
    "authentic Sri Lanka experience",
    "Sri Lanka seafood experience",
    "Beruwala fish market",
    "fishing experience Sri Lanka",
    "cultural experiences Sri Lanka",
    "local experiences Beruwala",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.baseUrl,
    siteName: siteConfig.name,
    title: titleDefault,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.defaultOgImage,
        width: 1600,
        height: 900,
        alt: "Coastal waters near Beruwala, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description: siteConfig.description,
    images: [siteConfig.defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: siteConfig.analytics.googleSearchConsoleVerification
    ? { google: siteConfig.analytics.googleSearchConsoleVerification }
    : undefined,
  alternates: {
    canonical: "/",
  },
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path, siteConfig.baseUrl);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      images: [
        {
          url: siteConfig.defaultOgImage,
          width: 1600,
          height: 900,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
