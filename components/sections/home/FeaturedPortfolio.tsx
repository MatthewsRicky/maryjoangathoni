import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const featuredImages = [
  {
    src: "/images/weddings/wedding-05.avif",
    alt: "An elegant wedding celebration",
    category: "Wedding Celebrations",
    number: "01",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/weddings/wedding-12.avif",
    alt: "A beautifully styled wedding reception",
    category: "Wedding Experiences",
    number: "02",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/weddings/wedding-20.avif",
    alt: "A thoughtfully styled private event",
    category: "Private Celebrations",
    number: "03",
    aspect: "aspect-[4/5]",
  },
];

export default function FeaturedPortfolio() {
  return (
    <section className="bg-ivory px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="A Glimpse Into Our World"
              title={
                <>
                  Moments worth
                  <br />
                  <span className="italic text-muted-rose">remembering.</span>
                </>
              }
            />

            <Link
              href="/portfolio"
              className="group inline-flex w-fit items-center gap-3 border-b border-champagne pb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-charcoal"
            >
              View Full Portfolio
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featuredImages.map((item, index) => (
            <Reveal
              key={item.number}
              delay={index * 0.12}
              className={index === 1 ? "lg:mt-16" : ""}
            >
              <Link href="/portfolio" className="group block">
                <div
                  className={`relative overflow-hidden bg-sand/30 ${item.aspect}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-5 top-5 text-[10px] tracking-[0.2em] text-ivory">
                    {item.number}
                  </span>

                  <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-ivory/70 text-ivory transition-all duration-300 group-hover:border-champagne group-hover:bg-champagne group-hover:text-charcoal">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.17em] text-muted-rose">
                  {item.category}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
