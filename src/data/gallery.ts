/**
 * Gallery image list. Replace src values with files in /public/images
 * (for example /images/gallery/fish-market.jpg) when you have original photos.
 */

export type GalleryCategory =
  | "Fishing"
  | "Fishermen"
  | "Fish Market"
  | "Seafood"
  | "Boats"
  | "Beruwala"
  | "Boat Yard"
  | "Lighthouse"
  | "Sunset";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
  title: string;
};

export const galleryCategories: Array<GalleryCategory | "All"> = [
  "All",
  "Fishing",
  "Fishermen",
  "Fish Market",
  "Seafood",
  "Boats",
  "Beruwala",
  "Boat Yard",
  "Lighthouse",
  "Sunset",
];

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    alt: "Ocean swell along a tropical shore",
    category: "Fishing",
    title: "On the water",
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    alt: "Small fishing boats on calm water",
    category: "Fishermen",
    title: "Working boats",
  },
  {
    src: "https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?auto=format&fit=crop&w=1200&q=80",
    alt: "Fresh fish at a market stall",
    category: "Fish Market",
    title: "Morning market",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    alt: "Plated seafood with herbs",
    category: "Seafood",
    title: "From ocean to table",
  },
  {
    src: "https://images.unsplash.com/photo-1468581264429-2548ef9eb732?auto=format&fit=crop&w=1200&q=80",
    alt: "Traditional wooden boats on a beach",
    category: "Boats",
    title: "Local boats",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    alt: "Sandy tropical coastline",
    category: "Beruwala",
    title: "The coast",
  },
  {
    src: "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=1200&q=80",
    alt: "Wooden boat hulls near the shore",
    category: "Boat Yard",
    title: "Crafted by hand",
  },
  {
    src: "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1200&q=80",
    alt: "Coastal viewpoint over the sea",
    category: "Lighthouse",
    title: "Lookout",
  },
  {
    src: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=1200&q=80",
    alt: "Sunset over the ocean",
    category: "Sunset",
    title: "Last light",
  },
];
