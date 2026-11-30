"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

import {
  featuredGallery,
  galleryImages,
  type GalleryImage,
} from "@/data/gallery";

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
  }, []);

  const showNext = useCallback(() => {
    setActiveImage((current) =>
      current === null ? null : (current + 1) % galleryImages.length,
    );
  }, []);

  const showPrevious = useCallback(() => {
    setActiveImage((current) =>
      current === null
        ? null
        : (current - 1 + galleryImages.length) % galleryImages.length,
    );
  }, []);

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage, closeLightbox, showNext, showPrevious]);

  const openImage = (image: GalleryImage) => {
    const index = galleryImages.findIndex((item) => item.id === image.id);

    if (index !== -1) {
      setActiveImage(index);
    }
  };

  return (
    <>
      <div className="bg-white">
        {/* Featured image strip */}
        <section
          aria-label="Featured photographs"
          className="grid h-[220px] grid-cols-[1.5fr_0.8fr_0.8fr_0.8fr_1.5fr] overflow-hidden sm:h-[300px] lg:h-[365px]"
        >
          {featuredGallery.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => openImage(image)}
              aria-label={`View ${image.alt}`}
              className="group relative min-w-0 overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index < 2}
                sizes="(max-width: 640px) 30vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <span className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/10" />
            </button>
          ))}
        </section>

        {/* Main gallery */}
        <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-12 flex items-end justify-between gap-6">
              <div>
                <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-muted-rose">
                  A collection of moments
                </p>

                <h1 className="font-serif text-4xl text-charcoal sm:text-5xl lg:text-6xl">
                  The Gallery
                </h1>
              </div>

              <p className="hidden max-w-xs text-right text-sm leading-6 text-charcoal/60 sm:block">
                A glimpse into the celebrations and experiences we've had the
                pleasure of bringing together.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
              {galleryImages.map((image, index) => (
                <motion.button
                  key={image.id}
                  type="button"
                  onClick={() => openImage(image)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.65,
                    delay: (index % 3) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  aria-label={`View ${image.alt}`}
                  className="group relative block aspect-square w-full overflow-hidden bg-[#F0EBE3] text-left"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />

                  <span className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/10" />
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeImage !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 text-white transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal sm:left-8"
            >
              <ArrowLeft size={19} />
            </button>

            <div
              className="relative h-[75vh] w-full max-w-6xl"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={galleryImages[activeImage].id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.25 }}
                >
                  <Image
                    src={galleryImages[activeImage].src}
                    alt={galleryImages[activeImage].alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 text-white transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal sm:right-8"
            >
              <ArrowRight size={19} />
            </button>

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-[0.18em] text-white/65">
              {String(activeImage + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
