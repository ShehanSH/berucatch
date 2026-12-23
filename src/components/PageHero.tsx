export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-ocean-deep py-16 text-cream md:py-20">
      <div className="container-page max-w-3xl">
        {eyebrow ? <p className="eyebrow text-sunset-soft">{eyebrow}</p> : null}
        <h1 className="font-display mt-3 text-4xl text-white sm:text-5xl">{title}</h1>
        {description ? <p className="mt-4 text-sand/85 leading-7">{description}</p> : null}
      </div>
    </section>
  );
}
