import type { StaticImageData } from "next/image";
import heroCampusImg from "@/assets/images/hero-campus-wide.webp";
import heroClassroomsImg from "@/assets/images/hero-classrooms-portrait.webp";
import heroStudentsImg from "@/assets/images/hero-students-portrait.webp";
import introImg from "@/assets/images/intro.webp";
import acPrimaryImg from "@/assets/images/academics-primary.webp";
import acMiddleImg from "@/assets/images/academics-middle.webp";
import acSecondaryImg from "@/assets/images/academics-secondary.webp";
import faClassroomsImg from "@/assets/images/facility-classrooms.webp";
import faScienceImg from "@/assets/images/facility-science.webp";
import faLibraryImg from "@/assets/images/facility-library.webp";
import faSportsImg from "@/assets/images/facility-sports.webp";
import faComputerImg from "@/assets/images/facility-computer.webp";
import faCampusImg from "@/assets/images/facility-campus.webp";
import gaCampusImg from "@/assets/images/gallery-campus.webp";
import gaClassroomsImg from "@/assets/images/gallery-classrooms.webp";
import gaActivitiesImg from "@/assets/images/gallery-activities.webp";
import gaEventsImg from "@/assets/images/gallery-events.webp";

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
  /** Small copies of the logo (same artwork, only resized) for icons & sharing. */
  icon: "/assets/bsgs-logo-32.png",
  appleIcon: "/assets/bsgs-logo-192.png",
  shareImage: "/assets/bsgs-logo-512.webp",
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
 * Image slots.
 * To replace a photo: put the new file in `src/assets/images/` (WebP or JPG,
 * ideally ≤ 1400px on the long side) and change the matching import above.
 * Importing (instead of a string path) lets Next.js add a blurred preview and
 * serve optimised AVIF/WebP at the right size. Set a slot to `null` to show
 * a styled placeholder instead.
 *
 * NOTE: current photos are free stock images from Unsplash (Unsplash License)
 * used as stand-ins. Replace them with real BSGS photographs before launch.
 */
export type ImageSource = StaticImageData | string | null;

export const images = {
  /** Hero showcase: wide panorama + two portrait postcards. */
  hero: {
    center: heroCampusImg as ImageSource,
    left: heroClassroomsImg as ImageSource,
    right: heroStudentsImg as ImageSource,
  },
  intro: introImg as ImageSource,
  academics: {
    primary: acPrimaryImg as ImageSource,
    middle: faClassroomsImg as ImageSource,
    secondary: acSecondaryImg as ImageSource,
  },
  facilities: {
    classrooms: acMiddleImg as ImageSource,
    science: faScienceImg as ImageSource,
    library: faLibraryImg as ImageSource,
    sports: faSportsImg as ImageSource,
    computer: faComputerImg as ImageSource,
    campus: faCampusImg as ImageSource,
  },
  gallery: {
    campus: gaCampusImg as ImageSource,
    classrooms: gaClassroomsImg as ImageSource,
    activities: gaActivitiesImg as ImageSource,
    events: gaEventsImg as ImageSource,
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
