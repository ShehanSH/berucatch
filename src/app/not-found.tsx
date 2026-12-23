import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-page max-w-xl">
        <p className="eyebrow">404</p>
        <h1 className="font-display mt-3 text-4xl text-ocean-deep">This page is not on our map.</h1>
        <p className="mt-4 text-ink">Try the homepage or request a booking from there.</p>
        <Link href="/" className="mt-6 inline-block text-ocean underline">
          Back home
        </Link>
      </div>
    </section>
  );
}
