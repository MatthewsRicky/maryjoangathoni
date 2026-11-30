export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: "wedding";
};

export const galleryImages: GalleryImage[] = Array.from(
  { length: 28 },
  (_, index) => {
    const number = String(index + 1).padStart(2, "0");

    return {
      id: `wedding-${number}`,
      src: `/images/weddings/wedding-${number}.avif`,
      alt: `Wedding photograph ${number}`,
      category: "wedding" as const,
    };
  },
);

// First five photographs appear in the featured strip.
export const featuredGallery = galleryImages.slice(0, 5);
