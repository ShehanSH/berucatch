"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryCategories, galleryImages, type GalleryCategory } from "@/data/gallery";

export function Gallery() {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("All");

  const images = useMemo(
    () =>
      category === "All"
        ? galleryImages
        : galleryImages.filter((image) => image.category === (category as GalleryCategory)),
    [category],
  );

  return (
    <section className="section-pad">
      <div className="container-page">
        <p className="eyebrow">Gallery</p>
        <h2 className="font-display mt-3 text-3xl text-ocean-deep sm:text-4xl">
          Light, water, boats, and the table.
        </h2>
        <p className="mt-3 max-w-xl text-sm text-ink">
          Placeholder photographs until original Beruwala images are added in{" "}
          <code className="text-ocean">src/data/gallery.ts</code>.
        </p>
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {galleryCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                category === item ? "bg-ocean text-white" : "bg-cream text-ocean"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <figure
              key={`${image.src}-${image.title}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 360px, 50vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-deep/80 to-transparent p-4 text-sm text-white">
                {image.title}
                <span className="block text-xs text-sand/80">{image.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
