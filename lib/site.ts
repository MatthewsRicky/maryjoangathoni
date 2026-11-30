export const siteConfig = {
  name: "MJ Destination Event Planners",
  shortName: "MJ",
  tagline: "Crafting soulful experiences",
  description:
    "Thoughtfully planned weddings, private celebrations and corporate events in Kenya.",

  url: "https://maryjoangathoni.wixsite.com",

  location: {
    address: "Beach Road, Diani",
    county: "Kwale County",
    country: "Kenya",
  },

  contact: {
    phone: "0702107188",
    whatsapp: "254702107188",
    email: "MaryJoanGathoni@gmail.com",
  },

  social: {
    instagram: "",
    facebook: "",
    pinterest: "",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ],

  images: {
    logo: "/images/brand/mj-logo.png",
    hero: "/images/hero/hero-wedding.jpg",
    founder: "/images/founder/maryjoan-portrait.jpg",
  },
} as const;
