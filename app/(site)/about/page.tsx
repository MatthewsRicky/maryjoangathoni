import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";

export default function AboutPage() {
  return (
    <>
      {/* Introduction */}
      <section className="overflow-hidden bg-ivory px-6 pb-20 pt-36 sm:px-10 lg:px-12 lg:pb-28 lg:pt-48">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="mb-7 text-xs uppercase tracking-[0.28em] text-muted-rose">
              About MJ Destination Event Planners
            </p>

            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <h1 className="max-w-4xl font-serif text-6xl leading-[1.02] text-charcoal sm:text-7xl lg:text-8xl">
                I LOVE
                <span className="block italic text-muted-rose">MY JOB.</span>
              </h1>

              <div className="max-w-lg lg:justify-self-end">
                <p className="text-lg leading-8 text-charcoal/75">
                  Hey there! I'm MaryJoan Gathoni, a versatile event planner
                  based in Kenya, I absolutely love what I do!
                </p>

                <Link
                  href="#maryjoan"
                  className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-charcoal transition-colors hover:text-muted-rose"
                >
                  Meet MaryJoan
                  <ArrowDown size={15} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MaryJoan and her experience */}
      <section
        id="maryjoan"
        className="bg-[#F0EBE3] px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <Reveal>
            <div className="relative aspect-[3/4] overflow-hidden bg-sand">
              <Image
                src="/images/founder/maryjoan-potrait.avif"
                alt="MaryJoan Gathoni, Founder and Creative Director of MJ Destination Event Planners"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-top"
              />
            </div>
          </Reveal>

          <Reveal>
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-muted-rose">
              MaryJoan Gathoni
            </p>

            <h2 className="font-serif text-4xl leading-tight text-charcoal sm:text-5xl lg:text-6xl">
              Nine years of
              <span className="block italic text-muted-rose">experience.</span>
            </h2>

            <p className="mt-9 text-base leading-8 text-charcoal/75">
              With nine years of experience in the events industry curating
              Corporate, Bespoke, and Destination Weddings, I have a unique set
              of skills and a profound passion for orchestrating memorable
              events centered around the guest experience.
            </p>

            <div className="mt-10 border-t border-charcoal/15 pt-6">
              <p className="font-serif text-2xl italic text-charcoal">
                MaryJoan Gathoni (MJ)
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-muted-rose">
                Founder & Creative Director
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Destination Event Planners */}
      <section className="bg-charcoal px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="mb-6 text-xs uppercase tracking-[0.25em] text-champagne">
              Destination Event Planners (DEPs)
            </p>

            <h2 className="font-serif text-4xl leading-tight text-ivory sm:text-5xl lg:text-6xl">
              Travel meets
              <span className="block italic text-champagne">events.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="text-lg leading-9 text-ivory/80 sm:text-xl">
              As Destination Event Planners (DEPs), my team and I go above and
              beyond to craft soulful experiences that have a combination of
              both travel and events aspects, allowing our clients to make the
              most out of the whole planning process.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The team and its approach */}
      <section className="bg-ivory px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 text-xs uppercase tracking-[0.25em] text-muted-rose">
                Our approach
              </p>

              <h2 className="font-serif text-4xl leading-tight text-charcoal sm:text-5xl lg:text-6xl">
                Elegance, sophistication,
                <span className="block italic text-muted-rose">
                  and a personal touch.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <div className="border-t border-champagne/60 pt-7">
                <p className="text-base leading-8 text-charcoal/75">
                  Our team is detail-oriented and always strives to customize
                  our services to achieve our clients' vision. From intimate
                  gatherings to grand celebrations, we infuse each event with a
                  unique blend of elegance, sophistication, and a personal
                  touch.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="border-t border-champagne/60 pt-7">
                <p className="text-base leading-8 text-charcoal/75">
                  With a wealth of experience and expertise, we navigate every
                  aspect of event planning with ease, ensuring seamless
                  execution and unforgettable moments.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#EAE2D8] px-6 py-24 text-center sm:px-10 lg:px-12 lg:py-32">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <p className="font-serif text-4xl leading-tight text-charcoal sm:text-5xl lg:text-6xl">
              MaryJoan Gathoni
              <span className="mt-3 block text-2xl italic text-muted-rose sm:text-3xl">
                (MJ)
              </span>
            </p>

            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-rose">
              Founder & Creative Director
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-4 border border-charcoal px-8 py-4 text-xs uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
            >
              Contact
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
