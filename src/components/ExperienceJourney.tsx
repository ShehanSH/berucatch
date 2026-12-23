import { journeySteps } from "@/data/content";

export function ExperienceJourney() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <p className="eyebrow">The experience</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl text-ocean-deep sm:text-4xl">
          From market stall to open water to the table.
        </h2>
        <p className="mt-4 max-w-2xl text-ink">
          Wake up early. Walk through a real Sri Lankan fish market. Step onto a local fishing
          boat. Feel the ocean. Try your hand at fishing. Then sit down to a fresh seafood meal.
        </p>
        <ol className="mt-12 space-y-0">
          {journeySteps.map((step, index) => (
            <li key={step.title} className="grid gap-4 md:grid-cols-[88px_1fr] md:gap-8">
              <div className="flex md:flex-col items-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ocean text-sm text-white">
                  {index + 1}
                </span>
                {index < journeySteps.length - 1 ? (
                  <span className="mx-3 h-px flex-1 bg-sand md:mx-0 md:my-2 md:h-12 md:w-px md:flex-none" />
                ) : null}
              </div>
              <div className="pb-8">
                <h3 className="font-display text-2xl text-ocean-deep">{step.title}</h3>
                <p className="mt-1 max-w-xl text-sm leading-6 text-ink">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
