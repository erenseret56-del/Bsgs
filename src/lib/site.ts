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
