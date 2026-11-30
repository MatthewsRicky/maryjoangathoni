"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "It was such a rollercoaster planning a wedding from Covid time to getting last-minute venue cancelations. We would like to thank you for your professionalism in offering effective & budget-friendly solutions despite time constraints and giving us such an unforgettable experience. PS.We really enjoyed the beach after party",
    names: "Brenda & Radu",
  },
  {
    quote:
      "Thank you for all the support and especially for taking up a short notice request to coordinate a series of events in different venues.",
    names: "Zahra & Utz",
  },
  {
    quote:
      "It felt like a dream. Our guests can't stop talking about the amazing experience! Thank you so much for your support and great insight.",
    names: "Julie and Rohan",
  },
  {
    quote: "Thank you MJ! We could have not done it with you!",
    names: "Wangechi & Komu",
  },
  {
    quote:
      "Thank you so much for your services, our day was complete and we appreciate your love and support, sweating it out together during rain panics. We felt the love from you.",
    names: "Michelle & Jonas",
  },
  {
    quote:
      "We could have not done it without you, Thank you for your professionalism, flexibility, and timely delivery.",
    names: "Hanisha & Premal",
  },
];

const AUTO_ADVANCE_INTERVAL = 5000;
const CARD_GAP = 20;

export default function Testimonials() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const [containerWidth, setContainerWidth] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(testimonials.length);
  const [isResetting, setIsResetting] = useState(false);

  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const total = testimonials.length;
  const isPaused =
    isManuallyPaused || isHovered || isFocused || !!shouldReduceMotion;

  const repeatedTestimonials = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];

  const cardWidth =
    containerWidth > 0
      ? (containerWidth - CARD_GAP * (visibleCount - 1)) / visibleCount
      : 0;

  const step = cardWidth + CARD_GAP;

  useEffect(() => {
    const updateDimensions = () => {
      if (!containerRef.current) return;

      setContainerWidth(containerRef.current.offsetWidth);
      setVisibleCount(window.innerWidth >= 1024 ? 3 : 1);
    };

    updateDimensions();

    window.addEventListener("resize", updateDimensions);

    return () => {
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  const next = useCallback(() => {
    setCurrentIndex((index) => index + 1);
  }, []);

  const previous = useCallback(() => {
    setCurrentIndex((index) => index - 1);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(next, AUTO_ADVANCE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [isPaused, next]);

  const handleAnimationComplete = () => {
    if (currentIndex === total * 2) {
      setIsResetting(true);
      setCurrentIndex(total);
    }

    if (currentIndex === total - 1) {
      setIsResetting(true);
      setCurrentIndex(total * 2 - 1);
    }
  };

  useEffect(() => {
    if (!isResetting) return;

    const frame = window.requestAnimationFrame(() => {
      setIsResetting(false);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [isResetting]);

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-charcoal px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Kind words"
            title="Experiences worth remembering."
            description="A few words from the people who have trusted us to be part of their most meaningful occasions."
            align="center"
            light
          />
        </Reveal>

        <div
          className="mt-16"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setIsFocused(false);
            }
          }}
        >
          <div ref={containerRef} className="overflow-hidden" aria-live="off">
            {containerWidth > 0 && (
              <motion.div
                className="flex"
                style={{ gap: CARD_GAP }}
                animate={{ x: -(step * currentIndex) }}
                transition={
                  isResetting
                    ? { duration: 0 }
                    : {
                        duration: shouldReduceMotion ? 0 : 0.7,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                onAnimationComplete={handleAnimationComplete}
              >
                {repeatedTestimonials.map((item, index) => (
                  <article
                    key={`${item.names}-${index}`}
                    className="flex shrink-0 flex-col justify-between border border-white/10 bg-white/[0.04] p-7 sm:p-9"
                    style={{ width: cardWidth }}
                    aria-label={`Testimonial from ${item.names}`}
                  >
                    <div>
                      <Quote
                        size={28}
                        strokeWidth={1.2}
                        className="mb-8 text-champagne"
                      />

                      <p className="font-serif text-xl leading-relaxed text-ivory sm:text-2xl">
                        “{item.quote}”
                      </p>
                    </div>

                    <div className="mt-10 border-t border-white/10 pt-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-champagne">
                        {item.names}
                      </p>
                    </div>
                  </article>
                ))}
              </motion.div>
            )}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">
              Words from our clients
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous testimonials"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-ivory transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal"
              >
                <ArrowLeft size={17} />
              </button>

              <button
                type="button"
                onClick={() => setIsManuallyPaused((paused) => !paused)}
                aria-label={
                  isManuallyPaused ? "Resume autoplay" : "Pause autoplay"
                }
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-ivory transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal"
              >
                {isManuallyPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next testimonials"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-ivory transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
