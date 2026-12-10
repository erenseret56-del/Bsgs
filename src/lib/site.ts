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
