/**
 * Central SEO & Business configuration.
 * Update values here — they propagate to JSON-LD, meta tags, sitemap, etc.
 */

export const SITE_URL = "https://vectyr.com";
export const OG_IMAGE = "https://storage.googleapis.com/gpt-engineer-file-uploads/xwpFU83enpbKbPCWohWsPpqAxoq2/social-images/social-1775767168219-og-image-vectyr.webp";

export const BUSINESS = {
  name: "Vectyr",
  legalName: "Vectyr, Ltd.",
  description:
    "Vectyr is a brand infrastructure company that extracts, structures, and installs brand strategy for founders — making it usable by humans and AI tools alike.",
  url: SITE_URL,
  telephone: "+15128791233",
  email: "hello@vectyr.com",
  address: {
    streetAddress: "701 Tillery St, Unit 12-1045",
    addressLocality: "Austin",
    addressRegion: "TX",
    postalCode: "78702",
    addressCountry: "US",
  },
  geo: {
    latitude: 30.2672,
    longitude: -97.7431,
  },
  serviceArea: ["Austin, TX", "United States"],
  servicesOffered: [
    "Brand Strategy",
    "Brand Genome Development",
    "BrandOS Platform",
    "BrandPulse Maintenance",
    "Brand Infrastructure for AI",
  ],
  openingHours: "Mo-Fr 09:00-17:00",
  foundingDate: "2005",
  founder: {
    name: "Steve Reed",
    url: "https://stevesbrain.com",
    linkedin: "https://www.linkedin.com/in/stevereedbrands",
  },
  aggregateRating: {
    ratingValue: 5.0,
    reviewCount: 47,
    bestRating: 5,
  },
  sameAs: [
    "https://www.youtube.com/@vectyrbrands",
    "https://www.behance.net/vectyr",
    "https://www.linkedin.com/in/stevereedbrands",
  ],
};

/** Per-page meta configuration */
export const PAGE_META: Record<
  string,
  { title: string; description: string; path: string }
> = {
  home: {
    title: "Vectyr — Brand Infrastructure for Humans and AI",
    description:
      "Vectyr extracts your brand, structures it for humans and AI, and installs it everywhere your team works. Stop winging it.",
    path: "/",
  },
  about: {
    title: "About Vectyr — Twenty Years Building Brands",
    description:
      "Vectyr builds your brand, then runs the local search, ads and website that turn it into booked jobs. Built for trades and local service businesses.",
    path: "/about",
  },
  team: {
    title: "Team — The People Behind Vectyr",
    description:
      "Meet the team building brand infrastructure for founders — strategists, designers, and engineers behind Vectyr.",
    path: "/team",
  },
  call: {
    title: "Discovery Call",
    description:
      "Book a discovery call with Steve Reed at Vectyr to discuss your brand, website, or marketing problem and figure out the fix together.",
    path: "/call",
  },
  contact: {
    title: "Contact Vectyr — Let's Talk Brand Strategy",
    description:
      "Have questions or ready to start? Reach out to Vectyr for an honest conversation about your brand.",
    path: "/contact",
  },
  faqs: {
    title: "FAQs — Everything You Need to Know About Vectyr",
    description:
      "Get answers to common questions about the Brand Genome, BrandOS platform, pricing, and how Vectyr works.",
    path: "/faqs",
  },
  "brand-os": {
    title: "BrandOS — Your Brand, Installed | Vectyr",
    description:
      "BrandOS is the operating environment that turns your Brand Genome into infrastructure your team and AI tools can actually use.",
    path: "/brand-os",
  },
  "site-ops": {
    title: "SiteOps — WordPress Maintenance, Handled | Vectyr",
    description:
      "SiteOps is the done-for-you operational layer that keeps your WordPress site secure, updated, and running without you managing it.",
    path: "/site-ops",
  },
  glossary: {
    title: "Glossary | Brand Infrastructure Terms | Vectyr",
    description:
      "Definitions of the brand strategy and brand infrastructure terms Vectyr uses, from Brand Genome to 180-day check-ins.",
    path: "/glossary",
  },
  privacy: {
    title: "Privacy Policy | Vectyr",
    description: "How Vectyr collects, uses, and protects your personal information.",
    path: "/privacy",
  },
  terms: {
    title: "Terms of Service | Vectyr",
    description: "The terms and conditions that govern your use of Vectyr's website and services.",
    path: "/terms",
  },
};
