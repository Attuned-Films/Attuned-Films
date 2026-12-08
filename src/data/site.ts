/**
 * SITE-WIDE DETAILS
 * Business name, contact details and socials used in the header, footer,
 * contact page and the structured data (JSON-LD) that search engines read.
 */
export const site = {
  name: "Attuned Films",
  legalName: "Attuned Films Pty Ltd",
  // Change this once the domain points at the new site (no trailing slash)
  url: "https://www.attunedfilms.com.au",
  tagline: "Professional Video Production Services",
  description:
    "Attuned Films is a Sydney-based video production studio led by award-winning Director of Photography Declan Harding. Adventure and outdoor documentary, lifestyle brand content and impact films.",
  email: "declan@attunedfilms.com.au",
  phoneDisplay: "(+61) 420 502 098",
  phoneE164: "+61420502098",
  location: {
    locality: "Sydney",
    region: "NSW",
    country: "AU",
    display: "Sydney, Australia",
  },
  founder: {
    name: "Declan Harding",
    jobTitle: "Director of Photography / Creative Director",
    yearsExperience: 7,
    image: "/images/about/declan-03.jpg",
  },
  socials: {
    youtube: "https://www.youtube.com/@attunedfilms",
    instagram: "https://www.instagram.com/attunedfilms/",
    linkedin: "https://www.linkedin.com/in/declan-harding-837baa272/",
  },
  // Areas served: shown to search engines in the business listing
  areaServed: ["Sydney", "New South Wales", "Australia"],
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
