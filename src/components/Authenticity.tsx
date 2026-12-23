import { authenticity } from "@/data/content";

export function Authenticity() {
  return (
    <section className="relative isolate overflow-hidden bg-ocean-deep py-24 text-cream">
      <div className="container-page max-w-3xl">
        <p className="eyebrow text-sunset-soft">Authenticity</p>
        <h2 className="font-display mt-4 text-3xl text-white sm:text-5xl">{authenticity.headline}</h2>
        <p className="mt-6 text-lg leading-8 text-sand/90">{authenticity.body}</p>
        <p className="mt-6 text-sand/70">{authenticity.story}</p>
      </div>
    </section>
  );
}
