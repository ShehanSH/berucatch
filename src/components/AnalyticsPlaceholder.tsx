import { siteConfig } from "@/data/site";

/** Loads analytics snippets only when IDs are configured. */
export function AnalyticsPlaceholder() {
  const ga = siteConfig.analytics.googleAnalyticsId;
  if (!ga) return null;

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`,
        }}
      />
    </>
  );
}
