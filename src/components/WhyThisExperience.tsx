import { whyCards } from "@/data/content";

const icons: Record<string, string> = {
  fish: "M4 12c4-6 12-6 16 0-4 6-12 6-16 0Zm8 0h.01",
  catch: "M4 14h10l6-6M8 14V8m4 6V6",
  meal: "M4 20h16M7 20V7a2 2 0 0 1 2-2h0M17 20V5",
  culture: "M4 19h16M6 19V9l6-4 6 4v10",
  market: "M4 10h16v10H4V10Zm0 0 2-5h12l2 5",
  coast: "M3 18c3-4 6-4 9 0s6 4 9 0M3 12c3-4 6-4 9 0s6 4 9 0",
};

export function WhyThisExperience() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-page">
        <p className="eyebrow">Why this day</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl text-ocean-deep sm:text-4xl">
          A day with a Sri Lankan fisherman, not a generic charter.
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyCards.map((card) => (
            <article
              key={card.title}
              className="rounded-3xl bg-foam p-6 shadow-[0_18px_40px_rgba(11,61,74,0.06)] ring-1 ring-ocean/10 transition duration-200 hover:-translate-y-1"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-ocean-mid"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden
              >
                <path d={icons[card.icon]} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3 className="font-display mt-4 text-xl text-ocean-deep">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
