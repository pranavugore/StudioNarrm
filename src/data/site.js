import { SERVICES } from "./services.js";
import { SHOW_GP, SHOW_QUANTUM } from "./flags.js";

export const SITE = {
  brand: "Studio Naarm",
  domain: "studionaarm.com",
  brandDescription:
    "Studio Naarm is a Melbourne studio that builds workflow automation and AI agents for small and medium businesses, plus data dashboards, custom apps and websites. Founded by solution architect Pranav Gore.",
  name: "Pranav Gore",
  givenName: "Pranav",
  familyName: "Gore",
  jobTitle: "Solution Architect",
  email: "pranavugore@gmail.com",
  linkedin: "https://www.linkedin.com/in/pranavugore",
  city: "Melbourne",
  region: "VIC",
  country: "AU",
  description:
    "Solution Designer and Architect with two decades of experience building enterprise applications, integrations, data analytics solutions and workflow automation.",
  // When the site first went up (ProfilePage dateCreated) and when it last changed (dateModified, footer).
  created: "2026-10-16",
  updated: "2026-12-04",
  // Google Tag Manager container. Analytics (and later Meta Pixel) tags are managed inside GTM. Set to "" to turn tracking off.
  gtmId: "GTM-KTJBT87D",
  // Booking page for the free check (Google Calendar appointment schedule, see README "Bookings").
  // "" sends every booking button to the contact form instead.
  bookingUrl: "https://calendar.app.google/oTowLFvD5pVXS4e89",
  // Phone in international format for tel: links and structured data, plus how it is shown. "" hides it everywhere.
  phone: "",
  phoneDisplay: "",
};

// Article byline and "About the author" box (src/pages/articles/[slug]/index.astro).
// Add `photo: "/people/<file>.jpg"` to show a photo instead of initials.
export const AUTHOR = {
  name: SITE.name,
  role: "Founder, Studio Naarm",
  initials: "PG",
  photo: "/people/pranav-gore.jpg",
  bio: "Pranav is a solution architect with two decades of experience designing and building enterprise systems for banks and telecom carriers. He founded Studio Naarm to bring that experience to small and medium businesses through automation, data analytics, AI agents and custom apps.",
  linkedin: SITE.linkedin,
};

// Where a "book" button goes: the booking page when set, otherwise the home contact form.
export const bookHref = () => SITE.bookingUrl || "/#contact";
export const isExternalBooking = () => Boolean(SITE.bookingUrl);

// Topics the studio works in, for knowsAbout. Keep to capabilities, not clients.
export const KNOWS_ABOUT = [
  "Solution architecture", "System integration", "Workflow automation", "n8n", "Robotic process automation",
  "AI agents", "Large language models", "Model Context Protocol", "Answer engine optimisation", "Generative engine optimisation",
  "Structured data", "Data analytics", "Data visualisation", "Dashboards", "ETL", "PostgreSQL", "Google AppSheet",
  "Low-code development", "Web development",
  ...(SHOW_QUANTUM ? ["Post-quantum cryptography", "Post-quantum encryption migration", "Crypto-agility"] : []),
  ...(SHOW_GP ? ["My Health Record Security and Access Policy", "Secure messaging for general practice"] : []),
];

// Extra founder detail for the home page's Person node (see src/pages/index.astro).
export const FOUNDER_PROFILE = {
  hasCredential: ["AWS Certified Solutions Architect – Associate", "SAFe Scrum Master", "ITIL Foundation"].map((name) => ({ "@type": "EducationalOccupationalCredential", name, credentialCategory: "certification" })),
  knowsAbout: ["Solution architecture", "System design", "Enterprise integration", "Microservices", "Event-driven architecture", "Apache Kafka", "IBM MQ", "Spring Boot", "AWS", "Open Banking", "Master data management", "Data analytics", "Dashboards", "Looker Studio", "Workflow automation", "n8n", "AI agents", "Large language models", "Anthropic Claude API", "ETL", "PostgreSQL", "REST APIs", "Robotic process automation", "Low-code development", "Google AppSheet", "AI-assisted software development", "Claude Code", "Cursor", "Oracle OSM", "Oracle UIM", "Order management and fulfilment", "Machine learning", "Agile delivery", "SAFe", "Product design", "Full-stack development", "Mobile app development"],
};

// Organization node for JSON-LD, shared by every page's @graph.
export function org(origin) {
  return {
    "@type": "ProfessionalService",
    "@id": origin + "/#org",
    name: SITE.brand,
    alternateName: ["studionaarm", SITE.domain, "Studio Narrm", "studionarrm.com"],
    url: origin + "/",
    logo: origin + "/logo.png",
    image: origin + "/og.png",
    description: SITE.brandDescription,
    email: "mailto:" + SITE.email,
    ...(SITE.phone ? { telephone: SITE.phone } : {}),
    priceRange: "$$",
    founder: { "@id": origin + "/#person" },
    address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country },
    areaServed: [
      { "@type": "City", name: "Melbourne" },
      { "@type": "State", name: "Victoria" },
      { "@type": "Country", name: "Australia" },
    ],
    knowsAbout: KNOWS_ABOUT,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      ...(SITE.phone ? { telephone: SITE.phone } : {}),
      url: SITE.bookingUrl || origin + "/#contact",
      areaServed: "AU",
      availableLanguage: ["en-AU"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: SITE.brand + " services",
      itemListElement: [
        ...SERVICES.map((sv) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: sv.eyebrow, description: sv.summary, url: origin + sv.href },
        })),
        ...(SHOW_QUANTUM ? [{
          "@type": "Offer",
          itemOffered: { "@type": "Service", "@id": origin + "/quantum-ready/#service", name: "Quantum-ready check: move to post-quantum encryption", url: origin + "/quantum-ready/" },
        }] : []),
        ...(SHOW_GP ? [{
          "@type": "Offer",
          itemOffered: { "@type": "Service", "@id": origin + "/gp-clinics/#service", name: "Rule 21 and fax-free packages for GP clinics", url: origin + "/gp-clinics/" },
        }] : []),
      ],
    },
    sameAs: [SITE.linkedin],
    ...(SITE.bookingUrl ? { potentialAction: { "@type": "ReserveAction", name: "Book a free 20-minute automation check", target: { "@type": "EntryPoint", urlTemplate: SITE.bookingUrl, actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] } } } : {}),
  };
}
