import type { ServiceCategory } from "@/types/site";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "weddings",
    title: "Weddings",
    slug: "weddings",
    description:
      "Thoughtfully planned wedding experiences, from full-service coordination to the final details.",
    image: "/images/weddings/YOUR-WEDDING-IMAGE.jpg",
  },
  {
    id: "private-events",
    title: "Private Celebrations",
    slug: "private-events",
    description:
      "Meaningful celebrations for engagements, anniversaries and special occasions.",
    image: "/images/private-events/YOUR-PRIVATE-EVENT-IMAGE.jpg",
  },
  {
    id: "corporate-events",
    title: "Corporate Events",
    slug: "corporate-events",
    description:
      "Considered event planning for professional gatherings and corporate occasions.",
    image: "",
  },
];
