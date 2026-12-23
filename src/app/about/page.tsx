import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { AboutHost } from "@/components/AboutHost";
import { AboutBeruwala } from "@/components/AboutBeruwala";
import { Authenticity } from "@/components/Authenticity";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About the Host & Beruwala",
  description:
    "A locally hosted fishing and cultural experience in Beruwala, Sri Lanka — hosted by a resident who knows the harbour, market, and coast.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A local day, hosted in Beruwala."
        description={siteConfig.host.bio}
      />
      <AboutHost />
      <Authenticity />
      <AboutBeruwala />
    </>
  );
}
