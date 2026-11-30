import Link from "next/link";
import { ArrowUpRight, ArrowUp, MapPin, Mail, Phone } from "lucide-react";

import { mainNavigation } from "@/data/navigation";

const services = [
  {
    label: "Weddings",
    href: "/services/weddings",
  },
  {
    label: "Private Events",
    href: "/services/private-events",
  },
  {
    label: "Corporate Events",
    href: "/services/corporate-events",
  },
];

export default function Footer() {
  const currentYear = 2026;
  return (
    
    <footer className="bg-charcoal text-ivory">
      {/* Consultation CTA */}
      <div className="border-b border-ivory/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-20 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-champagne">
              Let's create something unforgettable
            </p>

            <h2 className="font-serif text-4xl leading-[1.15] sm:text-5xl lg:text-6xl">
              Your vision deserves
              <br />
              <span className="italic text-sand">
                an extraordinary setting.
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-5 border border-ivory/40 px-6 py-4 text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 hover:border-champagne hover:bg-champagne hover:text-charcoal"
          >
            Start Planning
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-16 sm:px-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:px-12 lg:py-20">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/" className="inline-block">
            <span className="font-serif text-4xl tracking-wide text-ivory">
              MJ<span className="text-champagne">.</span>
            </span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-ivory/60">
            Thoughtfully curated destination weddings and events, designed to
            turn meaningful moments into lasting memories.
          </p>

          <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-champagne">
            Creating moments. Crafting memories.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-champagne">
            Explore
          </h3>

          <ul className="space-y-4">
            {mainNavigation
              .filter((item) => !item.children)
              .map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory/65 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-champagne">
            Our Services
          </h3>

          <ul className="space-y-4">
            {services.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="text-sm text-ivory/65 transition-colors hover:text-ivory"
                >
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-champagne">
            Get in Touch
          </h3>

          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 shrink-0 text-champagne" />
              <span className="text-sm leading-6 text-ivory/65">
                Beach Road,
                <br />
                Diani, Kwale County, Kenya
              </span>
            </li>

            <li>
              <a
                href="tel:+254702107188"
                className="flex items-center gap-3 text-sm text-ivory/65 transition-colors hover:text-ivory"
              >
                <Phone size={16} className="text-champagne" />
                +254 702 107 188
              </a>
            </li>

            <li>
              <a
                href="mailto:MaryJoanGathoni@gmail.com"
                className="flex items-center gap-3 break-all text-sm text-ivory/65 transition-colors hover:text-ivory"
              >
                <Mail size={16} className="shrink-0 text-champagne" />
                MaryJoanGathoni@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ivory/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
          <p className="text-[10px] tracking-wide text-ivory/40">
            © {currentYear} MJ Destination Event Planners. All
            rights reserved.
          </p>

          <Link
            href="#top"
            className="group flex w-fit items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-ivory/60 transition-colors hover:text-champagne"
          >
            Back to top
            <ArrowUp
              size={14}
              className="transition-transform group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
