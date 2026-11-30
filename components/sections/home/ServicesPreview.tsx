import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const services = [
  {
    number: "01",
    title: "Weddings",
    description:
      "Thoughtfully planned celebrations that bring your vision of the perfect day to life.",
    href: "/services/weddings",
    image: "/images/weddings/wedding-14.avif",
    imageAlt: "An elegant wedding celebration",
  },
  {
    number: "02",
    title: "Private Events",
    description:
      "Meaningful gatherings, intimate celebrations and unforgettable milestones.",
    href: "/services/private-events",
    image: "/images/weddings/wedding-28.avif",
    imageAlt: "A beautifully styled private celebration",
  },
];

export default function ServicesPreview() {
  return (
    <section className="bg-[#F1ECE4] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="What We Create"
            title={
              <>
                Celebrations for
                <br />
                <span className="italic text-muted-rose">every occasion.</span>
              </>
            }
            description="Every event has its own story. We bring the creativity, care and coordination to make yours unforgettable."
            align="center"
          />
        </Reveal>

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:mt-20">
          {services.map((service, index) => (
            <Reveal
              key={service.number}
              delay={index * 0.12}
              className="h-full"
            >
              <Link
                href={service.href}
                className="group relative block h-full overflow-hidden bg-charcoal"
              >
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="text-[10px] tracking-[0.2em] text-champagne">
                        {service.number}
                      </span>
                      <span className="h-px w-10 bg-champagne" />
                    </div>

                    <h3 className="font-serif text-4xl text-ivory sm:text-5xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-sm text-sm leading-7 text-ivory/75">
                      {service.description}
                    </p>

                    <div className="mt-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.17em] text-ivory">
                      Explore Service
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Corporate events */}
        <Reveal delay={0.2}>
          <Link
            href="/services/corporate-events"
            className="group mt-7 grid overflow-hidden border border-champagne/50 bg-charcoal md:grid-cols-[1fr_auto] md:items-center"
          >
            <div className="px-7 py-10 sm:px-12 sm:py-14">
              <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-champagne">
                03 — Corporate Events
              </p>

              <h3 className="font-serif text-4xl text-ivory sm:text-5xl">
                Purposeful gatherings.
                <br />
                <span className="italic text-sand">Lasting impressions.</span>
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-ivory/60">
                Thoughtful event planning for professional occasions, bringing
                people together through carefully considered experiences.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-ivory/15 px-7 py-6 md:h-full md:border-l md:border-t-0 md:px-10">
              <span className="text-[10px] uppercase tracking-[0.17em] text-ivory">
                Explore Service
              </span>

              <ArrowUpRight
                size={20}
                className="text-champagne transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
