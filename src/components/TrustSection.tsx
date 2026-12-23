import { trustItems } from "@/data/content";

export function TrustSection() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <p className="eyebrow">Trust, without theatre</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl text-ocean-deep sm:text-4xl">
          Small, local, and honest about how booking works.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <article key={item.title} className="rounded-3xl bg-cream p-5">
              <h3 className="font-display text-lg text-ocean-deep">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
