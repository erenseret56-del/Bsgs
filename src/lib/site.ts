/**
 * Central site content & configuration.
 * Edit this file to update school details, contact information and images
 * without touching component code.
 */

export const site = {
  name: "Bhavan Sashank Global School",
  shortName: "BSGS",
  tagline: "Inspiring Minds, Shaping Futures.",
  description:
    "Empowering young minds through quality education, strong values, creativity and a commitment to lifelong learning.",
  logo: "/assets/bsgs-logo.jpg",
  // Set to the live domain once available (used for SEO metadata).
  url: "https://www.example.com",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Contact details — replace the placeholder values when confirmed.
 * Leave a value as `null` to show a "To be announced" placeholder.
 */
export const contact = {
  address: null as string | null, // e.g. "Street, Area, City, State – PIN"
  phone: null as string | null, // e.g. "+91 00000 00000"
  email: null as string | null, // e.g. "info@yourschool.edu.in"
  officeHours: null as string | null, // e.g. "Mon – Sat, 9:00 AM – 4:00 PM"
  /** Paste the `src` URL from Google Maps → Share → Embed a map. */
  mapEmbedUrl: null as string | null,
};

/** Social profiles — add URLs when accounts are created. */
export const socials = {
  facebook: null as string | null,
  instagram: null as string | null,
  youtube: null as string | null,
  linkedin: null as string | null,
};

/**
 * Image slots. Drop real photographs into `public/assets/images/`
 * and set the path here (e.g. "/assets/images/campus.jpg").
 * While a value is `null`, a styled placeholder is rendered instead.
 */
export const images = {
  /** Three arched frames under the hero heading. */
  hero: {
    center: null as string | null, // main campus photograph
    left: null as string | null,
    right: null as string | null,
  },
  intro: null as string | null,
  academics: {
    primary: null as string | null,
    middle: null as string | null,
    secondary: null as string | null,
  },
  facilities: {
    classrooms: null as string | null,
    science: null as string | null,
    library: null as string | null,
    sports: null as string | null,
    computer: null as string | null,
    campus: null as string | null,
  },
  gallery: {
    campus: null as string | null,
    classrooms: null as string | null,
    activities: null as string | null,
    events: null as string | null,
  },
};

export const classOptions = [
  "Pre-Primary",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Not sure yet",
] as const;
