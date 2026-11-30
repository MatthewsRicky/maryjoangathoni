"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

import { mainNavigation } from "@/data/navigation";

export default function Header() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-12">
        {/* Brand */}
        <Link
          href="/"
          aria-label="MJ Destination Event Planners home"
          className="relative z-50 flex shrink-0 items-center"
        >
          <Image
            src="/images/brand/MJ-logo.avif"
            alt="MJ Destination Event Planners"
            width={180}
            height={76}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {mainNavigation.map((item) => (
            <div key={item.href} className="group relative">
              <div className="flex items-center gap-1.5">
                <Link
                  href={item.href}
                  className={`py-3 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    pathname === item.href
                      ? "text-champagne"
                      : "text-charcoal hover:text-champagne"
                  }`}
                >
                  {item.label}
                </Link>

                {item.children && (
                  <ChevronDown
                    size={13}
                    className="text-charcoal/60 transition-transform duration-300 group-hover:rotate-180"
                  />
                )}
              </div>

              {item.children && (
                <div className="invisible absolute left-0 top-full min-w-56 translate-y-2 border border-charcoal/10 bg-ivory p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-3 text-xs tracking-wide text-charcoal transition-colors hover:bg-sand/30 hover:text-champagne"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 border border-charcoal px-5 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory lg:inline-flex"
        >
          Plan Your Event
          <ArrowUpRight size={14} />
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="relative z-50 flex h-11 w-11 items-center justify-center text-charcoal lg:hidden"
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute left-0 top-full w-full overflow-hidden border-b border-charcoal/10 bg-ivory shadow-lg lg:hidden"
          >
            <div className="flex flex-col px-6 pb-8 pt-4 sm:px-10">
              {mainNavigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.25,
                  }}
                  className="border-b border-charcoal/10"
                >
                  {item.children ? (
                    <>
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          className="py-4 text-sm uppercase tracking-[0.14em] text-charcoal"
                        >
                          {item.label}
                        </Link>

                        <button
                          type="button"
                          aria-label="Toggle services submenu"
                          aria-expanded={servicesOpen}
                          onClick={() => setServicesOpen((open) => !open)}
                          className="flex h-12 w-12 items-center justify-center text-charcoal"
                        >
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-300 ${
                              servicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col pb-3 pl-4">
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className="py-3 text-xs uppercase tracking-[0.12em] text-charcoal/65 transition-colors hover:text-champagne"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="block py-4 text-sm uppercase tracking-[0.14em] text-charcoal transition-colors hover:text-champagne"
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}

              <Link
                href="/contact"
                className="mt-7 flex items-center justify-center gap-2 bg-charcoal px-6 py-4 text-xs uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-champagne"
              >
                Plan Your Event
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
