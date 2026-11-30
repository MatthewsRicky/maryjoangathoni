import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";

export default function FounderPreview() {
  return (
    <section className="overflow-hidden bg-[#E9E0D5] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-24">
        <Reveal direction="right">
          <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-charcoal p-8 sm:min-h-[480px] sm:p-12">
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-champagne/30" />
            <div className="absolute -right-8 -top-8 h-56 w-56 rounded-full border border-champagne/20" />

            <p className="relative text-[10px] uppercase tracking-[0.24em] text-champagne">
              The person behind the moments
            </p>

            <div className="relative">
              <p className="font-serif text-7xl text-ivory sm:text-8xl">
                MJ<span className="text-champagne">.</span>
              </p>
              <div className="mt-5 h-px w-16 bg-champagne" />
              <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                Destination Event Planners
              </p>
            </div>

            <p className="relative max-w-xs font-serif text-2xl italic leading-relaxed text-sand sm:text-3xl">
              Every detail matters. Every moment deserves care.
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.24em] text-muted-rose">
              Meet the Founder
            </p>

            <h2 className="font-serif text-4xl leading-tight text-charcoal sm:text-5xl lg:text-6xl">
              A personal touch.
              <br />
              <span className="italic text-muted-rose">
                A thoughtful approach.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 text-sm leading-8 text-charcoal/70 sm:text-base">
              Behind MJ Destination Event Planners is MaryJoan Gathoni, whose
              passion for creating meaningful celebrations is reflected in every
              event she takes on.
            </p>

            <p className="mt-5 text-sm leading-8 text-charcoal/70 sm:text-base">
              With nine years of experience in the events industry, MaryJoan
              brings creativity, dedication and a personal understanding of what
              makes each celebration special.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-4 border-b border-champagne pb-3 text-[10px] font-medium uppercase tracking-[0.17em] text-charcoal"
            >
              Get to Know MaryJoan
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
