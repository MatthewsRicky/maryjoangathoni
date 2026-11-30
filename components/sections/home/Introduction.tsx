import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import EditorialImage from "@/components/ui/EditorialImage";

export default function Introduction() {
  return (
    <section
      id="introduction"
      className="bg-ivory px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal direction="right">
          <div className="relative mx-auto w-full max-w-xl">
            <EditorialImage
              src="/images/weddings/wedding-23.avif"
              alt="Beautifully styled wedding reception"
              aspect="portrait"
              className="max-h-[650px]"
            />

            <div className="absolute -bottom-6 -right-3 bg-sand px-6 py-5 sm:-right-6 sm:px-8 sm:py-7">
              <p className="font-serif text-4xl text-charcoal">9+</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-charcoal/70">
                Years of experience
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:py-10">
          <Reveal>
            <SectionHeading
              eyebrow="Welcome to MJ"
              title={
                <>
                  Every celebration
                  <br />
                  begins with a{" "}
                  <span className="italic text-muted-rose">vision.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-7 space-y-5 text-sm leading-8 text-charcoal/65">
              <p>
                At MJ Destination Event Planners, we believe the most memorable
                celebrations are built around the people, stories and moments
                that make them meaningful.
              </p>

              <p>
                From destination weddings to intimate private gatherings and
                corporate occasions, we bring thoughtful planning and creative
                direction to every event.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-4 border-b border-champagne pb-3 text-[10px] font-medium uppercase tracking-[0.17em] text-charcoal"
            >
              Discover Our Story
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
