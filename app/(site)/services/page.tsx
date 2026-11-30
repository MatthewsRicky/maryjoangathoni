import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const weddingPackages = [
  {
    name: "Dream Weaver",
    subtitle: "Full Package",
    image: "/images/private-events/event-01.avif",
    inclusions: [
      "Initial Consultation & Vision Planning",
      "Budget Management & Timeline Creation",
      "Venue Selection & Booking",
      "Vendor Sourcing & Coordination",
      "Design & Decor Concept Development",
      "Travel & Accommodation Arrangements",
      "Pre-events Planning",
      "Ceremony & Reception Planning",
      "Entertainment & Activities Planning",
      "Bridal Party Assistance",
      "On-the-day Coordination",
      "Post-Wedding Services",
    ],
  },
  {
    name: "Magic Touch",
    subtitle: "Partial Package",
    image: "/images/private-events/event-02.avif",
    inclusions: [
      "Initial Consultation",
      "Venue Recommendations & Booking Assistance",
      "Vendor Referrals & Contract Review",
      "Design & Decor Consultation",
      "Travel & Accommodation Assistance",
      "Wedding Day Timeline Creation",
      "Rehearsal Coordination",
      "Day-of Coordination",
    ],
  },
  {
    name: "Blissful Moments",
    subtitle: "Day of Coordination",
    image: "/images/private-events/events-03.avif",
    inclusions: [
      "Pre-Wedding Finalization",
      "Detailed Timeline Creation",
      "Vendor Confirmation & Coordination",
      "On-Site Coordinator",
      "Setup Supervision",
      "Guest Experience Management",
      "Ceremony & Reception Coordination",
      "Problem Solving & Troubleshooting",
      "Closing & Wrap-Up",
    ],
  },
];

const privatePartyPackages = [
  {
    name: "Eternal Promise",
    subtitle: "Engagements",
    image: "/images/private-events/events-04.avif",
    inclusions: [
      "Initial Consultation and Vision Planning",
      "Venue Selection and Booking",
      "Design and Decor",
      "Vendor Sourcing and Coordination",
      "Travel and Accommodation Arrangements",
      "Photography and videography",
      "On-the-Day Coordination",
      "Post-Proposal Celebration",
    ],
  },
  {
    name: "Bachelor & Bachelorettes",
    subtitle: "Parties",
    image: "/images/private-events/events-05.avif",
    inclusions: [
      "Party Planning and Coordination",
      "Travel and Accommodation Arrangement",
      "Venue Selection and Booking",
      "Entertainment and Activities",
      "Catering and Menu Planning",
      "Design and Decor",
      "Photography and Videography",
      "Guest Experience Management",
      "Post-Party Services",
    ],
  },
  {
    name: "Anniversaries",
    subtitle: "Celebrations",
    image: "/images/private-events/events-06.avif",
    inclusions: [
      "Personalized Party Planning",
      "Travel and Accommodation Arrangements",
      "Venue Selection and Booking",
      "Adventure Activities",
      "Dining and Catering Planning",
      "Entertainment and Music",
      "Design and Decor",
      "Photography and Videography",
      "Guest Experience Management",
      "Post-Party Services",
    ],
  },
];

type Package = {
  name: string;
  subtitle: string;
  image: string;
  inclusions: string[];
};

function PackageCard({ item, index }: { item: Package; index: number }) {
  return (
    <Reveal delay={index * 0.1}>
      <article className="flex h-full flex-col bg-white px-6 py-9 text-center shadow-[0_12px_40px_rgba(52,49,47,0.035)] sm:px-7">
        <div className="relative mx-auto h-24 w-24 shrink-0 overflow-hidden rounded-full bg-sand sm:h-28 sm:w-28">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="112px"
            className="object-cover"
          />
        </div>

        <h3 className="mt-7 font-serif text-2xl text-charcoal">{item.name}</h3>

        <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted-rose">
          {item.subtitle}
        </p>

        <ul className="mx-auto mt-7 w-full max-w-xs flex-1 space-y-3 text-left text-sm leading-6 text-charcoal/70">
          {item.inclusions.map((inclusion) => (
            <li key={inclusion} className="flex items-start gap-3">
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
              <span>{inclusion}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center justify-center gap-3 border-t border-charcoal/10 pt-6 text-xs uppercase tracking-[0.17em] text-charcoal transition-colors hover:text-muted-rose"
        >
          Enquire about this package
          <ArrowRight size={15} strokeWidth={1.5} />
        </Link>
      </article>
    </Reveal>
  );
}

function PackageSection({
  title,
  description,
  packages,
}: {
  title: string;
  description: string;
  packages: Package[];
}) {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Explore our services"
            title={title}
            description={description}
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {packages.map((item, index) => (
            <PackageCard key={item.name} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal px-6 pb-20 pt-36 text-center sm:px-10 lg:px-12 lg:pb-28 lg:pt-48">
        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.28em] text-champagne">
            What we do
          </p>

          <h1 className="mx-auto max-w-4xl font-serif text-5xl leading-tight text-ivory sm:text-6xl lg:text-8xl">
            It's not just an
            <span className="block italic text-champagne">
              occasion, it's an experience.
            </span>
          </h1>
        </Reveal>
      </section>

      {/* Weddings */}
      <PackageSection
        title="Weddings"
        description="From complete wedding planning to the finishing touches on your special day, discover the package that suits your vision."
        packages={weddingPackages}
      />

      {/* Private Parties */}
      <div className="bg-[#F0EBE3]">
        <PackageSection
          title="Private Parties"
          description="Meaningful celebrations deserve thoughtful planning. Explore our offerings for life's special occasions."
          packages={privatePartyPackages}
        />
      </div>

      {/* Closing CTA */}
      <section className="bg-charcoal px-6 py-24 text-center sm:px-10 lg:px-12 lg:py-32">
        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-champagne">
            Let's start planning
          </p>

          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-ivory sm:text-5xl lg:text-6xl">
            Find the right experience
            <span className="block italic text-champagne">
              for your occasion.
            </span>
          </h2>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-4 border border-ivory/50 px-8 py-4 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal"
          >
            Plan your event
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
