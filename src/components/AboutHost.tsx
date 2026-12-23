import Image from "next/image";
import { siteConfig } from "@/data/site";

export function AboutHost() {
  const { host } = siteConfig;
  return (
    <section className="section-pad">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand">
          <Image
            src={host.image}
            alt="Placeholder portrait for the local host — replace with a real photo"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 480px, 100vw"
          />
        </div>
        <div>
          <p className="eyebrow">{host.headline}</p>
          <h2 className="font-display mt-3 text-3xl text-ocean-deep sm:text-4xl">{host.name}</h2>
          <p className="mt-4 leading-7 text-ink">{host.bio}</p>
          <ul className="mt-6 space-y-2 text-sm text-ocean">
            {host.traits.map((trait) => (
              <li key={trait} className="flex gap-2">
                <span aria-hidden>•</span>
                {trait}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
