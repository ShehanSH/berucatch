import { packageComparison, packages } from "@/data/packages";
import { ButtonLink } from "@/components/ButtonLink";

export function PackageComparison() {
  return (
    <section className="mt-16">
      <p className="eyebrow">Compare</p>
      <h2 className="font-display mt-3 text-2xl text-ocean-deep sm:text-3xl">
        Which Beruwala experience is right for you?
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink">
        The Fisherman Experience stays on shore. Catch & Cook is our signature day at sea. Complete
        Beruwala continues after lunch with a second boat trip to Beruwala Lighthouse — an island
        in the sea — for a 3–4 hour evening visit and sunset.
      </p>
      <div className="mt-8 overflow-x-auto rounded-[1.75rem] ring-1 ring-ocean/10">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead className="bg-cream">
            <tr>
              <th className="px-4 py-4 font-medium text-ocean-deep">Feature</th>
              {packages.map((pkg) => (
                <th
                  key={pkg.id}
                  className={`px-4 py-4 font-medium text-ocean-deep ${pkg.popular ? "bg-sunset/10" : ""}`}
                >
                  {pkg.name}
                  {pkg.popular ? (
                    <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-wider text-sunset">
                      Most popular
                    </span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {packageComparison.map((row) => (
              <tr key={row.feature} className="border-t border-ocean/10">
                <th className="px-4 py-3 font-medium text-charcoal">{row.feature}</th>
                {row.values.map((included, index) => (
                  <td
                    key={`${row.feature}-${packages[index].id}`}
                    className={`px-4 py-3 text-ink ${packages[index].popular ? "bg-sunset/5" : ""}`}
                  >
                    {included ? "✓" : "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8">
        <ButtonLink href="/booking">Request a booking</ButtonLink>
      </div>
    </section>
  );
}
