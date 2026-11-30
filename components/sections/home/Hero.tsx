import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";

export default function Hero() {
  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden bg-charcoal sm:min-h-[760px] lg:min-h-[820px]">
      {/* Background image */}
      <Image
        src="/images/hero/home-hero.avif"
        alt="An elegant destination wedding celebration in Kenya"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Image overlays */}
      <div className="absolute inset-0 bg-charcoal/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/10" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-28 sm:px-10 lg:px-12 lg:pb-32 lg:pt-36">
        <div className="max-w-3xl">
          <Reveal direction="up" delay={0.1}>
            <p className="mb-7 text-[10px] font-medium uppercase tracking-[0.3em] text-sand sm:text-xs">
              Destination Events · Kenya
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <h1 className="font-serif text-5xl leading-[1.08] text-ivory sm:text-6xl md:text-7xl lg:text-[88px]">
              Moments made
              <br />
              <span className="italic text-sand">extraordinary.</span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={0.35}>
            <p className="mt-7 max-w-lg text-sm leading-7 text-ivory/80 sm:text-base sm:leading-8">
              Thoughtfully curated weddings and events, brought to life with
              creativity, care and an eye for the details that matter.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.5}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="group inline-flex w-fit items-center justify-center gap-4 bg-ivory px-7 py-4 text-[10px] font-medium uppercase tracking-[0.16em] text-charcoal transition-colors duration-300 hover:bg-champagne"
              >
                Begin Your Journey
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/portfolio"
                className="group inline-flex w-fit items-center gap-3 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:text-sand"
              >
                Explore Our Work
                <span className="h-px w-8 bg-champagne transition-all duration-300 group-hover:w-12" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom detail */}
      <div className="absolute bottom-8 left-6 z-10 hidden items-center gap-4 sm:flex sm:left-10 lg:left-12">
        <span className="h-px w-10 bg-champagne" />
        <span className="text-[9px] uppercase tracking-[0.22em] text-ivory/70">
          Creating memories across Kenya
        </span>
      </div>

      <Link
        href="#introduction"
        aria-label="Scroll to discover more"
        className="absolute bottom-7 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/40 text-ivory transition-colors hover:border-champagne hover:text-champagne sm:right-10 lg:right-12"
      >
        <ArrowDown size={17} />
      </Link>
    </section>
  );
}
