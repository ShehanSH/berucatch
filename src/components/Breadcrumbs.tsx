import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/site";

export function Breadcrumbs({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${siteConfig.baseUrl}${item.path}`,
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="container-page pt-6 text-sm text-ink/70">
        <ol className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <li key={item.path} className="flex gap-2">
              {index > 0 ? <span aria-hidden>/</span> : null}
              <a href={item.path} className="hover:text-ocean">
                {item.name}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
