import { beruwalaAbout } from "@/data/content";
import { ButtonLink } from "@/components/ButtonLink";

export function AboutBeruwala() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-page grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">The place</p>
          <h2 className="font-display mt-3 text-3xl text-ocean-deep sm:text-4xl">
            {beruwalaAbout.title}
          </h2>
          <p className="mt-4 text-ink leading-7">{beruwalaAbout.intro}</p>
          <p className="mt-4 text-sm text-ink/70">{beruwalaAbout.note}</p>
          <div className="mt-6">
            <ButtonLink href="/things-to-do-in-beruwala" variant="secondary">
              Things to do in Beruwala
            </ButtonLink>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {beruwalaAbout.points.map((point) => (
            <article key={point.title} className="rounded-3xl bg-foam p-5 ring-1 ring-ocean/10">
              <h3 className="font-display text-xl text-ocean-deep">{point.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink">{point.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
