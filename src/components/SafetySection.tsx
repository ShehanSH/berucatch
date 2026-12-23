import { safetyIntro, safetyItems } from "@/data/content";

export function SafetySection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "py-10" : "section-pad bg-cream"}>
      <div className="container-page">
        <p className="eyebrow">Safety & conditions</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl text-ocean-deep">
          We go to sea only when it is sensible.
        </h2>
        <p className="mt-4 max-w-2xl text-ink">{safetyIntro}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {safetyItems.map((item) => (
            <article key={item.title} className="rounded-3xl bg-foam p-5 ring-1 ring-ocean/10">
              <h3 className="text-sm font-semibold text-ocean">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
