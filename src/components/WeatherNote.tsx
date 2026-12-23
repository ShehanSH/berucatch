import { siteConfig } from "@/data/site";

export function WeatherNote() {
  return (
    <p className="rounded-2xl bg-sand/60 px-4 py-3 text-sm leading-6 text-ocean-deep">
      {siteConfig.booking.weatherNote}
    </p>
  );
}
