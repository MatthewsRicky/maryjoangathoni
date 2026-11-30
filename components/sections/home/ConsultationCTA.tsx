import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";

export default function ConsultationCTA() {
  return (
    <section className="bg-ivory px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#E9E0D5] px-7 py-16 text-center sm:px-14 sm:py-24 lg:px-24">
          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full border border-champagne/30" />
          <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full border border-champagne/30" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.25em] text-muted-rose">
              Your story starts here
            </p>

            <h2 className="font-serif text-4xl leading-[1.15] text-charcoal sm:text-5xl lg:text-7xl">
              Let's create a moment
              <br />
              <span className="italic text-muted-rose">worth remembering.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-charcoal/65 sm:text-base sm:leading-8">
              Whether you're planning a destination wedding, an intimate
              celebration or a professional gathering, we'd love to hear what
              you have in mind.
            </p>

            <Link
              href="/contact"
              className="group mx-auto mt-10 inline-flex items-center gap-5 bg-charcoal px-8 py-5 text-[10px] font-medium uppercase tracking-[0.17em] text-ivory transition-colors duration-300 hover:bg-champagne hover:text-charcoal"
            >
              Tell Us About Your Event
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
