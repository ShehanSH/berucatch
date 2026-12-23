import { howItWorks } from "@/data/content";

export function HowItWorks() {
  return (
    <section className="section-pad bg-ocean text-cream">
      <div className="container-page">
        <p className="eyebrow text-sunset-soft">How it works</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl text-white sm:text-4xl">
          Request a date. We confirm by hand.
        </h2>
        <p className="mt-4 max-w-xl text-sand/80">
          Your booking is confirmed manually after availability is checked.
        </p>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {howItWorks.map((item) => (
            <li key={item.step} className="relative rounded-3xl bg-white/6 p-5 ring-1 ring-white/10">
              <span className="font-display text-3xl text-sunset-soft">{item.step}</span>
              <h3 className="mt-3 text-lg text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-sand/80">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
