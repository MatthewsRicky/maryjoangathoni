import type { NavigationItem } from "@/types/site";

export const mainNavigation: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
    children: [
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
    ],
  },
  {
    label: "Portfolio",
    href: "/portfolio",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
