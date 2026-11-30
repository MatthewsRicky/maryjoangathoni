import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/contact/ContactForm";

const contactDetails = [
  {
    icon: MapPin,
    label: "Visit us",
    value: "Beach Road, Diani, Kwale County",
    href: "https://www.google.com/maps/search/?api=1&query=Beach+Road+Diani+Kwale+County+Kenya",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "0702107188",
    href: "tel:+254702107188",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "MaryJoanGathoni@gmail.com",
    href: "mailto:MaryJoanGathoni@gmail.com",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Page introduction */}
      <section className="bg-charcoal px-6 pb-20 pt-36 sm:px-10 lg:px-12 lg:pb-28 lg:pt-48">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="mb-6 text-xs uppercase tracking-[0.28em] text-champagne">
              Get in touch
            </p>

            <h1 className="max-w-5xl font-serif text-5xl leading-[1.08] text-ivory sm:text-6xl lg:text-8xl">
              Contact us to turn your
              <span className="block italic text-champagne">
                dream into a reality.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-7 text-ivory/65 sm:text-base">
              Please fill out this form and we will get back to you shortly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form and contact details */}
      <section className="bg-[#F0EBE3] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.5fr_0.7fr] lg:gap-16">
          <Reveal>
            <ContactForm />
          </Reveal>

          <aside className="flex flex-col justify-between gap-12 py-4 lg:py-10">
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.24em] text-muted-rose">
                Contact information
              </p>

              <h2 className="font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
                We'd love to
                <span className="block italic text-muted-rose">
                  hear from you.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-charcoal/65">
                Whether you have a clear vision or are just beginning to explore
                ideas for your event, get in touch with us.
              </p>
            </div>

            <div className="space-y-8">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    key={detail.label}
                    className="flex items-start gap-5 border-b border-charcoal/15 pb-7"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-champagne/60 text-muted-rose">
                      <Icon size={18} strokeWidth={1.4} />
                    </div>

                    <div className="min-w-0">
                      <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-muted-rose">
                        {detail.label}
                      </p>

                      <a
                        href={detail.href}
                        target={
                          detail.label === "Visit us" ? "_blank" : undefined
                        }
                        rel={
                          detail.label === "Visit us" ? "noreferrer" : undefined
                        }
                        className="break-words text-sm leading-6 text-charcoal transition-colors hover:text-muted-rose"
                      >
                        {detail.value}
                        {detail.label === "Visit us" && (
                          <ArrowUpRight size={13} className="ml-2 inline" />
                        )}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-l-2 border-champagne pl-6">
              <p className="font-serif text-2xl italic leading-snug text-charcoal">
                MaryJoan Gathoni (MJ)
              </p>

              <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-muted-rose">
                Founder & Creative Director
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Location */}
      <section className="bg-ivory px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-muted-rose">
                  Find us
                </p>

                <h2 className="font-serif text-4xl text-charcoal sm:text-5xl">
                  Based in Diani, Kenya.
                </h2>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Beach+Road+Diani+Kwale+County+Kenya"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-charcoal transition-colors hover:text-muted-rose"
              >
                Open in Google Maps
                <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>

          <div className="h-[320px] overflow-hidden bg-[#EAE2D8] sm:h-[400px]">
            <iframe
              title="Map showing Beach Road, Diani, Kwale County"
              src="https://maps.google.com/maps?q=Beach%20Road%2C%20Diani%2C%20Kwale%20County%2C%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 grayscale-[0.35]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
