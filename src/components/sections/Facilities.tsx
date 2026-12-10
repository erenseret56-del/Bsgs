import {
  BookOpen,
  Monitor,
  MonitorSmartphone,
  Microscope,
  Trees,
  Trophy,
} from "lucide-react";
import { images } from "@/lib/site";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Planned facilities — presented as plans, not as operational claims.
const facilities = [
  { key: "classrooms" as const, icon: MonitorSmartphone, title: "Smart Classrooms", text: "Bright, technology-enabled learning spaces." },
  { key: "science" as const, icon: Microscope, title: "Science Laboratories", text: "Hands-on spaces for experiment and inquiry." },
  { key: "library" as const, icon: BookOpen, title: "Library", text: "A quiet home for reading and research." },
  { key: "sports" as const, icon: Trophy, title: "Sports & Recreation", text: "Room to play, train and build teamwork." },
  { key: "computer" as const, icon: Monitor, title: "Computer Laboratory", text: "Digital skills for a connected world." },
  { key: "campus" as const, icon: Trees, title: "Campus Environment", text: "A safe, green and welcoming setting." },
];

export function Facilities() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-title"
      className="section-y relative overflow-hidden bg-navy"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-navy-light/60 blur-3xl"
      />
      <div className="container-page relative">
        <SectionHeading
          id="facilities-title"
          invert
          eyebrow="Facilities"
          title="Spaces Designed for Learning"
          intro="Our planned learning spaces. Photographs and details will be shared as each facility is completed."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map(({ key, icon: Icon, title, text }, i) => (
            <Reveal
              key={key}
              delay={(i % 3) * 100}
              as="article"
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-500 hover:border-gold/40"
            >
              <div className="overflow-hidden">
                <ImageSlot
                  src={images.facilities[key]}
                  alt={title}
                  label={title}
                  icon={Icon}
                  tone="dark"
